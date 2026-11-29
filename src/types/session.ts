import { OutputMode } from '../data/categories';
import { Language } from '../data/translations';
import {
  db,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  collection,
  query,
  where,
  orderBy,
  limit,
  getDocs,
  serverTimestamp,
  OperationType,
  handleFirestoreError,
  User,
} from '../firebase';

export interface DiscussionMessage {
  agentId: number;
  agentName: string;
  department: string;
  role: string;
  color: string;
  content: string;
  timestamp: string;
}

export interface EditThreadMessage {
  role: 'user' | 'agent';
  text: string;
  time: string;
}

export interface SavedSession {
  id: string;
  websiteName: string;
  category: string;
  outputMode: OutputMode;
  prompt: string;
  finalOutput: string;
  chatHistory: DiscussionMessage[];
  editThread: EditThreadMessage[];
  selectedDesignIdx: number;
  hasWebsite: boolean;
  timestamp: number;
  date: string;
  badge: string;
}

const HISTORY_STORAGE_KEY = 'voli_project_history';

export function deriveWebsiteName(prompt: string, mode: OutputMode): string {
  const cleaned = prompt
    .replace(/^(build|create|design|make|write|invent|explain|generate|teach)\s+(a|an|the|me)?\s*/i, '')
    .replace(/[^\w\s-]/g, '')
    .trim();
  if (!cleaned) {
    if (mode === 'website') return 'Untitled Web App';
    if (mode === 'language_class') return 'Live Language & Step-1 Class';
    return 'Voli Session';
  }
  const words = cleaned.split(/\s+/).slice(0, 5).join(' ');
  return words.charAt(0).toUpperCase() + words.slice(1);
}

function defaultCategoryLabel(mode: OutputMode): string {
  switch (mode) {
    case 'website':
      return 'Web & Apps';
    case 'story_video':
      return 'Story & Video';
    case 'doubt':
      return 'Doubt & R&D';
    case 'language_class':
      return 'English & Languages';
    default:
      return 'Plans & Creative';
  }
}

export function sanitizeSessionId(rawId: string): string {
  const cleaned = String(rawId || Date.now()).replace(/[^a-zA-Z0-9_-]/g, '_');
  return cleaned.slice(0, 120) || String(Date.now());
}

export function loadSavedSessions(): SavedSession[] {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((item: any) => {
      const mode: OutputMode = item.outputMode || 'plan_creative';
      return {
        id: sanitizeSessionId(item.id || String(Date.now())),
        websiteName: item.websiteName || deriveWebsiteName(item.prompt || '', mode),
        category: item.category || defaultCategoryLabel(mode),
        outputMode: mode,
        prompt: item.prompt || '',
        finalOutput: item.finalOutput || item.content || '',
        chatHistory: Array.isArray(item.chatHistory) ? item.chatHistory : [],
        editThread: Array.isArray(item.editThread) ? item.editThread : [],
        selectedDesignIdx: typeof item.selectedDesignIdx === 'number' ? item.selectedDesignIdx : 0,
        hasWebsite: typeof item.hasWebsite === 'boolean' ? item.hasWebsite : mode === 'website',
        timestamp: item.timestamp || Date.now(),
        date:
          item.date ||
          new Date().toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
        badge: item.badge || 'Confirmed',
      };
    });
  } catch {
    return [];
  }
}

export function saveOrUpdateSession(session: SavedSession): SavedSession[] {
  const cleanSession: SavedSession = {
    ...session,
    id: sanitizeSessionId(session.id),
  };
  const existing = loadSavedSessions();
  const filtered = existing.filter((s) => s.id !== cleanSession.id);
  const updated = [cleanSession, ...filtered].slice(0, 40);
  try {
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.warn('Failed to persist session history to localStorage', e);
  }
  return updated;
}

export function deleteSavedSession(sessionId: string): SavedSession[] {
  const existing = loadSavedSessions();
  const updated = existing.filter((s) => s.id !== sessionId);
  try {
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.warn('Failed to delete session from localStorage', e);
  }
  return updated;
}

export function mergeSessionsByRecent(localList: SavedSession[], cloudList: SavedSession[]): SavedSession[] {
  const map = new Map<string, SavedSession>();
  for (const s of [...localList, ...cloudList]) {
    const existing = map.get(s.id);
    if (!existing || (s.timestamp || 0) >= (existing.timestamp || 0)) {
      map.set(s.id, s);
    }
  }
  const merged = Array.from(map.values())
    .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0))
    .slice(0, 40);
  try {
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(merged));
  } catch {
    // ignore quota warning
  }
  return merged;
}

// ---------- Firestore Authenticated Sync Helpers ----------

export async function upsertUserProfile(
  user: User,
  preferredLanguage: Language,
  hasPersonalApiKey: boolean
): Promise<void> {
  if (!user?.uid || !user.email) return;
  const userPath = `users/${user.uid}`;
  const userRef = doc(db, 'users', user.uid);
  try {
    const snap = await getDoc(userRef);
    const payloadBase = {
      displayName: (user.displayName || user.email.split('@')[0] || 'Voli User').slice(0, 120),
      email: user.email.slice(0, 200),
      photoURL: (user.photoURL || '').slice(0, 500),
      preferredLanguage,
      hasPersonalApiKey: Boolean(hasPersonalApiKey),
    };

    if (snap.exists()) {
      await updateDoc(userRef, {
        ...payloadBase,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(userRef, {
        uid: user.uid,
        ...payloadBase,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, userPath);
  }
}

export async function syncSessionToCloud(
  user: User,
  session: SavedSession,
  preferredLanguage: Language,
  hasPersonalApiKey: boolean
): Promise<void> {
  if (!user?.uid || !user.email) return;
  const sessionId = sanitizeSessionId(session.id);
  const path = `users/${user.uid}/sessions/${sessionId}`;

  try {
    // Ensure parent user profile doc exists first (required by firestore.rules)
    const userRef = doc(db, 'users', user.uid);
    const userSnap = await getDoc(userRef);
    if (!userSnap.exists()) {
      await upsertUserProfile(user, preferredLanguage, hasPersonalApiKey);
    }

    const sessionRef = doc(db, 'users', user.uid, 'sessions', sessionId);
    const existingSnap = await getDoc(sessionRef);

    const safeDesignIdx = Math.max(0, Math.min(3, Math.trunc(session.selectedDesignIdx || 0)));
    const boundedChatHistory = (session.chatHistory || []).slice(-100).map((m) => ({
      agentId: Number(m.agentId || 0),
      agentName: String(m.agentName || '').slice(0, 120),
      department: String(m.department || '').slice(0, 120),
      role: String(m.role || '').slice(0, 120),
      color: String(m.color || '').slice(0, 80),
      content: String(m.content || '').slice(0, 2000),
      timestamp: String(m.timestamp || '').slice(0, 40),
    }));
    const boundedEditThread = (session.editThread || []).slice(-100).map((m) => ({
      role: m.role === 'user' ? 'user' : 'agent',
      text: String(m.text || '').slice(0, 2000),
      time: String(m.time || '').slice(0, 40),
    }));

    const mutableFields = {
      websiteName: (session.websiteName || 'Voli Project').slice(0, 160),
      category: (session.category || 'General').slice(0, 120),
      outputMode: session.outputMode,
      prompt: (session.prompt || '').slice(0, 8000),
      finalOutput: (session.finalOutput || '').slice(0, 350000),
      chatHistory: boundedChatHistory,
      editThread: boundedEditThread,
      selectedDesignIdx: safeDesignIdx,
      hasWebsite: Boolean(session.hasWebsite),
      date: (session.date || '').slice(0, 64),
      badge: (session.badge || 'Confirmed').slice(0, 80),
    };

    if (existingSnap.exists()) {
      await updateDoc(sessionRef, {
        ...mutableFields,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(sessionRef, {
        id: sessionId,
        userId: user.uid,
        ...mutableFields,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function fetchUserSessionsFromCloud(userId: string): Promise<SavedSession[]> {
  if (!userId) return [];
  const path = `users/${userId}/sessions`;
  try {
    const q = query(
      collection(db, 'users', userId, 'sessions'),
      where('userId', '==', userId),
      orderBy('updatedAt', 'desc'),
      limit(40)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data() as any;
      const updatedMs =
        data.updatedAt && typeof data.updatedAt.toMillis === 'function'
          ? data.updatedAt.toMillis()
          : Date.now();
      return {
        id: data.id || d.id,
        websiteName: data.websiteName || 'Saved Project',
        category: data.category || 'General',
        outputMode: data.outputMode || 'plan_creative',
        prompt: data.prompt || '',
        finalOutput: data.finalOutput || '',
        chatHistory: Array.isArray(data.chatHistory) ? data.chatHistory : [],
        editThread: Array.isArray(data.editThread) ? data.editThread : [],
        selectedDesignIdx: typeof data.selectedDesignIdx === 'number' ? data.selectedDesignIdx : 0,
        hasWebsite: Boolean(data.hasWebsite),
        timestamp: updatedMs,
        date: data.date || '',
        badge: data.badge || 'Synced',
      } as SavedSession;
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function deleteSessionFromCloud(userId: string, sessionId: string): Promise<void> {
  if (!userId || !sessionId) return;
  const cleanId = sanitizeSessionId(sessionId);
  const path = `users/${userId}/sessions/${cleanId}`;
  try {
    await deleteDoc(doc(db, 'users', userId, 'sessions', cleanId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

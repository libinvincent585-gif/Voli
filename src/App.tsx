import React, { useState, useEffect, useRef } from 'react';
import { ALL_80_AGENTS, Agent } from './data/agents';
import { TRANSLATIONS, Language } from './data/translations';
import { OutputMode, isStrictWebsiteBuildIntent, detectCategoryAndDepartment, orderAgentsForDepartment } from './data/categories';
import { ComplexityMode, ComplexityConfig, analyzePromptComplexity } from './data/complexity';
import { Sidebar } from './components/Sidebar';
import { AgentFeed, DiscussionMessage } from './components/AgentFeed';
import { CinematicWarRoom } from './components/CinematicWarRoom';
import { OfficeStageView } from './components/OfficeStageView';
import { FinalOutputModal } from './components/FinalOutputModal';
import { HistoryDrawer } from './components/HistoryDrawer';
import { ApiKeyModal } from './components/ApiKeyModal';
import { GitHubModal } from './components/GitHubModal';
import { InteractiveClassView } from './components/InteractiveClassView';
import {
  auth,
  googleProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  User,
} from './firebase';
import {
  SavedSession,
  EditThreadMessage,
  deriveWebsiteName,
  loadSavedSessions,
  saveOrUpdateSession,
  deleteSavedSession,
  mergeSessionsByRecent,
  upsertUserProfile,
  syncSessionToCloud,
  fetchUserSessionsFromCloud,
  deleteSessionFromCloud,
} from './types/session';
import {
  Menu, Sparkles, Globe, PlusCircle, Volume2, VolumeX, ArrowLeft,
  Network, ListOrdered, LayoutDashboard, GitBranch, History as HistoryIcon, KeyRound
} from 'lucide-react';

export default function App() {
  const [prompt, setPrompt] = useState('');
  const [outputMode, setOutputMode] = useState<OutputMode>('website');
  const [selectedCategory, setSelectedCategory] = useState<string>('General');
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('voli_gemini_api_key') || '');
  const [serverKeyConfigured, setServerKeyConfigured] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [language, setLanguage] = useState<Language>('en');
  const [viewMode, setViewMode] = useState<'office' | 'cinematic' | 'feed'>('office');
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState(false);
  const [isLiveClassOpen, setIsLiveClassOpen] = useState(false);
  const [isGitHubModalOpen, setIsGitHubModalOpen] = useState(false);
  const [isHistoryDrawerOpen, setIsHistoryDrawerOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [agentCountOption, setAgentCountOption] = useState<number | 'auto'>(80);
  const [voiceEnabled, setVoiceEnabled] = useState(false);

  // Adaptive Complexity & Timing
  const [complexityMode, setComplexityMode] = useState<ComplexityMode>('auto');
  const [maxCapSeconds, setMaxCapSeconds] = useState<number>(30);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);

  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [currentAgentIndex, setCurrentAgentIndex] = useState(0);
  const [agentStatuses, setAgentStatuses] = useState<Record<number, 'waiting' | 'speaking' | 'done'>>({});
  const [history, setHistory] = useState<DiscussionMessage[]>([]);
  const [activeAgentId, setActiveAgentId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [userIntervention, setUserIntervention] = useState<string>('');
  const [isCooldown, setIsCooldown] = useState(false);
  const [cooldownTimer, setCooldownTimer] = useState(0);

  const [finalOutput, setFinalOutput] = useState<string | null>(null);
  const [liveDraftOutput, setLiveDraftOutput] = useState<string>('');
  const [isFinalOutputModalOpen, setIsFinalOutputModalOpen] = useState(false);

  // Persistent Session & Multi-Design Live Builder State
  const [savedSessions, setSavedSessions] = useState<SavedSession[]>(() => loadSavedSessions());
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [websiteName, setWebsiteName] = useState<string>('');
  const [selectedDesignIdx, setSelectedDesignIdx] = useState<number>(0);
  const [editThread, setEditThread] = useState<EditThreadMessage[]>([]);

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  // Active detected complexity configuration & effective smart cap
  const detectedConfig: ComplexityConfig = analyzePromptComplexity(prompt, outputMode, complexityMode);
  const effectiveCapSeconds = complexityMode === 'auto' ? detectedConfig.defaultCapSeconds : maxCapSeconds;

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('voli_lang', lang);
    if (user) {
      void upsertUserProfile(user, lang, Boolean(apiKey)).catch(console.error);
    }
  };

  // Firebase Auth listener + per-user API key auto-activation + Firestore session merge
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (signedUser) => {
      setUser(signedUser);
      if (signedUser?.uid) {
        const accountKeyName = `voli_gemini_api_key_${signedUser.uid}`;
        const savedAccountKey = localStorage.getItem(accountKeyName) || '';
        const fallbackGlobalKey = localStorage.getItem('voli_gemini_api_key') || '';
        const resolvedKey = savedAccountKey || fallbackGlobalKey;

        if (resolvedKey) {
          setApiKey(resolvedKey);
          localStorage.setItem('voli_gemini_api_key', resolvedKey);
          if (!savedAccountKey) {
            localStorage.setItem(accountKeyName, resolvedKey);
          }
        }

        try {
          await upsertUserProfile(signedUser, language, Boolean(resolvedKey));
          const cloudList = await fetchUserSessionsFromCloud(signedUser.uid);
          if (cloudList.length > 0) {
            setSavedSessions((prevLocal) => mergeSessionsByRecent(prevLocal, cloudList));
          }
        } catch (err) {
          console.error('Failed to sync profile/sessions on login:', err);
        }
      }
    });
    return () => unsub();
  }, []);

  // Check if backend / Vercel runtime has GEMINI_API_KEY configured
  useEffect(() => {
    fetch('/api/status')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (typeof d?.serverKeyConfigured === 'boolean') {
          setServerKeyConfigured(d.serverKeyConfigured);
        }
      })
      .catch(() => {
        /* ignore offline status probe */
      });
  }, []);

  const handleGoogleLogin = async () => {
    setAuthBusy(true);
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err: any) {
      setAuthError(err?.message || 'Google sign-in popup could not complete.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleGoogleLogout = async () => {
    setAuthBusy(true);
    setAuthError(null);
    try {
      await signOut(auth);
    } catch (err: any) {
      setAuthError(err?.message || 'Failed to sign out.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleNewProject = () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setIsRunning(false);
    setIsPaused(false);
    setHasStarted(false);
    setIsCooldown(false);
    setPrompt('');
    setSelectedCategory('General');
    setHistory([]);
    setCurrentAgentIndex(0);
    setElapsedSeconds(0);
    setAgentStatuses({});
    setActiveAgentId(null);
    setFinalOutput(null);
    setLiveDraftOutput('');
    setIsFinalOutputModalOpen(false);
    setActiveSessionId(null);
    setWebsiteName('');
    setSelectedDesignIdx(0);
    setEditThread([]);
    setError(null);
    setUserIntervention('');
  };

  const handleCancel = () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setIsRunning(false);
    setIsPaused(false);
    setIsCooldown(false);
    setHasStarted(false);
    setActiveAgentId(null);
    setElapsedSeconds(0);
    setError(null);
  };

  const handleBack = () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    if (isFinalOutputModalOpen) {
      setIsFinalOutputModalOpen(false);
    } else if (finalOutput) {
      setFinalOutput(null);
      setIsFinalOutputModalOpen(false);
    } else if (hasStarted) {
      setIsRunning(false);
      setIsPaused(false);
      setIsCooldown(false);
      setHasStarted(false);
      setHistory([]);
      setElapsedSeconds(0);
    }
  };

  const topicRouting = detectCategoryAndDepartment(prompt, outputMode);

  const getActiveAgentsSubset = (): Agent[] => {
    let count = 80;
    if (agentCountOption === 40) count = 40;
    else if (agentCountOption === 60) count = 60;

    return orderAgentsForDepartment(ALL_80_AGENTS, topicRouting.department, count);
  };

  const activeAgents = getActiveAgentsSubset();

  const handleSaveApiKey = (key: string) => {
    setApiKey(key);
    if (key) {
      localStorage.setItem('voli_gemini_api_key', key);
      if (user?.uid) {
        localStorage.setItem(`voli_gemini_api_key_${user.uid}`, key);
      }
    } else {
      localStorage.removeItem('voli_gemini_api_key');
      if (user?.uid) {
        localStorage.removeItem(`voli_gemini_api_key_${user.uid}`);
      }
    }
    if (user?.uid) {
      void upsertUserProfile(user, language, Boolean(key)).catch(console.error);
    }
  };

  const runningRef = useRef(isRunning);
  runningRef.current = isRunning;

  const pausedRef = useRef(isPaused);
  pausedRef.current = isPaused;

  const currentIndexRef = useRef(currentAgentIndex);
  currentIndexRef.current = currentAgentIndex;

  const historyRef = useRef(history);
  historyRef.current = history;

  const interventionRef = useRef(userIntervention);
  interventionRef.current = userIntervention;

  const voiceRef = useRef(voiceEnabled);
  voiceRef.current = voiceEnabled;

  const outputModeRef = useRef(outputMode);
  outputModeRef.current = outputMode;

  const elapsedRef = useRef(elapsedSeconds);
  elapsedRef.current = elapsedSeconds;

  const maxCapRef = useRef(effectiveCapSeconds);
  maxCapRef.current = effectiveCapSeconds;

  const configRef = useRef(detectedConfig);
  configRef.current = detectedConfig;

  const activeSessionIdRef = useRef(activeSessionId);
  activeSessionIdRef.current = activeSessionId;

  const websiteNameRef = useRef(websiteName);
  websiteNameRef.current = websiteName;

  const selectedCategoryRef = useRef(selectedCategory);
  selectedCategoryRef.current = selectedCategory;

  const selectedDesignIdxRef = useRef(selectedDesignIdx);
  selectedDesignIdxRef.current = selectedDesignIdx;

  const editThreadRef = useRef(editThread);
  editThreadRef.current = editThread;

  // Persist updates to active session automatically
  useEffect(() => {
    if (!finalOutput || !activeSessionId) return;
    const updatedSession: SavedSession = {
      id: activeSessionId,
      websiteName: websiteName || deriveWebsiteName(prompt, outputMode),
      category: selectedCategory || 'General',
      outputMode,
      prompt,
      finalOutput,
      chatHistory: history,
      editThread,
      selectedDesignIdx,
      hasWebsite: outputMode === 'website',
      timestamp: Date.now(),
      date: new Date().toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
      badge: detectedConfig.badge,
    };
    setSavedSessions(saveOrUpdateSession(updatedSession));
    if (user?.uid) {
      void syncSessionToCloud(user, updatedSession, language, Boolean(apiKey)).catch(console.error);
    }
  }, [finalOutput, websiteName, selectedDesignIdx, editThread, history, activeSessionId]);

  // Speech cancel effect
  useEffect(() => {
    if ((isPaused || !isRunning) && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, [isPaused, isRunning]);

  // Live Timer Effect (1 second ticker)
  useEffect(() => {
    let ticker: any;
    if (isRunning && !isPaused && !isCooldown) {
      ticker = setInterval(() => {
        setElapsedSeconds((prev) => {
          const next = prev + 1;
          if (next >= maxCapRef.current && runningRef.current) {
            triggerFinalSynthesis();
          }
          return next;
        });
      }, 1000);
    }
    return () => clearInterval(ticker);
  }, [isRunning, isPaused, isCooldown]);

  // Rate limit cooldown
  useEffect(() => {
    let timer: any;
    if (isCooldown && cooldownTimer > 0) {
      timer = setInterval(() => {
        setCooldownTimer((prev) => {
          if (prev <= 1) {
            setIsCooldown(false);
            setIsRunning(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isCooldown, cooldownTimer]);

  // Main 24-Specialist x 7-Department Multi-Agent Wave Loop
  useEffect(() => {
    let isCancelled = false;

    async function runLoop() {
      if (!isRunning || isPaused || isCooldown) return;

      const agentsList = activeAgents;
      let idx = currentIndexRef.current;
      const currentConfig = configRef.current;
      const targetTurns = Math.min(currentConfig.maxTurns, agentsList.length);
      const waveSize = 8;

      while (idx < targetTurns && runningRef.current && !pausedRef.current && !isCooldown) {
        if (elapsedRef.current >= maxCapRef.current) break;

        const waveAgents = agentsList.slice(idx, Math.min(idx + waveSize, targetTurns));
        if (waveAgents.length === 0) break;

        setActiveAgentId(waveAgents[0].id);
        setAgentStatuses((prev) => {
          const next = { ...prev };
          for (const a of waveAgents) next[a.id] = 'speaking';
          return next;
        });

        try {
          const res = await fetch('/api/agent-wave', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              userPrompt: prompt,
              agents: waveAgents,
              history: historyRef.current,
              waveOffset: idx,
              userApiKey: apiKey,
              userIntervention: interventionRef.current,
              language,
              outputMode: outputModeRef.current,
              selectedCategory: selectedCategoryRef.current,
            }),
          });

          if (interventionRef.current) {
            setUserIntervention('');
          }

          if (res.status === 429) {
            setIsRunning(false);
            setIsCooldown(true);
            setCooldownTimer(15);
            setError('Rate limit reached. Auto-cooling down for 15s...');
            break;
          }

          const data = await res.json();
          if (!res.ok) {
            throw new Error(data.error || 'Failed to generate specialist wave');
          }

          if (isCancelled || !runningRef.current) break;

          const items: Array<{ agentId: number; text: string }> = Array.isArray(data.items) ? data.items : [];
          const textById = new Map<number, string>(items.map((it) => [Number(it.agentId), String(it.text || '')]));
          const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

          const newMessages: DiscussionMessage[] = waveAgents.map((agent) => ({
            agentId: agent.id,
            agentName: agent.name,
            department: agent.department,
            role: agent.role,
            color: agent.color,
            content:
              textById.get(agent.id) ||
              `${agent.name} (${agent.role}): Contributed ${agent.department} perspective.`,
            timestamp,
          }));

          const updatedHistory = [...historyRef.current, ...newMessages];
          historyRef.current = updatedHistory;
          setHistory(updatedHistory);
          setAgentStatuses((prev) => {
            const next = { ...prev };
            for (const a of waveAgents) next[a.id] = 'done';
            return next;
          });
          setActiveAgentId(waveAgents[waveAgents.length - 1].id);
          idx += waveAgents.length;
          setCurrentAgentIndex(idx);

          if (voiceRef.current && runningRef.current && !pausedRef.current && 'speechSynthesis' in window && newMessages[0]) {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(
              `${newMessages[0].agentName}: ${newMessages[0].content.slice(0, 180)}`
            );
            utterance.rate = 1.0;
            window.speechSynthesis.speak(utterance);
          }

          if (idx < targetTurns && runningRef.current && !pausedRef.current && !isCooldown && currentConfig.turnDelayMs > 0) {
            await new Promise((r) => setTimeout(r, currentConfig.turnDelayMs));
          }
        } catch (err: any) {
          console.error(err);
          setError(err.message || 'Error occurred during specialist wave');
          setIsRunning(false);
          break;
        }
      }

      if ((idx >= targetTurns || elapsedRef.current >= maxCapRef.current) && runningRef.current) {
        setIsRunning(false);
        setActiveAgentId(null);
        await triggerFinalSynthesis();
      }
    }

    if (isRunning && !isPaused && !isCooldown) {
      runLoop();
    }

    return () => {
      isCancelled = true;
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    };
  }, [isRunning, isPaused, isCooldown]);

  const handleStart = () => {
    if (!prompt.trim()) return;
    const routed = detectCategoryAndDepartment(prompt, outputMode);
    const strictWeb = isStrictWebsiteBuildIntent(prompt);
    const resolvedMode: OutputMode = strictWeb ? 'website' : routed.outputMode;
    if (outputMode !== resolvedMode) {
      setOutputMode(resolvedMode);
    }
    outputModeRef.current = resolvedMode;

    const shouldOverrideCategory =
      !selectedCategory ||
      selectedCategory === 'General' ||
      (!strictWeb && selectedCategory === 'App & Website Building') ||
      routed.categoryName === 'Product Making & Engineering' ||
      routed.categoryName === 'Comedy & Creative';
    const resolvedCategory = shouldOverrideCategory ? routed.categoryName : selectedCategory;
    if (resolvedCategory !== selectedCategory) {
      setSelectedCategory(resolvedCategory);
    }
    selectedCategoryRef.current = resolvedCategory;

    const newSessionId = Date.now().toString();
    const initialName = deriveWebsiteName(prompt, resolvedMode);
    setError(null);
    setHistory([]);
    setCurrentAgentIndex(0);
    setElapsedSeconds(0);
    setAgentStatuses({});
    setFinalOutput(null);
    setLiveDraftOutput('');
    setActiveSessionId(newSessionId);
    setWebsiteName(initialName);
    setSelectedDesignIdx(0);
    setEditThread([]);
    setHasStarted(true);
    setIsPaused(false);
    setIsCooldown(false);
    setUserIntervention('');

    // Zero-delay instant Class progression (reserve longer multi-agent loop for debates/builds)
    if (resolvedMode === 'language_class' && complexityMode !== 'deep') {
      setIsRunning(false);
      void triggerFinalSynthesis(resolvedMode);
      return;
    }

    // Instant zero-wait starter draft so Live Code & Preview is immediately playable beneath the Round Table!
    void fetch('/api/final-output', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userPrompt: prompt,
        history: [],
        userApiKey: apiKey,
        outputMode: resolvedMode,
        selectedCategory: resolvedCategory,
        language,
        fastStarter: true,
      }),
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.text) setLiveDraftOutput(d.text);
      })
      .catch(() => {
        /* ignore background draft fetch error */
      });

    setIsRunning(true);
  };

  const handlePause = () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setIsPaused(true);
  };

  const handleResume = () => {
    setIsPaused(false);
    setError(null);
    setIsCooldown(false);
  };

  const handleIntervention = (text: string) => {
    setUserIntervention(text);
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setHistory((prev) => [
      ...prev,
      {
        agentId: 999,
        agentName: 'User (Intervention / Constraint)',
        department: 'User War Room',
        role: 'Lead Strategist',
        color: 'from-amber-500 to-red-600',
        content: text,
        timestamp,
      },
    ]);
  };

  const triggerFinalSynthesis = async (explicitMode?: OutputMode) => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setIsRunning(false);
    setActiveAgentId(null);
    try {
      const candidateMode = explicitMode || outputModeRef.current;
      const mode: OutputMode = isStrictWebsiteBuildIntent(prompt) ? 'website' : candidateMode;
      outputModeRef.current = mode;
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 18000);
      let res: Response;
      try {
        res = await fetch('/api/final-output', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            userPrompt: prompt,
            history: historyRef.current,
            userApiKey: apiKey,
            outputMode: mode,
            selectedCategory: selectedCategoryRef.current,
            language,
          }),
        });
      } finally {
        clearTimeout(timeoutId);
      }

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to compile final output');

      const sessionId = activeSessionIdRef.current || Date.now().toString();
      if (!activeSessionIdRef.current) setActiveSessionId(sessionId);

      const resolvedName = websiteNameRef.current || deriveWebsiteName(prompt, mode);
      if (!websiteNameRef.current) setWebsiteName(resolvedName);

      const initialThread: EditThreadMessage[] = [
        {
          role: 'agent',
          text:
            mode === 'website'
              ? '4 live visual design variants are ready in the Live Preview! Which design do you prefer? Is this good enough, or would you like to change anything here? (ഇത് മതിയോ, അതോ മാറ്റം വരുത്താനുണ്ടോ?)'
              : 'Your confirmed result is ready! Is this good enough, or would you like to refine or expand anything here? (ഇത് മതിയോ, അതോ മാറ്റം വരുത്താനുണ്ടോ?)',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ];
      setEditThread(initialThread);
      setFinalOutput(data.text);
      setIsFinalOutputModalOpen(true);

      const newSession: SavedSession = {
        id: sessionId,
        websiteName: resolvedName,
        category: selectedCategoryRef.current || 'General',
        outputMode: mode,
        prompt,
        finalOutput: data.text,
        chatHistory: historyRef.current,
        editThread: initialThread,
        selectedDesignIdx: selectedDesignIdxRef.current,
        hasWebsite: mode === 'website',
        timestamp: Date.now(),
        date: new Date().toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
        badge: configRef.current.badge,
      };
      setSavedSessions(saveOrUpdateSession(newSession));
      if (user?.uid) {
        void syncSessionToCloud(user, newSession, language, Boolean(apiKey)).catch(console.error);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to compile final master deliverable');
    }
  };

  const handleStopAndBuild = async () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setIsRunning(false);
    setIsPaused(false);
    setIsCooldown(false);
    await triggerFinalSynthesis();
  };

  const handleOpenHistorySession = (session: SavedSession) => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setIsRunning(false);
    setIsPaused(false);
    setIsCooldown(false);
    setActiveAgentId(null);
    setError(null);

    setActiveSessionId(session.id);
    setPrompt(session.prompt);
    setOutputMode(session.outputMode);
    setSelectedCategory(session.category || 'General');
    setWebsiteName(session.websiteName);
    setHistory(session.chatHistory || []);
    setEditThread(session.editThread || []);
    setSelectedDesignIdx(session.selectedDesignIdx || 0);
    setFinalOutput(session.finalOutput);
    setHasStarted(true);
    setViewMode('feed');
    setIsHistoryDrawerOpen(false);
    setIsFinalOutputModalOpen(true);
  };

  const handleDeleteHistorySession = (sessionId: string) => {
    setSavedSessions(deleteSavedSession(sessionId));
    if (user?.uid) {
      void deleteSessionFromCloud(user.uid, sessionId).catch(console.error);
    }
    if (activeSessionId === sessionId) {
      setActiveSessionId(null);
    }
  };

  const handleFollowUp = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const userMsg: DiscussionMessage = {
      agentId: 999,
      agentName: 'User (Follow-Up Request)',
      department: 'User War Room',
      role: 'Product Lead',
      color: 'from-amber-500 to-red-600',
      content: trimmed,
      timestamp,
    };

    const updatedHistory = [...historyRef.current, userMsg];
    setHistory(updatedHistory);

    const leadAgent = activeAgents[0] || ALL_80_AGENTS[0];
    try {
      const res = await fetch('/api/agent-turn', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userPrompt: prompt,
          agent: leadAgent,
          history: updatedHistory,
          userApiKey: apiKey,
          userIntervention: trimmed,
          language,
          outputMode,
          selectedCategory,
        }),
      });
      const data = await res.json();
      if (res.ok && data.text) {
        const replyMsg: DiscussionMessage = {
          agentId: leadAgent.id,
          agentName: leadAgent.name,
          department: leadAgent.department,
          role: leadAgent.role,
          color: leadAgent.color,
          content: data.text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        };
        setHistory((prev) => [...prev, replyMsg]);
      }

      if (finalOutput) {
        const htmlMatch = finalOutput.match(/```(?:html|HTML)(?::[^\n]*)?\n([\s\S]*?)```/);
        const cssMatch = finalOutput.match(/```(?:css|CSS)(?::[^\n]*)?\n([\s\S]*?)```/);
        const jsMatch = finalOutput.match(/```(?:javascript|js|JS)(?::script\.js)?\n([\s\S]*?)```/);

        const synthRes = await fetch('/api/final-output', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userPrompt: `${prompt}\n\nUSER FOLLOW-UP EDIT / QUESTION: ${trimmed}`,
            history: [...updatedHistory],
            userApiKey: apiKey,
            outputMode,
            selectedCategory,
            language,
            currentHtml: htmlMatch?.[1]?.trim(),
            currentCss: cssMatch?.[1]?.trim(),
            currentJs: jsMatch?.[1]?.trim(),
            editInstruction: trimmed,
          }),
        });
        const synthData = await synthRes.json();
        if (synthRes.ok && synthData.text) {
          setFinalOutput(synthData.text);
          setEditThread((prev) => [
            ...prev,
            { role: 'user', text: trimmed, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
            {
              role: 'agent',
              text: 'Applied your chat follow-up directly into the live build! Is this good enough, or would you like to change anything else? (ഇത് മതിയോ, അതോ മാറ്റം വരുത്താനുണ്ടോ?)',
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            },
          ]);
        }
      }
    } catch (err: any) {
      setError(err.message || 'Follow-up update failed');
    }
  };

  return (
    <div className="flex h-[100dvh] w-full max-w-full bg-slate-950 text-slate-100 overflow-hidden font-sans relative">
      {isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-xs lg:hidden transition-opacity"
        />
      )}

      <Sidebar
        agents={activeAgents}
        activeAgentId={activeAgentId}
        agentStatuses={agentStatuses}
        agentCountOption={agentCountOption}
        onAgentCountChange={setAgentCountOption}
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        t={t}
      />

      <div className="flex-1 flex flex-col min-w-0 w-full overflow-hidden">
        {/* Responsive Header: auto-adapts across mobile phones, tablets, and desktops without overflow */}
        <header className="min-h-[56px] w-full border-b border-slate-800 bg-slate-950/90 backdrop-blur-md px-2.5 sm:px-4 py-2 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 min-w-0 shrink-0">
            {(hasStarted || finalOutput) && (
              <button
                onClick={handleBack}
                title="Back to previous step"
                className="p-1.5 sm:p-2 rounded-xl bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors flex items-center gap-1 text-xs font-medium shrink-0"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back</span>
              </button>
            )}

            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              aria-label="Open 80 Agents sidebar"
              className="lg:hidden p-1.5 sm:p-2 rounded-xl bg-slate-900 text-slate-400 hover:text-white shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 min-w-0">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-gradient-to-tr from-indigo-600 via-violet-600 to-fuchsia-600 flex items-center justify-center shadow-lg shadow-indigo-600/30 shrink-0">
                <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
              </div>
              <div className="flex items-center min-w-0">
                <span className="font-bold text-xs sm:text-sm tracking-tight bg-gradient-to-r from-white via-indigo-200 to-indigo-400 bg-clip-text text-transparent whitespace-nowrap">
                  {t.appName}
                </span>
                <span className="text-xs text-slate-400 hidden sm:inline ml-2 whitespace-nowrap">
                  | {activeAgents.length} Agents
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-1.5 sm:gap-2.5 min-w-0 max-w-full">
            {/* Top GitHub Button - ONLY shown in website & code mode */}
            {outputMode === 'website' && (
              <button
                onClick={() => setIsGitHubModalOpen(true)}
                title="GitHub Hub"
                className="flex items-center gap-1 px-2 sm:px-3 py-1.5 rounded-xl bg-emerald-600/20 border border-emerald-500/30 text-emerald-300 text-xs font-semibold hover:bg-emerald-600/30 transition-all shrink-0"
              >
                <GitBranch className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">GitHub Hub</span>
              </button>
            )}

            {/* Google Account & Live Gemini API Status Button */}
            <button
              onClick={() => setIsApiKeyModalOpen(true)}
              title={
                user
                  ? `Signed in as ${user.email}`
                  : serverKeyConfigured
                  ? 'Live Gemini Server Key Active'
                  : 'Sign in with Google & Set Gemini API Key'
              }
              className={`flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-xl border text-xs font-medium transition-all shrink-0 ${
                apiKey || serverKeyConfigured || user
                  ? 'bg-emerald-600/15 border-emerald-500/30 text-emerald-300'
                  : 'bg-slate-900 hover:bg-slate-800 border-slate-800 text-slate-300'
              }`}
            >
              {user?.photoURL ? (
                <img src={user.photoURL} alt={user.displayName || 'User'} className="w-4 h-4 rounded-full" />
              ) : (
                <KeyRound className="w-3.5 h-3.5 text-indigo-400" />
              )}
              <span className="hidden md:inline whitespace-nowrap">
                {user
                  ? `${(user.displayName || user.email || 'User').split(' ')[0]} · ${
                      apiKey ? 'Key Active' : serverKeyConfigured ? 'Live AI Active' : 'Add Key'
                    }`
                  : apiKey
                  ? 'API Key Active'
                  : serverKeyConfigured
                  ? 'Live AI Active'
                  : 'Sign In / API Key'}
              </span>
            </button>

            {/* Searchable History Drawer Button */}
            <button
              onClick={() => setIsHistoryDrawerOpen(true)}
              className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 text-xs font-medium transition-all shrink-0"
              title="Open saved websites & sessions history"
            >
              <HistoryIcon className="w-3.5 h-3.5 text-indigo-400" />
              <span className="hidden sm:inline">History</span>
              <span className="px-1.5 py-0.5 rounded-md bg-indigo-600/20 text-indigo-300 text-[10px] font-bold">
                {savedSessions.length}
              </span>
            </button>

            {/* View Mode Toggle */}
            {hasStarted && (
              <div className="flex bg-slate-900 p-0.5 rounded-xl border border-slate-800 text-xs shrink-0">
                <button
                  onClick={() => setViewMode('office')}
                  title="War Room Board"
                  className={`flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg font-medium transition-all ${
                    viewMode === 'office'
                      ? 'bg-indigo-600 text-white shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <LayoutDashboard className="w-3.5 h-3.5" /> <span className="hidden sm:inline">War Room Board</span>
                </button>
                <button
                  onClick={() => setViewMode('cinematic')}
                  title="Arena"
                  className={`flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg font-medium transition-all ${
                    viewMode === 'cinematic'
                      ? 'bg-indigo-600 text-white shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Network className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Arena</span>
                </button>
                <button
                  onClick={() => setViewMode('feed')}
                  title="Chat & Feed"
                  className={`flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg font-medium transition-all ${
                    viewMode === 'feed'
                      ? 'bg-indigo-600 text-white shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <ListOrdered className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Chat & Feed</span>
                </button>
              </div>
            )}

            {/* Voice Toggle */}
            <button
              onClick={() => {
                const next = !voiceEnabled;
                setVoiceEnabled(next);
                if (!next && 'speechSynthesis' in window) {
                  window.speechSynthesis.cancel();
                }
              }}
              title={voiceEnabled ? 'Voice enabled' : 'Voice muted'}
              className={`p-1.5 sm:p-2 rounded-xl border text-xs font-medium transition-all shrink-0 ${
                voiceEnabled
                  ? 'bg-indigo-600/20 border-indigo-500/30 text-indigo-300'
                  : 'bg-slate-900 border-slate-800 text-slate-400'
              }`}
            >
              {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* New Project Button */}
            <button
              onClick={handleNewProject}
              title="New Project"
              className="flex items-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-xs font-medium transition-all shrink-0"
            >
              <PlusCircle className="w-3.5 h-3.5 text-indigo-400" />
              <span className="hidden sm:inline">New</span>
            </button>

            {/* Language Selector */}
            <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-xl px-1.5 sm:px-2 py-1 text-xs shrink-0">
              <Globe className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
              <select
                value={language}
                onChange={(e) => handleLanguageChange(e.target.value as Language)}
                className="bg-transparent text-slate-200 focus:outline-none cursor-pointer text-xs max-w-[74px]"
              >
                <option value="en" className="bg-slate-900 text-white">EN</option>
                <option value="ml" className="bg-slate-900 text-white">മലയാളം</option>
                <option value="hi" className="bg-slate-900 text-white">हिंदी</option>
                <option value="kn" className="bg-slate-900 text-white">ಕನ್ನಡ</option>
              </select>
            </div>

            {finalOutput && (
              <button
                onClick={() => setIsFinalOutputModalOpen(true)}
                className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-300 text-xs font-semibold hover:bg-indigo-600/30 transition-all animate-pulse shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Live Preview</span>
              </button>
            )}
          </div>
        </header>

        {/* Main View Area */}
        {!hasStarted ? (
          <AgentFeed
            prompt={prompt}
            setPrompt={setPrompt}
            outputMode={outputMode}
            setOutputMode={setOutputMode}
            selectedCategoryName={selectedCategory}
            onCategorySelect={setSelectedCategory}
            complexityMode={complexityMode}
            setComplexityMode={setComplexityMode}
            maxCapSeconds={effectiveCapSeconds}
            setMaxCapSeconds={setMaxCapSeconds}
            detectedConfig={detectedConfig}
            isRunning={isRunning}
            isPaused={isPaused}
            onStart={handleStart}
            onPause={handlePause}
            onResume={handleResume}
            onStopAndBuild={handleStopAndBuild}
            onCancel={handleCancel}
            history={history}
            activeAgentId={activeAgentId}
            error={error}
            onRetry={handleResume}
            hasStarted={hasStarted}
            hasFinalOutput={!!finalOutput}
            onOpenLivePreview={() => setIsFinalOutputModalOpen(true)}
            onOpenLiveClass={() => setIsLiveClassOpen(true)}
            language={language}
            t={t}
            onIntervention={handleIntervention}
            onFollowUp={handleFollowUp}
            isCooldown={isCooldown}
            cooldownTimer={cooldownTimer}
          />
        ) : viewMode === 'office' ? (
          <OfficeStageView
            agents={activeAgents}
            activeAgentId={activeAgentId}
            agentStatuses={agentStatuses}
            history={history}
            isRunning={isRunning}
            isPaused={isPaused}
            onPause={handlePause}
            onResume={handleResume}
            onStopAndBuild={handleStopAndBuild}
            onCancel={handleCancel}
            userPrompt={prompt}
            selectedCategory={selectedCategory === 'General' ? topicRouting.categoryName : selectedCategory}
            primaryDepartment={topicRouting.department}
            outputMode={outputMode}
            liveCodeOutput={finalOutput || liveDraftOutput}
            hasFinalOutput={!!finalOutput}
            onOpenLivePreview={() => setIsFinalOutputModalOpen(true)}
            elapsedSeconds={elapsedSeconds}
            maxCapSeconds={effectiveCapSeconds}
            targetTurns={Math.min(detectedConfig.maxTurns, activeAgents.length)}
            complexityLabel={detectedConfig.badge}
            t={t}
          />
        ) : viewMode === 'cinematic' ? (
          <CinematicWarRoom
            agents={activeAgents}
            activeAgentId={activeAgentId}
            agentStatuses={agentStatuses}
            history={history}
            isRunning={isRunning}
            isPaused={isPaused}
            onPause={handlePause}
            onResume={handleResume}
            onStopAndBuild={handleStopAndBuild}
            onCancel={handleCancel}
            userPrompt={prompt}
            elapsedSeconds={elapsedSeconds}
            maxCapSeconds={effectiveCapSeconds}
            complexityLabel={detectedConfig.badge}
            t={t}
          />
        ) : (
          <AgentFeed
            prompt={prompt}
            setPrompt={setPrompt}
            outputMode={outputMode}
            setOutputMode={setOutputMode}
            selectedCategoryName={selectedCategory}
            onCategorySelect={setSelectedCategory}
            complexityMode={complexityMode}
            setComplexityMode={setComplexityMode}
            maxCapSeconds={effectiveCapSeconds}
            setMaxCapSeconds={setMaxCapSeconds}
            detectedConfig={detectedConfig}
            isRunning={isRunning}
            isPaused={isPaused}
            onStart={handleStart}
            onPause={handlePause}
            onResume={handleResume}
            onStopAndBuild={handleStopAndBuild}
            onCancel={handleCancel}
            history={history}
            activeAgentId={activeAgentId}
            error={error}
            onRetry={handleResume}
            hasStarted={hasStarted}
            hasFinalOutput={!!finalOutput}
            onOpenLivePreview={() => setIsFinalOutputModalOpen(true)}
            onOpenLiveClass={() => setIsLiveClassOpen(true)}
            language={language}
            t={t}
            onIntervention={handleIntervention}
            onFollowUp={handleFollowUp}
            isCooldown={isCooldown}
            cooldownTimer={cooldownTimer}
          />
        )}
      </div>

      {/* Searchable History Drawer */}
      <HistoryDrawer
        isOpen={isHistoryDrawerOpen}
        onClose={() => setIsHistoryDrawerOpen(false)}
        sessions={savedSessions}
        onOpenSession={handleOpenHistorySession}
        onDeleteSession={handleDeleteHistorySession}
      />

      {/* GitHub Hub Modal */}
      <GitHubModal
        isOpen={isGitHubModalOpen}
        onClose={() => setIsGitHubModalOpen(false)}
      />

      {/* Account Login & API Key Modal */}
      <ApiKeyModal
        isOpen={isApiKeyModalOpen}
        onClose={() => setIsApiKeyModalOpen(false)}
        apiKey={apiKey}
        serverKeyConfigured={serverKeyConfigured}
        onSave={handleSaveApiKey}
        user={user}
        onGoogleLogin={handleGoogleLogin}
        onGoogleLogout={handleGoogleLogout}
        authBusy={authBusy}
        authError={authError}
      />

      {/* Live Step-1 Language & Scratch Coding Classroom Modal */}
      {isLiveClassOpen && (
        <InteractiveClassView
          isModal
          initialTopic={prompt || selectedCategory}
          language={language}
          onClose={() => setIsLiveClassOpen(false)}
        />
      )}

      {/* Dynamic Final Output Modal with 4 Design Variants & Live Edit Check-In Loop */}
      {finalOutput && (
        <FinalOutputModal
          isOpen={isFinalOutputModalOpen}
          onClose={() => setIsFinalOutputModalOpen(false)}
          finalOutput={finalOutput}
          userPrompt={prompt}
          selectedCategory={selectedCategory}
          outputMode={outputMode}
          userApiKey={apiKey}
          language={language}
          websiteName={websiteName || deriveWebsiteName(prompt, outputMode)}
          onWebsiteNameChange={setWebsiteName}
          selectedDesignIdx={selectedDesignIdx}
          onSelectedDesignIdxChange={setSelectedDesignIdx}
          editThread={editThread}
          onEditThreadChange={setEditThread}
          onUpdateFinalOutput={setFinalOutput}
          onTransitionToChat={() => {
            setIsFinalOutputModalOpen(false);
            setViewMode('feed');
          }}
          onOpenHistoryDrawer={() => setIsHistoryDrawerOpen(true)}
          savedCount={savedSessions.length}
        />
      )}
    </div>
  );
}

import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  BookOpen, Code, Volume2, Play, Pause, ChevronRight, ChevronLeft,
  CheckCircle2, Sparkles, Download, RotateCcw, X, Globe, Layers, Mic, Square,
  MessageSquare, Search, ArrowLeftRight, Send
} from 'lucide-react';
import { Language } from '../data/translations';
import {
  LearnerLangCode,
  SUPPORTED_CLASS_LANGUAGES,
  CurriculumTrackId,
  CURRICULUM_TRACKS,
  CurriculumPart,
  getCurriculumParts,
} from '../data/classCurricula';

export interface LetterTile {
  char: string;
  sound: string;
  word?: string;
}

export interface LanguageLessonCard {
  step: number;
  stage: string;
  title: string;
  targetText: string;
  phonetic: string;
  meaning: string;
  example: string;
  langCode: string;
  letters?: LetterTile[];
}

export interface ScratchCodingStep {
  step: number;
  title: string;
  mlNote: string;
  explanation: string;
  snippetLabel: string;
  code: string;
}

interface ClassChatMessage {
  id: string;
  sender: 'tutor' | 'student';
  textPrimary: string;
  textSecondary?: string;
  speakText?: string;
  speakLang?: string;
  dialogueLineA?: string;
  dialogueLineB?: string;
  codeSnippet?: string;
}

const SCRATCH_CODING_STEPS: ScratchCodingStep[] = [
  {
    step: 1,
    title: 'Step 1: The <title> Tag (Browser Tab Name)',
    mlNote: 'ഒന്നാമത്തെ പടി: വെബ്സൈറ്റിന് <title> പേര് നൽകുക.',
    explanation: 'Every HTML page starts cleanly with <!DOCTYPE html> and a <title> inside <head>. Changing <title> names your browser tab.',
    snippetLabel: 'index.html — <title> only',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Step-1 Website</title>
</head>
<body style="font-family:sans-serif;padding:32px;background:#0f172a;color:#f8fafc;">
  <p style="color:#94a3b8;font-size:14px;">Step 1 complete! This page has a valid &lt;title&gt; and &lt;body&gt;.</p>
</body>
</html>`,
  },
  {
    step: 2,
    title: 'Step 2: Add an <h1> Main Heading',
    mlNote: 'രണ്ടാമത്തെ പടി: വലിയ തലക്കെട്ട് <h1> ചേർക്കുക.',
    explanation: '<h1> is the primary visible headline on your page.',
    snippetLabel: 'index.html — <title> + <h1>',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Step-1 Website</title>
</head>
<body style="font-family:sans-serif;padding:32px;background:#0f172a;color:#f8fafc;">
  <h1 style="color:#818cf8;margin:0;">Hello! Welcome to My Website</h1>
</body>
</html>`,
  },
  {
    step: 3,
    title: 'Step 3: Add a <p> Description Paragraph',
    mlNote: 'മൂന്നാമത്തെ പടി: വിശദീകരണത്തിനായി <p> ചേർക്കുക.',
    explanation: 'Use <p> right below <h1> to explain what your page does in plain words.',
    snippetLabel: 'index.html — <h1> + <p>',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Step-1 Website</title>
</head>
<body style="font-family:sans-serif;padding:32px;background:#0f172a;color:#f8fafc;">
  <h1 style="color:#818cf8;margin-bottom:8px;">Hello! Welcome to My Website</h1>
  <p style="color:#cbd5e1;line-height:1.6;">Learning website building step-by-step toward full apps.</p>
</body>
</html>`,
  },
  {
    step: 4,
    title: 'Step 4: Style with CSS Cards & Colors',
    mlNote: 'നാലാമത്തെ പടി: CSS വഴി കാർഡ് ഡിസൈൻ നൽകുക.',
    explanation: 'CSS controls colors, padding, borders, and rounded layout cards.',
    snippetLabel: 'index.html + CSS <style>',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Styled Card</title>
  <style>
    body { font-family: system-ui, sans-serif; background: #020617; color: #f8fafc; padding: 32px; }
    .card { max-width: 460px; margin: auto; background: #0f172a; border: 1px solid #334155; border-radius: 18px; padding: 24px; }
    h1 { color: #a5b4fc; margin-top: 0; }
    .btn { background: #4f46e5; color: white; border: none; padding: 10px 18px; border-radius: 10px; font-weight: 700; cursor: pointer; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Hello! Welcome to My Website</h1>
    <p>Styled cleanly with a centered CSS card!</p>
    <button class="btn">Say Hello</button>
  </div>
</body>
</html>`,
  },
  {
    step: 5,
    title: 'Step 5: Make the <button> Interactive with JS',
    mlNote: 'അഞ്ചാമത്തെ പടി: JavaScript വഴി ബട്ടൺ ക്ലിക്ക് പ്രവർത്തിപ്പിക്കുക.',
    explanation: 'JavaScript listens for clicks using addEventListener and updates UI live.',
    snippetLabel: 'HTML + CSS + Live JS Click',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Interactive Click App</title>
  <style>
    body { font-family: system-ui, sans-serif; background: #020617; color: #f8fafc; padding: 32px; }
    .card { max-width: 460px; margin: auto; background: #0f172a; border: 1px solid #334155; border-radius: 18px; padding: 24px; }
    .btn { background: #4f46e5; color: white; border: none; padding: 10px 18px; border-radius: 10px; font-weight: 700; cursor: pointer; }
    #reply { margin-top: 14px; color: #34d399; font-weight: 600; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Touch to Interact!</h1>
    <p>Tap the button below to run your first JavaScript command.</p>
    <button class="btn" id="helloBtn">Tap Me (+1)</button>
    <div id="reply">Waiting for your tap...</div>
  </div>
  <script>
    let count = 0;
    document.getElementById('helloBtn').addEventListener('click', function () {
      count++;
      document.getElementById('reply').textContent = 'Awesome! You tapped ' + count + ' time(s)!';
    });
  </script>
</body>
</html>`,
  },
  {
    step: 6,
    title: 'Step 6: Live Chat Input Mini-App (WhatsApp Seed)',
    mlNote: 'ആറാമത്തെ പടി: മെസ്സേജ് അയക്കുന്ന ചെറിയ ചാറ്റ് ആപ്പ്!',
    explanation: 'Read text from an <input> box with .value and append live messages — the foundation of WhatsApp-style chat apps.',
    snippetLabel: 'Mini Real-Time Chat Sandbox',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Mini Chat Sandbox</title>
  <style>
    body { font-family: system-ui, sans-serif; background: #0b141a; color: #e9edef; padding: 24px; }
    .card { max-width: 480px; margin: auto; background: #111b21; border: 1px solid #222e35; border-radius: 18px; padding: 18px; }
    .msgs { min-height: 110px; display: flex; flex-direction: column; gap: 8px; margin-bottom: 12px; }
    .bubble { background: #005c4b; padding: 8px 12px; border-radius: 10px; align-self: flex-end; font-size: 13px; }
    .row { display: flex; gap: 8px; }
    input { flex: 1; padding: 10px; border-radius: 10px; border: 1px solid #2a3942; background: #202c33; color: #fff; }
    button { background: #00a884; color: #fff; border: none; padding: 10px 16px; border-radius: 10px; font-weight: 700; cursor: pointer; }
  </style>
</head>
<body>
  <div class="card">
    <h3 style="margin-top:0;color:#25d366;">Mini Chat Room (Foundation)</h3>
    <div class="msgs" id="msgs">
      <div class="bubble" style="align-self:flex-start;background:#202c33;">Welcome! Type a message below.</div>
    </div>
    <div class="row">
      <input id="msgInput" type="text" placeholder="Type message..." />
      <button id="sendBtn">Send</button>
    </div>
  </div>
  <script>
    document.getElementById('sendBtn').addEventListener('click', function () {
      const inp = document.getElementById('msgInput');
      const txt = inp.value.trim();
      if (!txt) return;
      const div = document.createElement('div');
      div.className = 'bubble';
      div.textContent = txt + ' ✓✓';
      document.getElementById('msgs').appendChild(div);
      inp.value = '';
    });
  </script>
</body>
</html>`,
  },
];

interface InteractiveClassViewProps {
  initialTopic?: string;
  initialOutput?: string;
  language?: Language;
  isModal?: boolean;
  onClose?: () => void;
}

export const InteractiveClassView: React.FC<InteractiveClassViewProps> = ({
  initialTopic = '',
  initialOutput = '',
  language = 'en',
  isModal = false,
  onClose,
}) => {
  const detectInitialView = (): 'chat' | 'curriculum' | 'coding' => {
    const t = initialTopic.toLowerCase();
    if (
      t.includes('coding') ||
      t.includes('html') ||
      t.includes('<title>') ||
      t.includes('whatsapp') ||
      t.includes('youtube')
    ) {
      return 'coding';
    }
    return 'chat';
  };

  const detectInitialTrack = (): CurriculumTrackId => {
    const t = initialTopic.toLowerCase();
    if (t.includes('coding') || t.includes('website') || t.includes('whatsapp') || t.includes('youtube') || t.includes('<title>')) {
      return 'coding_650';
    }
    if (t.includes('spoken') || t.includes('conversation') || t.includes('talk') || t.includes('fluency')) {
      return 'spoken_380';
    }
    return 'reading_250';
  };

  const detectInitialToLang = (): LearnerLangCode => {
    const t = initialTopic.toLowerCase();
    if (t.includes('malayalam') || t.includes('മലയാളം') || t.includes('അ')) return 'ml';
    if (t.includes('hindi') || t.includes('हिन्दी')) return 'hi';
    if (t.includes('tamil') || t.includes('தமிழ்')) return 'ta';
    if (t.includes('kannada') || t.includes('ಕನ್ನಡ')) return 'kn';
    if (t.includes('arabic')) return 'ar';
    if (t.includes('japanese')) return 'ja';
    if (t.includes('spanish')) return 'es';
    if (t.includes('french')) return 'fr';
    return 'en';
  };

  // From-Language (Known) ↔ To-Language (Target) Switcher — defaults to Malayalam -> English
  const [fromLang, setFromLang] = useState<LearnerLangCode>(() => (language === 'hi' ? 'hi' : 'ml'));
  const [toLang, setToLang] = useState<LearnerLangCode>(detectInitialToLang);

  // Avoid same language on both sides on initial pick
  useEffect(() => {
    if (fromLang === toLang) {
      setToLang(fromLang === 'en' ? 'ml' : 'en');
    }
  }, []);

  const [classMode, setClassMode] = useState<'chat' | 'curriculum' | 'coding'>(detectInitialView);
  const [activeTrackId, setActiveTrackId] = useState<CurriculumTrackId>(detectInitialTrack);
  const [selectedModuleIdx, setSelectedModuleIdx] = useState<number>(-1); // -1 = all modules
  const [partSearch, setPartSearch] = useState('');
  const [activePartNumber, setActivePartNumber] = useState<number>(1);
  const [jumpInput, setJumpInput] = useState('');

  // Speech controls
  const [speechRate, setSpeechRate] = useState(0.9);
  const [autoReadOnStep, setAutoReadOnStep] = useState(true);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [isSpeakingNow, setIsSpeakingNow] = useState(false);
  const [customPhrase, setCustomPhrase] = useState('');

  // Chat-style classroom stream
  const [chatMessages, setChatMessages] = useState<ClassChatMessage[]>([]);
  const [chatInput, setChatInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Live Sandbox Coding State
  const [codingStepIdx, setCodingStepIdx] = useState(0);
  const [editableCode, setEditableCode] = useState(SCRATCH_CODING_STEPS[0].code);
  const [sandboxTitle, setSandboxTitle] = useState(SCRATCH_CODING_STEPS[0].title);

  const fromMeta = SUPPORTED_CLASS_LANGUAGES.find((l) => l.code === fromLang) || SUPPORTED_CLASS_LANGUAGES[0];
  const toMeta = SUPPORTED_CLASS_LANGUAGES.find((l) => l.code === toLang) || SUPPORTED_CLASS_LANGUAGES[1];

  // Parse optional AI [LESSON_CARD] cards
  const dynamicCards = useMemo<LanguageLessonCard[]>(() => {
    if (!initialOutput) return [];
    const blocks = initialOutput.split(/\[LESSON_CARD\s*\d*:?/i);
    if (blocks.length <= 1) return [];
    const out: LanguageLessonCard[] = [];
    for (let i = 1; i < blocks.length; i++) {
      const b = blocks[i];
      const title = (b.match(/^(.*?)(?:\n|\])/)?.[1] || `Step ${i}`).trim();
      const targetText = (b.match(/\[PHRASE:\s*([\s\S]*?)\]/i)?.[1] || '').trim();
      const phonetic = (b.match(/\[PRONUNCIATION:\s*([\s\S]*?)\]/i)?.[1] || '').trim();
      const meaning = (b.match(/\[MEANING:\s*([\s\S]*?)\]/i)?.[1] || '').trim();
      const example = (b.match(/\[EXAMPLE:\s*([\s\S]*?)\]/i)?.[1] || '').trim();
      const langCode = (b.match(/\[LANG:\s*([\s\S]*?)\]/i)?.[1] || toMeta.speechCode).trim();
      const lettersRaw = (b.match(/\[LETTERS:\s*([\s\S]*?)\]/i)?.[1] || '').trim();
      const letters: LetterTile[] | undefined = lettersRaw
        ? lettersRaw
            .split(/[,|]+/)
            .map((tok) => tok.trim())
            .filter(Boolean)
            .slice(0, 26)
            .map((tok) => {
              const p = tok.split(':').map((s) => s.trim());
              return { char: p[0], sound: p[1] || p[0], word: p[2] || undefined };
            })
        : undefined;
      if (targetText) {
        out.push({ step: i, stage: `Step ${i}`, title, targetText, phonetic: phonetic || targetText, meaning, example, langCode, letters });
      }
    }
    return out;
  }, [initialOutput, toMeta.speechCode]);

  const activeTrackMeta = useMemo(
    () => CURRICULUM_TRACKS.find((t) => t.id === activeTrackId) || CURRICULUM_TRACKS[0],
    [activeTrackId]
  );

  const trackParts = useMemo(() => getCurriculumParts(activeTrackId), [activeTrackId]);

  const filteredParts = useMemo(() => {
    const q = partSearch.trim().toLowerCase();
    return trackParts.filter((p) => {
      const modMatch = selectedModuleIdx === -1 || p.moduleIndex === selectedModuleIdx;
      const qMatch =
        !q ||
        String(p.partNumber) === q ||
        p.title.toLowerCase().includes(q) ||
        p.targetText.toLowerCase().includes(q) ||
        p.explanationMl.toLowerCase().includes(q) ||
        p.moduleName.toLowerCase().includes(q);
      return modMatch && qMatch;
    });
  }, [trackParts, selectedModuleIdx, partSearch]);

  const activePart: CurriculumPart = useMemo(
    () => trackParts[activePartNumber - 1] || trackParts[0],
    [trackParts, activePartNumber]
  );

  const getLocalizedExplanation = (part: CurriculumPart): string => {
    if (fromLang === 'ml') return part.explanationMl;
    if (fromLang === 'hi') return part.explanationHi;
    return part.explanationEn;
  };

  // Helper to get active speech code matching To-Language
  const activeSpeechCode = toMeta.speechCode || activePart.speechCode || 'en-US';

  const stopSpeech = () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setIsSpeakingNow(false);
    setIsAutoPlaying(false);
  };

  const speakPhrase = (text: string, langCode: string = activeSpeechCode, onDone?: () => void) => {
    if (!('speechSynthesis' in window) || !text.trim()) {
      setIsSpeakingNow(false);
      if (onDone) onDone();
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text.trim());
    utterance.lang = langCode;
    utterance.rate = speechRate;
    const voices = window.speechSynthesis.getVoices();
    const match =
      voices.find((v) => v.lang.toLowerCase() === langCode.toLowerCase()) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(langCode.split('-')[0].toLowerCase()));
    if (match) utterance.voice = match;
    setIsSpeakingNow(true);
    utterance.onend = () => {
      setIsSpeakingNow(false);
      if (onDone) onDone();
    };
    utterance.onerror = () => {
      setIsSpeakingNow(false);
      if (onDone) onDone();
    };
    window.speechSynthesis.speak(utterance);
  };

  const speakLessonAndExplanation = (part: CurriculumPart) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const expl = getLocalizedExplanation(part);
    const segments: { text: string; lang: string }[] = [
      { text: part.targetText, lang: activeSpeechCode },
      { text: expl, lang: fromMeta.speechCode },
      { text: part.exampleSentence, lang: activeSpeechCode },
    ];
    let i = 0;
    const voices = window.speechSynthesis.getVoices();
    const next = () => {
      if (i >= segments.length) {
        setIsSpeakingNow(false);
        return;
      }
      const s = segments[i++];
      if (!s.text.trim()) {
        next();
        return;
      }
      const u = new SpeechSynthesisUtterance(s.text.trim());
      u.lang = s.lang;
      u.rate = speechRate;
      const m =
        voices.find((v) => v.lang.toLowerCase() === s.lang.toLowerCase()) ||
        voices.find((v) => v.lang.toLowerCase().startsWith(s.lang.split('-')[0].toLowerCase()));
      if (m) u.voice = m;
      setIsSpeakingNow(true);
      u.onend = next;
      u.onerror = () => setIsSpeakingNow(false);
      window.speechSynthesis.speak(u);
    };
    next();
  };

  // Build chat lesson message whenever active part or language pair changes
  const buildTutorMessage = (part: CurriculumPart): ClassChatMessage => ({
    id: `tutor-${part.id}-${Date.now()}`,
    sender: 'tutor',
    textPrimary: `${part.title} (${fromMeta.nativeName} → ${toMeta.nativeName})`,
    textSecondary: getLocalizedExplanation(part),
    speakText: part.targetText,
    speakLang: activeSpeechCode,
    dialogueLineA: part.dialogueSpeakerA,
    dialogueLineB: part.dialogueReplyB || part.targetText,
    codeSnippet: part.codeSnippet,
  });

  useEffect(() => {
    const initialMsg: ClassChatMessage = {
      id: 'welcome-tutor',
      sender: 'tutor',
      textPrimary:
        fromLang === 'ml'
          ? `നമസ്കാരം! ${fromMeta.nativeName} വഴി ${toMeta.nativeName} ഒന്നേന്ന് മുതൽ ചാറ്റിലൂടെ വേഗത്തിൽ പഠിക്കാം.`
          : fromLang === 'hi'
          ? `नमस्ते! ${fromMeta.nativeName} से ${toMeta.nativeName} चैट के ज़रिए स्टेप 1 से आसानी से सीखें।`
          : `Welcome! Learn ${toMeta.nativeName} via ${fromMeta.nativeName} step-by-step in instant zero-delay chat.`,
      textSecondary: `Active Track: ${activeTrackMeta.title} (${activeTrackMeta.totalParts} Parts)`,
    };
    setChatMessages([initialMsg, buildTutorMessage(activePart)]);
  }, [activeTrackId, fromLang, toLang]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  useEffect(() => {
    const step = SCRATCH_CODING_STEPS[codingStepIdx] || SCRATCH_CODING_STEPS[0];
    setEditableCode(step.code);
    setSandboxTitle(step.title);
  }, [codingStepIdx]);

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    };
  }, []);

  const selectPart = (partNum: number, appendToChat: boolean = true) => {
    const clamped = Math.max(1, Math.min(trackParts.length, partNum));
    setIsAutoPlaying(false);
    setActivePartNumber(clamped);
    const nextPart = trackParts[clamped - 1];
    if (nextPart) {
      if (appendToChat) {
        setChatMessages((prev) => [...prev.slice(-30), buildTutorMessage(nextPart)]);
      }
      if (autoReadOnStep) {
        speakPhrase(nextPart.targetText, activeSpeechCode);
      }
    }
  };

  // Auto-play parts sequentially with minimal crisp delay
  useEffect(() => {
    if (!isAutoPlaying) return;
    let cancelled = false;
    speakPhrase(activePart.targetText, activeSpeechCode, () => {
      if (cancelled) return;
      setTimeout(() => {
        if (cancelled) return;
        if (activePartNumber < trackParts.length) {
          setActivePartNumber((p) => p + 1);
        } else {
          setIsAutoPlaying(false);
        }
      }, 120);
    });
    return () => {
      cancelled = true;
    };
  }, [isAutoPlaying, activePartNumber, activeTrackId]);

  const handleChatQuickAction = (action: 'speak' | 'explain' | 'next' | 'dialogue') => {
    if (action === 'speak') {
      speakPhrase(activePart.targetText, activeSpeechCode);
      return;
    }
    if (action === 'explain') {
      speakLessonAndExplanation(activePart);
      return;
    }
    if (action === 'dialogue') {
      const studentBubble: ClassChatMessage = {
        id: `stu-${Date.now()}`,
        sender: 'student',
        textPrimary: activePart.dialogueReplyB || activePart.targetText,
        speakText: activePart.dialogueReplyB || activePart.targetText,
        speakLang: activeSpeechCode,
      };
      const tutorReply: ClassChatMessage = {
        id: `tut-${Date.now() + 1}`,
        sender: 'tutor',
        textPrimary:
          fromLang === 'ml'
            ? `മികച്ചത്! "${activePart.dialogueReplyB || activePart.targetText}" വളരെ നന്നായി പ്രാക്ടീസ് ചെയ്തു.`
            : `Great! "${activePart.dialogueReplyB || activePart.targetText}" sounds clear and polite.`,
        speakText: activePart.dialogueReplyB || activePart.targetText,
        speakLang: activeSpeechCode,
      };
      setChatMessages((prev) => [...prev.slice(-30), studentBubble, tutorReply]);
      speakPhrase(activePart.dialogueReplyB || activePart.targetText, activeSpeechCode);
      return;
    }
    if (action === 'next') {
      const nextNum = activePartNumber < trackParts.length ? activePartNumber + 1 : 1;
      const studentAck: ClassChatMessage = {
        id: `ack-${Date.now()}`,
        sender: 'student',
        textPrimary: fromLang === 'ml' ? 'മനസ്സിലായി — അടുത്ത ഭാഗം കാണിക്കൂ →' : 'Got it — Next Part →',
      };
      const nextPart = trackParts[nextNum - 1];
      setActivePartNumber(nextNum);
      setChatMessages((prev) => [...prev.slice(-30), studentAck, buildTutorMessage(nextPart)]);
      if (autoReadOnStep) speakPhrase(nextPart.targetText, activeSpeechCode);
    }
  };

  const handleSendChatPractice = (e: React.FormEvent) => {
    e.preventDefault();
    const txt = chatInput.trim();
    if (!txt) return;
    setChatInput('');

    const studentMsg: ClassChatMessage = {
      id: `stu-${Date.now()}`,
      sender: 'student',
      textPrimary: txt,
      speakText: txt,
      speakLang: activeSpeechCode,
    };

    const qLower = txt.toLowerCase();
    // Instant match if user asked for a specific word, part number, or reply
    const numMatch = txt.match(/\b(\d{1,3})\b/);
    if (numMatch) {
      const targetNum = parseInt(numMatch[1], 10);
      if (targetNum >= 1 && targetNum <= trackParts.length) {
        const jumped = trackParts[targetNum - 1];
        setActivePartNumber(targetNum);
        setChatMessages((prev) => [...prev.slice(-30), studentMsg, buildTutorMessage(jumped)]);
        speakPhrase(jumped.targetText, activeSpeechCode);
        return;
      }
    }

    const foundPart = trackParts.find(
      (p) =>
        p.title.toLowerCase().includes(qLower) ||
        p.targetText.toLowerCase().includes(qLower)
    );

    const tutorReply: ClassChatMessage = foundPart
      ? buildTutorMessage(foundPart)
      : {
          id: `tut-${Date.now() + 1}`,
          sender: 'tutor',
          textPrimary:
            fromLang === 'ml'
              ? `നിങ്ങൾ ടൈപ്പ് ചെയ്തത്: "${txt}" — ഉച്ചാരണം കേൾക്കാൻ സ്പീക്കർ ബട്ടൺ അമർത്തൂ.`
              : `Practicing: "${txt}" — tap Speak to hear clear pronunciation.`,
          textSecondary:
            fromLang === 'ml'
              ? `ഇപ്പോഴത്തെ പാഠം (${activePart.title}): ${activePart.targetText} (${activePart.phonetic})`
              : `Current Part (${activePart.title}): ${activePart.targetText}`,
          speakText: txt,
          speakLang: activeSpeechCode,
        };

    if (foundPart) setActivePartNumber(foundPart.partNumber);
    setChatMessages((prev) => [...prev.slice(-30), studentMsg, tutorReply]);
    speakPhrase(foundPart ? foundPart.targetText : txt, activeSpeechCode);
  };

  const swapLanguages = () => {
    const prevFrom = fromLang;
    const prevTo = toLang;
    setFromLang(prevTo);
    setToLang(prevFrom);
  };

  const loadCodeIntoSandbox = (code: string, label: string) => {
    const wrapped = /<html|<body/i.test(code)
      ? code
      : `<!DOCTYPE html><html><body style="font-family:system-ui,sans-serif;background:#020617;color:#f8fafc;padding:24px;">${code}</body></html>`;
    setEditableCode(wrapped);
    setSandboxTitle(label);
    setClassMode('coding');
  };

  const downloadCodingHtml = () => {
    const blob = new Blob([editableCode], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `voli-coding-lesson.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const body = (
    <div className="flex flex-col h-full bg-slate-950 text-slate-100 overflow-hidden font-sans">
      {/* Top Bar: Known-Language -> Target-Language Switcher + Mode Switch */}
      <div className="p-3 sm:p-4 border-b border-slate-800 bg-slate-900/95 flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="p-2 rounded-xl bg-gradient-to-tr from-emerald-500 to-indigo-600 text-white shadow shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h2 className="text-sm sm:text-base font-bold text-white truncate">
              {fromLang === 'ml'
                ? `${fromMeta.nativeName} വഴി ${toMeta.nativeName} പഠിക്കാം (Live Classes)`
                : `Learn ${toMeta.name} Through ${fromMeta.name} (1,280 Structured Parts)`}
            </h2>
            <p className="text-[11px] text-slate-400 truncate">
              250 Reading Parts · 380 Spoken Conversation Classes · 650 Website → WhatsApp/YouTube Parts
            </p>
          </div>
        </div>

        {/* Known Language -> Target Language Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1 text-xs">
            <span className="text-[10px] text-slate-400 font-semibold">From:</span>
            <select
              value={fromLang}
              onChange={(e) => setFromLang(e.target.value as LearnerLangCode)}
              aria-label="Known Language"
              className="bg-transparent text-emerald-300 font-semibold focus:outline-none cursor-pointer"
            >
              {SUPPORTED_CLASS_LANGUAGES.slice(0, 5).map((l) => (
                <option key={l.code} value={l.code} className="bg-slate-950 text-white">
                  {l.nativeName}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={swapLanguages}
              title="Swap From and To languages"
              className="p-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-indigo-300"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
            </button>

            <span className="text-[10px] text-slate-400 font-semibold">To:</span>
            <select
              value={toLang}
              onChange={(e) => setToLang(e.target.value as LearnerLangCode)}
              aria-label="Target Language"
              className="bg-transparent text-indigo-300 font-semibold focus:outline-none cursor-pointer"
            >
              {SUPPORTED_CLASS_LANGUAGES.map((l) => (
                <option key={l.code} value={l.code} className="bg-slate-950 text-white">
                  {l.nativeName}
                </option>
              ))}
            </select>
          </div>

          {isModal && onClose && (
            <button
              onClick={() => {
                stopSpeech();
                onClose();
              }}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Sub-Navigation: Track Switcher (250 / 380 / 650) + Class View Style (Chat / Curriculum / Live Sandbox) */}
      <div className="px-3 sm:px-4 py-2.5 border-b border-slate-800 bg-slate-900/70 flex flex-wrap items-center justify-between gap-2 shrink-0">
        {/* 3 Massive Curriculum Track Tabs */}
        <div className="flex items-center gap-1.5 text-xs overflow-x-auto max-w-full pb-0.5 scrollbar-none">
          {CURRICULUM_TRACKS.map((tr) => (
            <button
              key={tr.id}
              type="button"
              onClick={() => {
                stopSpeech();
                setActiveTrackId(tr.id);
                setSelectedModuleIdx(-1);
                setActivePartNumber(1);
              }}
              className={`px-2.5 sm:px-3 py-1.5 rounded-xl font-semibold border transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                activeTrackId === tr.id
                  ? 'bg-emerald-600 text-white border-emerald-400 shadow'
                  : 'bg-slate-950 text-slate-300 border-slate-800 hover:text-white'
              }`}
            >
              <span>{tr.title}</span>
              <span className="text-[10px] opacity-80">({tr.totalParts})</span>
            </button>
          ))}
        </div>

        {/* View Mode: Chat Class vs Full Curriculum Browser vs Step-1 Coding Sandbox */}
        <div className="flex flex-wrap items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs max-w-full">
          <button
            type="button"
            onClick={() => setClassMode('chat')}
            className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg font-semibold transition-all whitespace-nowrap ${
              classMode === 'chat' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5 shrink-0" /> Chat-Style Class
          </button>
          <button
            type="button"
            onClick={() => setClassMode('curriculum')}
            className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg font-semibold transition-all whitespace-nowrap ${
              classMode === 'curriculum' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Globe className="w-3.5 h-3.5 shrink-0" /> All {activeTrackMeta.totalParts} Parts
          </button>
          <button
            type="button"
            onClick={() => setClassMode('coding')}
            className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg font-semibold transition-all whitespace-nowrap ${
              classMode === 'coding' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Code className="w-3.5 h-3.5 shrink-0" /> Live Code Sandbox
          </button>
        </div>
      </div>

      {/* Shared Audio & Quick Part Bar for Chat & Curriculum */}
      {classMode !== 'coding' && (
        <div className="px-3 sm:px-4 py-2 border-b border-slate-800/80 bg-slate-950/90 flex flex-wrap items-center justify-between gap-2 text-xs shrink-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-bold text-emerald-400">
              Part {activePart.partNumber} / {trackParts.length}
            </span>
            <span className="text-slate-600">·</span>
            <span className="text-slate-300 truncate max-w-xs sm:max-w-md">{activePart.moduleName}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label className="flex items-center gap-1.5 text-[11px] text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={autoReadOnStep}
                onChange={(e) => setAutoReadOnStep(e.target.checked)}
                className="accent-emerald-500"
              />
              <span>Auto-Voice</span>
            </label>
            <select
              value={speechRate}
              onChange={(e) => setSpeechRate(parseFloat(e.target.value))}
              className="bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-[11px] text-slate-200"
            >
              <option value="0.7">0.7x Slow</option>
              <option value="0.9">0.9x Clear</option>
              <option value="1.05">1.05x Fast</option>
            </select>
            {isSpeakingNow && (
              <button
                type="button"
                onClick={stopSpeech}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-600 text-white text-[11px] font-bold"
              >
                <Square className="w-3 h-3 fill-current" /> Stop
              </button>
            )}
            <button
              type="button"
              onClick={() => (isAutoPlaying ? stopSpeech() : setIsAutoPlaying(true))}
              className={`flex items-center gap-1 px-3 py-1 rounded-lg text-[11px] font-bold ${
                isAutoPlaying ? 'bg-amber-600 text-white' : 'bg-emerald-600 hover:bg-emerald-500 text-white'
              }`}
            >
              {isAutoPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 fill-current" />}
              <span>{isAutoPlaying ? 'Pause' : 'Auto-Play'}</span>
            </button>
          </div>
        </div>
      )}

      {/* VIEW 1: INTERACTIVE CHAT-STYLE LESSON FLOW (Zero Artificial Delay) */}
      {classMode === 'chat' && (
        <div className="flex-1 overflow-hidden flex flex-col lg:grid lg:grid-cols-12 max-w-6xl w-full mx-auto">
          {/* Left Compact Navigator (Modules + Quick Jump) */}
          <aside className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-slate-800 bg-slate-900/50 p-3 flex flex-col gap-2.5 max-h-52 lg:max-h-full overflow-hidden">
            <div className="flex items-center gap-1.5">
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2" />
                <input
                  type="text"
                  value={partSearch}
                  onChange={(e) => setPartSearch(e.target.value)}
                  placeholder={`Search ${trackParts.length} parts...`}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>
              <input
                type="number"
                min={1}
                max={trackParts.length}
                value={jumpInput}
                onChange={(e) => setJumpInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && jumpInput) {
                    selectPart(parseInt(jumpInput, 10) || 1);
                    setJumpInput('');
                  }
                }}
                placeholder={`#${activePartNumber}`}
                title="Type Part # and press Enter"
                className="w-16 bg-slate-950 border border-slate-800 rounded-xl px-2 py-1.5 text-xs text-center font-mono text-white"
              />
            </div>

            <select
              value={selectedModuleIdx}
              onChange={(e) => setSelectedModuleIdx(parseInt(e.target.value, 10))}
              className="bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5 text-xs text-slate-200"
            >
              <option value={-1}>All Modules ({trackParts.length} Parts)</option>
              {activeTrackMeta.modules.map((m, idx) => (
                <option key={m} value={idx}>
                  {m}
                </option>
              ))}
            </select>

            <div className="flex-1 overflow-y-auto space-y-1 pr-1">
              {filteredParts.slice(0, 120).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => selectPart(p.partNumber)}
                  className={`w-full text-left px-2.5 py-2 rounded-xl text-xs transition-all border ${
                    activePartNumber === p.partNumber
                      ? 'bg-emerald-600/20 border-emerald-500 text-white font-semibold'
                      : 'bg-slate-950/70 border-slate-800/80 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="truncate">
                    <span className="font-mono text-emerald-400 mr-1.5">#{p.partNumber}</span>
                    <span>{p.title}</span>
                  </div>
                </button>
              ))}
              {filteredParts.length > 120 && (
                <p className="text-[11px] text-slate-500 text-center py-2">
                  Showing first 120 matches — use Search or Jump # above, or open "All {trackParts.length} Parts" tab.
                </p>
              )}
            </div>
          </aside>

          {/* Right Guided Chat Lesson Stream */}
          <div className="lg:col-span-8 flex flex-col overflow-hidden bg-slate-950">
            {/* Optional Touch-to-Hear Letter/Blend Tiles for current Part */}
            {activePart.letters && activePart.letters.length > 0 && (
              <div className="px-4 py-2.5 bg-slate-900/80 border-b border-slate-800 flex items-center gap-2 overflow-x-auto shrink-0">
                <span className="text-[11px] font-bold text-emerald-300 whitespace-nowrap">Tap Letters:</span>
                {activePart.letters.map((tile, idx) => (
                  <button
                    key={`${tile.char}-${idx}`}
                    type="button"
                    onClick={() => speakPhrase(tile.word ? `${tile.char}. ${tile.word}` : tile.char, activeSpeechCode)}
                    className="px-3 py-1.5 rounded-xl bg-slate-950 hover:bg-emerald-950 border border-slate-800 hover:border-emerald-400 text-xs font-bold text-white flex items-center gap-1.5 shrink-0"
                  >
                    <span className="text-base text-emerald-300">{tile.char}</span>
                    <span className="text-[10px] font-mono text-slate-400">({tile.sound})</span>
                  </button>
                ))}
              </div>
            )}

            {/* Chat Bubbles Feed */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {dynamicCards.length > 0 && (
                <div className="p-3 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-xs text-emerald-200 flex items-center justify-between gap-2">
                  <span>✨ Custom AI Class loaded ({dynamicCards.length} steps) — tap any step below or chat live!</span>
                  <button
                    type="button"
                    onClick={() => speakPhrase(dynamicCards[0].targetText, dynamicCards[0].langCode)}
                    className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-semibold shrink-0"
                  >
                    🔊 Hear Step 1
                  </button>
                </div>
              )}

              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'student' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[90%] sm:max-w-[82%] rounded-2xl p-3.5 space-y-2 border ${
                      msg.sender === 'student'
                        ? 'bg-indigo-600 border-indigo-500 text-white'
                        : 'bg-slate-900 border-slate-800 text-slate-100'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="text-xs sm:text-sm font-bold leading-snug">{msg.textPrimary}</div>
                      {msg.speakText && (
                        <button
                          type="button"
                          onClick={() => speakPhrase(msg.speakText!, msg.speakLang || activeSpeechCode)}
                          className="shrink-0 flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold"
                        >
                          <Volume2 className="w-3.5 h-3.5" /> Speak
                        </button>
                      )}
                    </div>

                    {msg.textSecondary && (
                      <p className="text-xs text-emerald-200 leading-relaxed">{msg.textSecondary}</p>
                    )}

                    {msg.dialogueLineA && (
                      <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-2.5 space-y-1.5 text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-slate-300">
                            <strong className="text-indigo-300">Person A:</strong> {msg.dialogueLineA}
                          </span>
                          <button
                            type="button"
                            onClick={() => speakPhrase(msg.dialogueLineA!, activeSpeechCode)}
                            className="text-indigo-300 hover:text-white text-[11px] underline shrink-0"
                          >
                            🔊 Hear
                          </button>
                        </div>
                        {msg.dialogueLineB && (
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-emerald-200">
                              <strong className="text-emerald-400">Your Reply:</strong> {msg.dialogueLineB}
                            </span>
                            <button
                              type="button"
                              onClick={() => speakPhrase(msg.dialogueLineB!, activeSpeechCode)}
                              className="text-emerald-300 hover:text-white text-[11px] underline shrink-0"
                            >
                              🔊 Hear
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    {msg.codeSnippet && (
                      <div className="bg-slate-950 border border-slate-800 rounded-xl p-2.5 space-y-2">
                        <pre className="text-[11px] font-mono text-emerald-300 overflow-x-auto whitespace-pre-wrap">
                          {msg.codeSnippet}
                        </pre>
                        <button
                          type="button"
                          onClick={() => loadCodeIntoSandbox(msg.codeSnippet!, msg.textPrimary)}
                          className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-semibold"
                        >
                          Run in Live Sandbox →
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            {/* Instant Zero-Delay Quick Reply Buttons + Practice Input */}
            <div className="p-3 border-t border-slate-800 bg-slate-900/90 space-y-2 shrink-0">
              <div className="flex flex-wrap gap-1.5 text-xs">
                <button
                  type="button"
                  onClick={() => handleChatQuickAction('speak')}
                  className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold flex items-center gap-1"
                >
                  <Volume2 className="w-3.5 h-3.5" /> {fromLang === 'ml' ? 'കേൾക്കൂ (Hear)' : 'Read Aloud'}
                </button>
                <button
                  type="button"
                  onClick={() => handleChatQuickAction('explain')}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold flex items-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> {fromLang === 'ml' ? 'വിശദമായി കേൾക്കൂ' : 'Full Lesson Audio'}
                </button>
                <button
                  type="button"
                  onClick={() => handleChatQuickAction('dialogue')}
                  className="px-3 py-1.5 rounded-xl bg-indigo-600/30 hover:bg-indigo-600/50 border border-indigo-500/40 text-indigo-200 font-semibold"
                >
                  💬 {fromLang === 'ml' ? 'പറഞ്ഞു നോക്കൂ (Practice)' : 'Practice Reply'}
                </button>
                <button
                  type="button"
                  onClick={() => handleChatQuickAction('next')}
                  className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold ml-auto"
                >
                  {fromLang === 'ml'
                    ? `അടുത്ത ഭാഗം (#${activePartNumber < trackParts.length ? activePartNumber + 1 : 1}) →`
                    : `Next Part (#${activePartNumber < trackParts.length ? activePartNumber + 1 : 1}) →`}
                </button>
              </div>

              <form onSubmit={handleSendChatPractice} className="flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder={
                    fromLang === 'ml'
                      ? 'ഏതെങ്കിലും ഇംഗ്ലീഷ് വാക്കോ വാക്യമോ, അല്ലെങ്കിൽ ഭാഗം നമ്പറോ (ഉദാ: 25) ടൈപ്പ് ചെയ്യൂ...'
                      : 'Type any word, sentence to hear, or part number (e.g. 25)...'
                  }
                  className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
                <button
                  type="submit"
                  disabled={!chatInput.trim()}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white text-xs font-bold flex items-center gap-1"
                >
                  <Send className="w-3.5 h-3.5" /> Send
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: FULL CURRICULUM BROWSER (250 / 380 / 650 PARTS + ACTIVE TOUCH CARD) */}
      {classMode === 'curriculum' && (
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 max-w-6xl mx-auto w-full">
          {/* Active Lesson Touch Card */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-emerald-500/30 rounded-3xl p-5 space-y-4 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-[11px] font-bold text-emerald-400">
                  {activePart.moduleName} · Part {activePart.partNumber} of {trackParts.length}
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-white">{activePart.title}</h3>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => speakLessonAndExplanation(activePart)}
                  className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1"
                >
                  <Volume2 className="w-3.5 h-3.5" /> Read Full Part
                </button>
                <button
                  type="button"
                  disabled={activePartNumber <= 1}
                  onClick={() => selectPart(activePartNumber - 1, false)}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  disabled={activePartNumber >= trackParts.length}
                  onClick={() => selectPart(activePartNumber + 1, false)}
                  className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {activePart.letters && activePart.letters.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {activePart.letters.map((tile, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => speakPhrase(tile.word ? `${tile.char}. ${tile.word}` : tile.char, activeSpeechCode)}
                    className="px-4 py-2.5 rounded-2xl bg-slate-950 hover:bg-emerald-950 border border-slate-800 hover:border-emerald-400 text-center"
                  >
                    <div className="text-xl font-extrabold text-white">{tile.char}</div>
                    <div className="text-[11px] font-mono text-emerald-300">{tile.sound}</div>
                    {tile.word && <div className="text-[10px] text-slate-400">{tile.word}</div>}
                  </button>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={() => speakPhrase(activePart.targetText, activeSpeechCode)}
              className="w-full text-left p-4 rounded-2xl bg-slate-950 hover:bg-emerald-950/30 border border-slate-800 hover:border-emerald-500/50 transition-all space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-lg sm:text-xl font-extrabold text-white">{activePart.targetText}</span>
                <span className="px-3 py-1 rounded-xl bg-emerald-600 text-white text-xs font-bold flex items-center gap-1 shrink-0">
                  <Volume2 className="w-3.5 h-3.5" /> Tap to Hear
                </span>
              </div>
              <div className="text-xs font-mono text-emerald-300">Pronunciation: {activePart.phonetic}</div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{getLocalizedExplanation(activePart)}</p>
            </button>

            {activePart.codeSnippet && (
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3 space-y-2">
                <pre className="text-xs font-mono text-emerald-300 overflow-x-auto whitespace-pre-wrap">
                  {activePart.codeSnippet}
                </pre>
                <button
                  type="button"
                  onClick={() => loadCodeIntoSandbox(activePart.codeSnippet!, activePart.title)}
                  className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold"
                >
                  Open in Live Code Sandbox →
                </button>
              </div>
            )}
          </div>

          {/* Search & Module Filter */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
              <input
                type="text"
                value={partSearch}
                onChange={(e) => setPartSearch(e.target.value)}
                placeholder={`Filter ${trackParts.length} parts by keyword or part #...`}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
            <select
              value={selectedModuleIdx}
              onChange={(e) => setSelectedModuleIdx(parseInt(e.target.value, 10))}
              className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200"
            >
              <option value={-1}>All Modules ({trackParts.length} Parts)</option>
              {activeTrackMeta.modules.map((m, idx) => (
                <option key={m} value={idx}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          {/* Complete Grid of Structured Parts */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {filteredParts.map((part) => (
              <button
                key={part.id}
                type="button"
                onClick={() => {
                  selectPart(part.partNumber, true);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`p-3 rounded-2xl border text-left transition-all space-y-1 ${
                  activePartNumber === part.partNumber
                    ? 'bg-emerald-950/60 border-emerald-400 shadow'
                    : 'bg-slate-900/80 border-slate-800 hover:border-indigo-500/50'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono text-emerald-400">
                  <span>Part {part.partNumber}</span>
                  <span className="text-slate-500 truncate max-w-[140px]">{part.moduleName.split('(')[0]}</span>
                </div>
                <div className="text-xs font-bold text-white truncate">{part.title}</div>
                <div className="text-[11px] text-slate-400 line-clamp-2">{getLocalizedExplanation(part)}</div>
              </button>
            ))}
          </div>

          {/* Speak Anything Custom Practice Box */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2">
            <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
              <Mic className="w-3.5 h-3.5 text-emerald-400" />
              Type any letter, word, or sentence to hear in {toMeta.nativeName}:
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={customPhrase}
                onChange={(e) => setCustomPhrase(e.target.value)}
                placeholder="Type any word or sentence..."
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white"
              />
              <button
                type="button"
                onClick={() => speakPhrase(customPhrase, activeSpeechCode)}
                disabled={!customPhrase.trim()}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white text-xs font-bold flex items-center gap-1.5"
              >
                <Volume2 className="w-3.5 h-3.5" /> Read Aloud
              </button>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: STEP-1 CODING TO LARGE PLATFORM LIVE SANDBOX */}
      {classMode === 'coding' && (
        <div className="flex-1 overflow-hidden flex flex-col p-4 gap-3 max-w-6xl mx-auto w-full">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 shrink-0">
            {SCRATCH_CODING_STEPS.map((s, idx) => (
              <button
                key={s.step}
                type="button"
                onClick={() => setCodingStepIdx(idx)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap border transition-all flex items-center gap-1.5 ${
                  codingStepIdx === idx
                    ? 'bg-indigo-600 text-white border-indigo-400 shadow'
                    : idx < codingStepIdx
                    ? 'bg-emerald-600/15 text-emerald-300 border-emerald-500/30'
                    : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                }`}
              >
                {idx < codingStepIdx && <CheckCircle2 className="w-3.5 h-3.5" />}
                <span>Step {s.step}</span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setActiveTrackId('coding_650');
                setClassMode('curriculum');
              }}
              className="px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap bg-emerald-600/20 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-600/30 ml-auto"
            >
              Browse All 650 Coding Parts →
            </button>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
            <div className="space-y-0.5 max-w-2xl">
              <div className="flex items-center gap-2 flex-wrap">
                <Layers className="w-4 h-4 text-indigo-400" />
                <h3 className="text-sm font-bold text-white">{sandboxTitle}</h3>
              </div>
              <p className="text-xs text-emerald-300">{SCRATCH_CODING_STEPS[codingStepIdx]?.mlNote}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => speakPhrase(sandboxTitle, 'en-US')}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium"
              >
                <Volume2 className="w-3.5 h-3.5 text-indigo-400" /> Read Aloud
              </button>
              <button
                type="button"
                onClick={() => setEditableCode(SCRATCH_CODING_STEPS[codingStepIdx].code)}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
              <button
                type="button"
                onClick={downloadCodingHtml}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold"
              >
                <Download className="w-3.5 h-3.5" /> Save HTML
              </button>
              {codingStepIdx < SCRATCH_CODING_STEPS.length - 1 && (
                <button
                  type="button"
                  onClick={() => setCodingStepIdx((i) => i + 1)}
                  className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow"
                >
                  Next Step →
                </button>
              )}
            </div>
          </div>

          <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-4 min-h-0">
            <div className="flex flex-col bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden min-h-[240px]">
              <div className="px-3.5 py-2 bg-slate-950 border-b border-slate-800 flex items-center justify-between text-xs">
                <span className="font-mono font-bold text-indigo-300">Live Code Editor</span>
                <span className="text-[11px] text-slate-400">Edits update preview instantly</span>
              </div>
              <textarea
                value={editableCode}
                onChange={(e) => setEditableCode(e.target.value)}
                spellCheck={false}
                className="flex-1 w-full bg-slate-950 p-4 text-xs font-mono text-emerald-300 focus:outline-none resize-none leading-relaxed"
              />
            </div>

            <div className="flex flex-col bg-white border border-slate-800 rounded-2xl overflow-hidden min-h-[240px]">
              <div className="px-3.5 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs text-white">
                <span className="font-bold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> Instant Touch Preview
                </span>
                <span className="text-[11px] text-slate-400">Interact live</span>
              </div>
              <iframe
                srcDoc={editableCode}
                title="Voli Live Sandbox Preview"
                className="flex-1 w-full border-0 bg-white"
                sandbox="allow-scripts allow-modals allow-forms"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );

  if (isModal) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-0 sm:p-4">
        <div className="bg-slate-950 border-0 sm:border sm:border-slate-800 rounded-none sm:rounded-3xl w-full max-w-6xl h-[100dvh] sm:h-[94dvh] overflow-hidden shadow-2xl">
          {body}
        </div>
      </div>
    );
  }

  return body;
};

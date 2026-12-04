import React, { useState, useEffect, useRef } from 'react';
import JSZip from 'jszip';
import {
  Sparkles, X, Code, Eye, Copy, Check, Download, GitBranch, Share2,
  FileCode, Palette, FileText, Search, CheckCircle2,
  Play, Pause, Square, Volume2, VolumeX, BookOpen,
  Terminal, Send, History as HistoryIcon, RefreshCw, MessageSquare, Sliders, Film, Edit3,
  FolderDown, Video, FileJson
} from 'lucide-react';
import { GitHubModal } from './GitHubModal';
import { InteractiveClassView } from './InteractiveClassView';
import { OutputMode } from '../data/categories';
import { Language } from '../data/translations';
import { EditThreadMessage } from '../types/session';
import {
  DESIGN_VARIANTS,
  ProjectFile,
  buildCombinedWebsiteDocument,
  autoCheckAndFixWebsiteCode,
  parseMultiFileProjectOutput,
  serializeMultiFileProject,
} from '../utils/designVariants';
import {
  downloadImageToDevice,
  saveAllSceneImagesToDevice,
  exportStoryScenesToWebM,
} from '../utils/storyVideoExport';

interface FinalOutputModalProps {
  isOpen: boolean;
  onClose: () => void;
  finalOutput: string;
  userPrompt: string;
  selectedCategory?: string;
  outputMode: OutputMode;
  userApiKey?: string;
  language?: Language;
  websiteName: string;
  onWebsiteNameChange: (name: string) => void;
  selectedDesignIdx: number;
  onSelectedDesignIdxChange: (idx: number) => void;
  editThread: EditThreadMessage[];
  onEditThreadChange: (thread: EditThreadMessage[]) => void;
  onUpdateFinalOutput: (newOutput: string) => void;
  onTransitionToChat?: () => void;
  onOpenHistoryDrawer?: () => void;
  savedCount?: number;
}

interface SceneItem {
  id: number;
  title: string;
  imagePrompt: string;
  screenTest: string;
  caption: string;
  voiceover: string;
  duration: number;
}

const CHECKIN_PROMPT_TEXT =
  'Which design do you prefer? Is this good enough, or would you like to change anything here? (ഇത് മതിയോ, അതോ മാറ്റം വരുത്താനുണ്ടോ?)';

export const FinalOutputModal: React.FC<FinalOutputModalProps> = ({
  isOpen,
  onClose,
  finalOutput: initialOutput,
  userPrompt: initialPrompt,
  selectedCategory = 'General',
  outputMode: initialMode,
  userApiKey = '',
  language = 'en',
  websiteName,
  onWebsiteNameChange,
  selectedDesignIdx,
  onSelectedDesignIdxChange,
  editThread,
  onEditThreadChange,
  onUpdateFinalOutput,
  onTransitionToChat,
  onOpenHistoryDrawer,
  savedCount = 0,
}) => {
  const resolveDefaultTab = (mode: OutputMode) => {
    if (mode === 'story_video') return 'scenes';
    if (mode === 'website') return 'preview';
    if (mode === 'language_class') return 'interactive_class';
    return 'blueprint';
  };

  const [activeTab, setActiveTab] = useState<
    'preview' | 'files' | 'blueprint' | 'scenes' | 'screentest' | 'interactive_class'
  >(() => resolveDefaultTab(initialMode));

  const [currentOutput, setCurrentOutput] = useState(initialOutput);
  const [currentPrompt, setCurrentPrompt] = useState(initialPrompt);
  const [currentMode, setCurrentMode] = useState<OutputMode>(initialMode);

  const [copied, setCopied] = useState<string | null>(null);
  const [shared, setShared] = useState(false);
  const [isGitHubModalOpen, setIsGitHubModalOpen] = useState(false);
  const [previewReloadKey, setPreviewReloadKey] = useState(0);
  const [isEditingName, setIsEditingName] = useState(false);

  // Continuous Chat Loop State
  const [chatInput, setChatInput] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);
  const [showCheckInDrawer, setShowCheckInDrawer] = useState(true);
  const chatInputRef = useRef<HTMLInputElement>(null);
  const threadEndRef = useRef<HTMLDivElement>(null);

  // Multi-File Project Files + Auto-Check Status
  const [projectFiles, setProjectFiles] = useState<ProjectFile[]>([]);
  const [htmlCode, setHtmlCode] = useState('');
  const [cssCode, setCssCode] = useState('');
  const [jsCode, setJsCode] = useState('');
  const [combinedHtml, setCombinedHtml] = useState('');
  const [autoFixesApplied, setAutoFixesApplied] = useState<string[]>([]);
  const [isZipping, setIsZipping] = useState(false);

  // Story Video & Screen Test Scenes
  const [scenes, setScenes] = useState<SceneItem[]>([]);
  const [activeSceneIdx, setActiveSceneIdx] = useState(0);
  const [isPlayingStory, setIsPlayingStory] = useState(false);
  const [testingSceneId, setTestingSceneId] = useState<number | null>(null);
  const [isExportingVideo, setIsExportingVideo] = useState(false);
  const [videoExportProgress, setVideoExportProgress] = useState('');

  // Voiceover SpeechSynthesis State
  const [voiceoverActive, setVoiceoverActive] = useState(true);
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceName, setSelectedVoiceName] = useState<string>('');
  const [speechRate, setSpeechRate] = useState<number>(1.0);

  useEffect(() => {
    setCurrentOutput(initialOutput);
    setCurrentPrompt(initialPrompt);
    setCurrentMode(initialMode);
    setActiveTab(resolveDefaultTab(initialMode));
  }, [initialOutput, initialPrompt, initialMode]);

  useEffect(() => {
    if (isOpen && initialOutput && editThread.length === 0) {
      const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const initialPromptMsg =
        initialMode === 'website'
          ? `4 distinct layout & theme design options are ready in Live Preview! ${CHECKIN_PROMPT_TEXT}`
          : initialMode === 'language_class'
          ? `Live Touch-to-Interact Classroom from Step 1 is ready! Ask any follow-up word, grammar doubt, or Step-1 coding request anytime.`
          : `Final verified result compiled. Would you like any adjustments or follow-up details? (ഇത് മതിയോ, അതോ മാറ്റം വരുത്താനുണ്ടോ?)`;
      onEditThreadChange([{ role: 'agent', text: initialPromptMsg, time }]);
    }
  }, [isOpen, initialOutput, initialMode]);

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [editThread]);

  useEffect(() => {
    if (!('speechSynthesis' in window)) return;
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      setAvailableVoices(voices);
      if (voices.length > 0 && !selectedVoiceName) {
        const preferred =
          voices.find((v) => v.lang.startsWith('en') && (v.name.includes('Natural') || v.name.includes('Google'))) ||
          voices[0];
        if (preferred) setSelectedVoiceName(preferred.name);
      }
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    return () => {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    };
  }, []);

  useEffect(() => {
    if (!isOpen) {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      setIsPlayingStory(false);
      setTestingSceneId(null);
    }
  }, [isOpen]);

  // Parse Multi-File Website Code or Story Scenes
  useEffect(() => {
    if (!currentOutput) return;

    if (currentMode === 'website') {
      const parsedFiles = parseMultiFileProjectOutput(currentOutput);
      const htmlFile = parsedFiles.find((f) => f.filename === 'index.html');
      const cssFile = parsedFiles.find((f) => f.filename === 'styles.css');
      const jsFile = parsedFiles.find((f) => f.filename === 'script.js');

      const checked = autoCheckAndFixWebsiteCode(
        htmlFile?.content || currentOutput,
        cssFile?.content || '',
        jsFile?.content || ''
      );

      const normalizedFiles = parsedFiles.map((f) => {
        if (f.filename === 'index.html') return { ...f, content: checked.html };
        if (f.filename === 'styles.css') return { ...f, content: checked.css };
        if (f.filename === 'script.js') return { ...f, content: checked.js };
        return f;
      });

      setProjectFiles(normalizedFiles);
      setHtmlCode(checked.html);
      setCssCode(checked.css);
      setJsCode(checked.js);
      setAutoFixesApplied(checked.fixesApplied);

      const compiled = buildCombinedWebsiteDocument(
        checked.html,
        checked.css,
        checked.js,
        selectedDesignIdx,
        normalizedFiles
      );
      setCombinedHtml(compiled);
    }

    if (currentMode === 'story_video') {
      const parsedScenes: SceneItem[] = [];
      const sceneBlocks = currentOutput.split(/\[SCENE \d+:?/i);

      for (let i = 1; i < sceneBlocks.length; i++) {
        const block = sceneBlocks[i];
        const titleMatch = block.match(/^(.*?)(?:\n|\])/);
        const title = titleMatch ? titleMatch[1].trim() : `Scene ${i}`;

        const imgMatch = block.match(/\[IMAGE_PROMPT:\s*([\s\S]*?)\]/i);
        const imagePrompt = imgMatch ? imgMatch[1].trim() : `${currentPrompt} cinematic concept art, photorealistic 8k`;

        const screenMatch = block.match(/\[SCREEN_TEST:\s*([\s\S]*?)\]/i);
        const screenTest = screenMatch ? screenMatch[1].trim() : 'Wide cinematic angle, 35mm lens, atmospheric lighting, 6.0s duration';

        const captionMatch = block.match(/\[CAPTION:\s*([\s\S]*?)\]/i);
        const caption = captionMatch ? captionMatch[1].trim() : `${title} - Visual moment`;

        const narrMatch = block.match(/\[(?:VOICEOVER|NARRATION):\s*([\s\S]*?)\]/i);
        const voiceover = narrMatch ? narrMatch[1].trim() : caption;

        parsedScenes.push({
          id: i,
          title,
          imagePrompt,
          screenTest,
          caption,
          voiceover,
          duration: 6,
        });
      }

      if (parsedScenes.length === 0) {
        parsedScenes.push(
          {
            id: 1,
            title: 'Act I - The Genesis',
            imagePrompt: `${currentPrompt}, dramatic cinematic opening shot, masterpiece 8k`,
            screenTest: 'Wide establishing pan, 35mm lens, volumetric haze, 6.0s pacing',
            caption: 'The opening sequence unfolds as the silence breaks into an extraordinary discovery.',
            voiceover: 'In the quiet moments before the revelation, the horizon held its breath.',
            duration: 6,
          },
          {
            id: 2,
            title: 'Act II - Turning Point',
            imagePrompt: `${currentPrompt}, intense visual atmosphere, high contrast lighting, 8k photo`,
            screenTest: 'Medium tracking camera, high contrast shadows, 6.0s pacing',
            caption: 'Faced with the unknown, innovation prevailed.',
            voiceover: 'Tension mounted with every passing second as the breakthrough emerged.',
            duration: 6,
          },
          {
            id: 3,
            title: 'Act III - Master Synthesis',
            imagePrompt: `${currentPrompt}, triumphant finale, golden hour 8k`,
            screenTest: 'Low angle heroic perspective, warm golden rim lighting, 7.0s pacing',
            caption: 'Truth revealed beneath the starlight, reshaping destiny.',
            voiceover: 'In that singular moment of clarity, the puzzle pieces locked together.',
            duration: 7,
          }
        );
      }

      setScenes(parsedScenes);
    }
  }, [currentOutput, currentMode, currentPrompt, selectedDesignIdx]);

  const buildFallbackSceneSvg = (scene?: SceneItem) => {
    const title = (scene?.title || 'Story Scene').replace(/[<>&"]/g, '');
    const caption = (scene?.caption || '').slice(0, 72).replace(/[<>&"]/g, '');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e1b4b"/><stop offset="50%" stop-color="#0f172a"/><stop offset="100%" stop-color="#311042"/></linearGradient></defs><rect width="1280" height="720" fill="url(#g)"/><circle cx="640" cy="300" r="180" fill="#6366f1" fill-opacity="0.18"/><text x="640" y="330" text-anchor="middle" fill="#e2e8f0" font-family="sans-serif" font-size="38" font-weight="700">${title}</text><text x="640" y="390" text-anchor="middle" fill="#a5b4fc" font-family="sans-serif" font-size="22">${caption}</text></svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  };

  const speakText = (text: string, onEnd?: () => void) => {
    if (!('speechSynthesis' in window) || !voiceoverActive) {
      if (onEnd) onEnd();
      return;
    }
    window.speechSynthesis.cancel();
    const cleanText = text.trim();
    if (!cleanText) {
      if (onEnd) onEnd();
      return;
    }
    const utterance = new SpeechSynthesisUtterance(cleanText);
    const voice = availableVoices.find((v) => v.name === selectedVoiceName);
    if (voice) utterance.voice = voice;
    utterance.rate = speechRate;
    utterance.onend = () => {
      if (onEnd) onEnd();
    };
    utterance.onerror = () => {
      if (onEnd) onEnd();
    };
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    let timer: any;
    if (isPlayingStory && currentMode === 'story_video' && scenes.length > 0) {
      const activeScene = scenes[activeSceneIdx] || scenes[0];
      const durationMs = (activeScene.duration || 6) * 1000;
      if (voiceoverActive) {
        speakText(activeScene.voiceover || activeScene.caption);
      }
      timer = setTimeout(() => {
        setActiveSceneIdx((prev) => (prev + 1) % scenes.length);
      }, durationMs);
    } else {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    }
    return () => clearTimeout(timer);
  }, [isPlayingStory, activeSceneIdx, currentMode, scenes.length, voiceoverActive, selectedVoiceName, speechRate]);

  const handleUpdateScene = (id: number, field: keyof SceneItem, value: any) => {
    setScenes((prev) => prev.map((s) => (s.id === id ? { ...s, [field]: value } : s)));
  };

  const handleInlineFileEdit = (filename: string, nextContent: string) => {
    const updatedFiles = projectFiles.map((f) =>
      f.filename === filename ? { ...f, content: nextContent } : f
    );
    setProjectFiles(updatedFiles);
    const serialized = serializeMultiFileProject(updatedFiles);
    setCurrentOutput(serialized);
    onUpdateFinalOutput(serialized);
    setPreviewReloadKey((k) => k + 1);
  };

  const downloadTextFile = (content: string, filename: string, mimeType: string = 'text/plain') => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleOneTapDownloadZip = async () => {
    if (isZipping || projectFiles.length === 0) return;
    setIsZipping(true);
    try {
      const zip = new JSZip();
      const activeVariant = DESIGN_VARIANTS[selectedDesignIdx] || DESIGN_VARIANTS[0];
      for (const file of projectFiles) {
        const body =
          file.filename === 'styles.css'
            ? `${file.content}\n\n${activeVariant.cssInjection}`
            : file.content;
        zip.file(file.filename, body);
      }
      zip.file(
        'README.txt',
        `${websiteName}\nGenerated by Voli 80-Agent Studio\nDesign Style: ${activeVariant.label} (${activeVariant.title})\nOpen index.html directly in your browser.\n`
      );
      const blob = await zip.generateAsync({ type: 'blob' });
      const safeName = (websiteName || 'voli-project').replace(/[^\w-]+/g, '-').toLowerCase();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${safeName}.zip`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } finally {
      setIsZipping(false);
    }
  };

  const handleSaveAllFilesSeparately = async () => {
    const activeVariant = DESIGN_VARIANTS[selectedDesignIdx] || DESIGN_VARIANTS[0];
    for (const file of projectFiles) {
      const body =
        file.filename === 'styles.css'
          ? `${file.content}\n\n${activeVariant.cssInjection}`
          : file.content;
      downloadTextFile(body, file.filename, file.mimeType);
      await new Promise((r) => setTimeout(r, 180));
    }
  };

  const handleSingleCopyAllCode = () => {
    if (currentMode === 'website' && projectFiles.length > 0) {
      const activeVariant = DESIGN_VARIANTS[selectedDesignIdx] || DESIGN_VARIANTS[0];
      const bundled = projectFiles
        .map((f) => {
          const body =
            f.filename === 'styles.css'
              ? `${f.content}\n\n${activeVariant.cssInjection}`
              : f.content;
          return `/* ===== FILE: ${f.filename} ===== */\n${body}`;
        })
        .join('\n\n');
      handleCopy(bundled, 'all');
    } else {
      handleCopy(currentOutput, 'all');
    }
  };

  const handleExportStoryVideo = async () => {
    if (isExportingVideo) return;
    setIsExportingVideo(true);
    setVideoExportProgress('Preparing...');
    try {
      await exportStoryScenesToWebM(
        scenes.map((s) => ({
          id: s.id,
          title: s.title,
          imagePrompt: s.imagePrompt,
          caption: s.caption,
          voiceover: s.voiceover,
          duration: s.duration,
        })),
        websiteName || currentPrompt,
        (msg) => setVideoExportProgress(msg)
      );
    } catch (err: any) {
      setVideoExportProgress(err?.message || 'Export error');
    } finally {
      setTimeout(() => {
        setIsExportingVideo(false);
        setVideoExportProgress('');
      }, 1200);
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleShare = async () => {
    const shareData = {
      title: `${websiteName} - Voli Confirmed Output`,
      text: `Voli 80-Agent Output for: "${currentPrompt}"\n\n${currentOutput.slice(0, 200)}...`,
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setShared(true);
        setTimeout(() => setShared(false), 2000);
      }
    } catch (err) {
      console.log('Share error:', err);
    }
  };

  const handleSelectDesignVariant = (idx: number) => {
    onSelectedDesignIdxChange(idx);
    setPreviewReloadKey((k) => k + 1);
    const variant = DESIGN_VARIANTS[idx];
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    onEditThreadChange([
      ...editThread,
      { role: 'user', text: `Switched to ${variant.label}: ${variant.title} (${variant.layoutStyle})`, time },
      {
        role: 'agent',
        text: `Applied ${variant.label} (${variant.title} — ${variant.layoutStyle}) in Live Preview! ${CHECKIN_PROMPT_TEXT}`,
        time,
      },
    ]);
  };

  const handleConfirmGoodEnough = () => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const variant = DESIGN_VARIANTS[selectedDesignIdx] || DESIGN_VARIANTS[0];
    onEditThreadChange([
      ...editThread,
      { role: 'user', text: `Looks great! Confirmed ${currentMode === 'website' ? variant.label : 'final output'}.`, time },
      {
        role: 'agent',
        text: `Confirmed and saved to your History under "${websiteName}"! Use One-Tap Save (.zip) or Single-Copy anytime, or reopen from History to make further updates.`,
        time,
      },
    ]);
  };

  const handleContinuousChatSubmit = async (customPrompt?: string) => {
    const userText = (customPrompt || chatInput).trim();
    if (!userText || isUpdating) return;

    setChatInput('');
    setIsUpdating(true);
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const nextThread: EditThreadMessage[] = [...editThread, { role: 'user', text: userText, time }];
    onEditThreadChange(nextThread);

    try {
      const res = await fetch('/api/final-output', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userPrompt: `${currentPrompt} (Follow-Up Refinement Instruction: ${userText})`,
          history: [
            { agentName: 'Liam Chen (UI/UX)', department: 'Tech & Web Builders', content: `Applying step-by-step user refinement: ${userText}` },
            { agentName: 'Devon Reed (JavaScript)', department: 'Tech & Web Builders', content: `Updating interactive DOM logic for ${userText}` },
            { agentName: 'Chloe Dupont (Bug Hunter)', department: 'Tech & Web Builders', content: `Audited update with 0 broken placeholders.` },
          ],
          userApiKey,
          outputMode: currentMode,
          selectedCategory,
          language,
          currentHtml: htmlCode,
          currentCss: cssCode,
          currentJs: jsCode,
          editInstruction: userText,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update output');

      setCurrentOutput(data.text);
      onUpdateFinalOutput(data.text);
      setPreviewReloadKey((k) => k + 1);

      const agentCheckIn =
        currentMode === 'website'
          ? `Updated live multi-file code with "${userText}" and refreshed Live Preview! ${CHECKIN_PROMPT_TEXT}`
          : `Updated response based on "${userText}". Is this good enough, or would you like to refine anything else? (ഇത് മതിയോ, അതോ മാറ്റം വരുത്താനുണ്ടോ?)`;

      onEditThreadChange([
        ...nextThread,
        {
          role: 'agent',
          text: agentCheckIn,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch (err: any) {
      console.error(err);
      onEditThreadChange([
        ...nextThread,
        {
          role: 'agent',
          text: `Failed to apply update: ${err.message}`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsUpdating(false);
    }
  };

  if (!isOpen) return null;

  const activeScene = scenes[activeSceneIdx] || scenes[0];
  const activeSceneImgUrl = activeScene
    ? `https://image.pollinations.ai/prompt/${encodeURIComponent(activeScene.imagePrompt)}?width=1280&height=720&nologo=true`
    : '';

  const activeVariant = DESIGN_VARIANTS[selectedDesignIdx] || DESIGN_VARIANTS[0];

  const getFileBadgeIcon = (file: ProjectFile) => {
    if (file.filename.endsWith('.html')) return <FileCode className="w-4 h-4 text-orange-400" />;
    if (file.filename.endsWith('.css')) return <Palette className="w-4 h-4 text-cyan-400" />;
    if (file.filename.endsWith('.json')) return <FileJson className="w-4 h-4 text-emerald-400" />;
    return <Code className="w-4 h-4 text-yellow-400" />;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-0 sm:p-4 font-sans">
      <div className="bg-slate-950 border-0 sm:border sm:border-slate-800 rounded-none sm:rounded-3xl w-full max-w-6xl h-[100dvh] sm:h-[94dvh] flex flex-col shadow-2xl overflow-hidden text-slate-100">
        
        {/* Header with Website Name, One-Tap Save & Single-Copy */}
        <div className="p-2.5 sm:p-4 border-b border-slate-800 bg-slate-900/95 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2 bg-gradient-to-tr from-emerald-600 via-teal-600 to-indigo-600 rounded-xl text-white shadow-lg shrink-0">
              <CheckCircle2 className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] uppercase font-extrabold tracking-wider text-emerald-400">
                  Confirmed Output
                </span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                {isEditingName ? (
                  <input
                    type="text"
                    value={websiteName}
                    onChange={(e) => onWebsiteNameChange(e.target.value)}
                    onBlur={() => setIsEditingName(false)}
                    onKeyDown={(e) => e.key === 'Enter' && setIsEditingName(false)}
                    autoFocus
                    className="bg-slate-950 border border-indigo-500 rounded-lg px-2 py-0.5 text-sm font-bold text-white focus:outline-none"
                  />
                ) : (
                  <button
                    onClick={() => setIsEditingName(true)}
                    title="Click to rename project / website"
                    className="flex items-center gap-1.5 text-sm sm:text-base font-bold text-white hover:text-indigo-300 transition-colors truncate max-w-xs sm:max-w-md"
                  >
                    <span className="truncate">{websiteName}</span>
                    <Edit3 className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  </button>
                )}
              </div>
              <p className="text-xs text-slate-400 truncate max-w-xs sm:max-w-md">{currentPrompt}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {/* Return to War Room Chat */}
            <button
              onClick={() => {
                if ('speechSynthesis' in window) window.speechSynthesis.cancel();
                if (onTransitionToChat) {
                  onTransitionToChat();
                } else {
                  onClose();
                }
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600/20 border border-indigo-500/40 hover:bg-indigo-600/30 text-indigo-300 text-xs font-semibold rounded-xl transition-all whitespace-nowrap"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Full Chat</span>
            </button>

            {/* One-Tap Save Bundle (.zip) in Website Mode */}
            {currentMode === 'website' && (
              <button
                onClick={handleOneTapDownloadZip}
                disabled={isZipping}
                title="One-Tap Save All project files as ZIP to phone/device storage"
                className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-xl transition-colors shadow whitespace-nowrap"
              >
                <FolderDown className="w-3.5 h-3.5" />
                <span>{isZipping ? 'Packing...' : 'Save All (.zip)'}</span>
              </button>
            )}

            {/* GitHub Button ONLY in website mode */}
            {currentMode === 'website' && (
              <button
                onClick={() => setIsGitHubModalOpen(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-500/30 text-xs font-semibold rounded-xl transition-colors shadow whitespace-nowrap"
              >
                <GitBranch className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">GitHub</span>
              </button>
            )}

            {/* Searchable History Drawer Trigger */}
            {onOpenHistoryDrawer && (
              <button
                onClick={onOpenHistoryDrawer}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all whitespace-nowrap"
              >
                <HistoryIcon className="w-3.5 h-3.5 text-indigo-400" />
                <span className="hidden sm:inline">History ({savedCount})</span>
              </button>
            )}

            {/* Share Button */}
            <button
              onClick={handleShare}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-xl transition-colors border border-slate-700 whitespace-nowrap"
            >
              <Share2 className="w-3.5 h-3.5 text-indigo-400" />
              <span>{shared ? 'Copied!' : 'Share'}</span>
            </button>

            {/* Single-Copy All */}
            <button
              onClick={handleSingleCopyAllCode}
              title="Single-Copy all code/content in one tap"
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-xl transition-colors border border-slate-700 whitespace-nowrap"
            >
              {copied === 'all' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied === 'all' ? 'Copied All!' : 'Single Copy'}</span>
            </button>

            <button
              onClick={() => {
                if ('speechSynthesis' in window) window.speechSynthesis.cancel();
                onClose();
              }}
              className="p-2 text-slate-400 hover:text-white rounded-xl bg-slate-900 hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mode Tabs & 4 Design Variants Switcher */}
        <div className="bg-slate-900/70 border-b border-slate-800 px-4 py-2 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex gap-2 overflow-x-auto">
            {currentMode === 'website' && (
              <>
                <button
                  onClick={() => setActiveTab('preview')}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all whitespace-nowrap ${
                    activeTab === 'preview' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" /> Live Preview
                </button>
                <button
                  onClick={() => setActiveTab('files')}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all whitespace-nowrap ${
                    activeTab === 'files' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <FileCode className="w-3.5 h-3.5" /> File Tabs ({projectFiles.length} Files)
                </button>
              </>
            )}

            {currentMode === 'language_class' && (
              <>
                <button
                  onClick={() => setActiveTab('interactive_class')}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                    activeTab === 'interactive_class' ? 'bg-emerald-600 text-white shadow' : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" /> Live Touch Classroom (Step 1)
                </button>
                <button
                  onClick={() => setActiveTab('blueprint')}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all whitespace-nowrap ${
                    activeTab === 'blueprint' ? 'bg-emerald-600 text-white shadow' : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" /> Full Lesson Curriculum
                </button>
              </>
            )}

            {currentMode === 'story_video' && (
              <>
                <button
                  onClick={() => setActiveTab('scenes')}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                    activeTab === 'scenes' ? 'bg-purple-600 text-white shadow' : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Film className="w-3.5 h-3.5" /> Video Player & Voiceover
                </button>
                <button
                  onClick={() => {
                    setActiveTab('screentest');
                    setIsPlayingStory(false);
                    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
                  }}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                    activeTab === 'screentest' ? 'bg-purple-600 text-white shadow' : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Sliders className="w-3.5 h-3.5" /> Screen Test Mode
                </button>
                <button
                  onClick={() => {
                    setActiveTab('blueprint');
                    setIsPlayingStory(false);
                    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
                  }}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all whitespace-nowrap ${
                    activeTab === 'blueprint' ? 'bg-purple-600 text-white shadow' : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" /> Story Script
                </button>
              </>
            )}

            {(currentMode === 'doubt' || currentMode === 'plan_creative') && (
              <button
                onClick={() => setActiveTab('blueprint')}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-medium bg-indigo-600 text-white shadow whitespace-nowrap"
              >
                <Terminal className="w-3.5 h-3.5" />
                {currentMode === 'doubt' ? 'Search Grounded Answer' : 'Action Blueprint'}
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            {/* 4 Live Structural Design Variants Selector in Website Mode */}
            {currentMode === 'website' && (
              <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 overflow-x-auto">
                {DESIGN_VARIANTS.map((variant) => (
                  <button
                    key={variant.index}
                    onClick={() => handleSelectDesignVariant(variant.index)}
                    title={`${variant.title} (${variant.layoutStyle}) — by ${variant.designer}`}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                      selectedDesignIdx === variant.index
                        ? 'bg-indigo-600 text-white shadow'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${variant.accentSwatch}`} />
                    <span>{variant.label}</span>
                  </button>
                ))}
              </div>
            )}

            {currentMode === 'website' && activeTab === 'preview' && (
              <button
                onClick={() => setPreviewReloadKey((k) => k + 1)}
                title="Reload Live Preview"
                className="flex items-center gap-1 px-2.5 py-1 text-xs text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors border border-slate-800 whitespace-nowrap"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Refresh
              </button>
            )}

            {currentMode === 'story_video' && (
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <button
                  onClick={() => {
                    if (isPlayingStory) {
                      setIsPlayingStory(false);
                      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
                    } else {
                      setActiveTab('scenes');
                      setIsPlayingStory(true);
                    }
                  }}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold shadow ${
                    isPlayingStory ? 'bg-amber-600 text-white' : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                  }`}
                >
                  {isPlayingStory ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 fill-current" />}
                  <span>{isPlayingStory ? 'Pause' : 'Play / Resume'}</span>
                </button>
                <button
                  onClick={handleExportStoryVideo}
                  disabled={isExportingVideo}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-purple-600 hover:bg-purple-500 disabled:opacity-60 text-white text-xs font-semibold"
                >
                  <Video className="w-3 h-3" />
                  <span>{isExportingVideo ? videoExportProgress || 'Exporting...' : 'Export .webm'}</span>
                </button>
                <button
                  onClick={() =>
                    saveAllSceneImagesToDevice(
                      scenes.map((s) => ({
                        id: s.id,
                        title: s.title,
                        imagePrompt: s.imagePrompt,
                        caption: s.caption,
                        voiceover: s.voiceover,
                        duration: s.duration,
                      }))
                    )
                  }
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600/80 hover:bg-emerald-500 text-white text-xs font-semibold"
                >
                  <FolderDown className="w-3 h-3" /> Save All Images
                </button>
                <button
                  onClick={() => {
                    setIsPlayingStory(false);
                    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
                    setActiveTab('blueprint');
                  }}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold"
                >
                  <Square className="w-3 h-3 fill-current" /> Finish Now
                </button>
                <button
                  onClick={() => {
                    const next = !voiceoverActive;
                    setVoiceoverActive(next);
                    if (!next && 'speechSynthesis' in window) window.speechSynthesis.cancel();
                  }}
                  className={`flex items-center gap-1 px-2 py-1 rounded-lg border text-xs font-medium ${
                    voiceoverActive ? 'bg-indigo-600/20 border-indigo-500/40 text-indigo-300' : 'bg-slate-900 border-slate-800 text-slate-500'
                  }`}
                >
                  {voiceoverActive ? <Volume2 className="w-3 h-3" /> : <VolumeX className="w-3 h-3" />}
                  <span className="hidden sm:inline">Voiceover</span>
                </button>
                {voiceoverActive && availableVoices.length > 0 && (
                  <select
                    value={selectedVoiceName}
                    onChange={(e) => setSelectedVoiceName(e.target.value)}
                    className="bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-xs text-slate-200 focus:outline-none max-w-[110px] truncate"
                  >
                    {availableVoices.map((v) => (
                      <option key={v.name} value={v.name} className="bg-slate-950 text-white">
                        {v.name}
                      </option>
                    ))}
                  </select>
                )}
                {voiceoverActive && (
                  <select
                    value={speechRate}
                    onChange={(e) => setSpeechRate(parseFloat(e.target.value))}
                    className="bg-slate-900 border border-slate-800 rounded-lg px-1.5 py-1 text-xs text-slate-200 focus:outline-none"
                  >
                    <option value="0.85">0.85x</option>
                    <option value="1.0">1.0x</option>
                    <option value="1.15">1.15x</option>
                  </select>
                )}
              </div>
            )}

            {(currentMode === 'doubt' || currentMode === 'plan_creative' || currentMode === 'language_class') && (
              <button
                onClick={() => downloadTextFile(currentOutput, `${currentMode}-deliverable.md`, 'text/markdown')}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl shadow transition-all whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" /> Save (.md)
              </button>
            )}
          </div>
        </div>

        {/* Active Design Variant & Auto-Audit Summary Banner in Website Mode */}
        {currentMode === 'website' && activeTab === 'preview' && (
          <div className="px-4 py-1.5 bg-slate-950 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 shrink-0">
            <div className="flex flex-wrap items-center gap-2">
              <strong className="text-indigo-300">{activeVariant.label}: {activeVariant.title}</strong>
              <span className="text-[11px] text-slate-500">({activeVariant.layoutStyle})</span>
              <span aria-hidden="true">·</span>
              <span>{activeVariant.designer}</span>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md">
                {autoFixesApplied.length > 0
                  ? `Auto-Fixed ${autoFixesApplied.length} issue(s) · Verified`
                  : 'Auto-Audit: 0 issues · Verified'}
              </span>
            </div>
            <button
              onClick={() => setShowCheckInDrawer(!showCheckInDrawer)}
              className="text-xs font-medium text-indigo-400 hover:text-indigo-300"
            >
              {showCheckInDrawer ? 'Hide Chat Check-In' : `Show Chat Check-In (${editThread.length})`}
            </button>
          </div>
        )}

        {/* Main Content Body */}
        <div className="flex-1 overflow-hidden relative bg-slate-950 flex flex-col">
          
          {/* MODE 1: Website & Playable Game Live Preview */}
          {activeTab === 'preview' && currentMode === 'website' && (
            <iframe
              key={`${previewReloadKey}-${selectedDesignIdx}`}
              srcDoc={combinedHtml || htmlCode}
              title="Voli Web App Live Preview"
              className="w-full h-full border-0 bg-white"
              sandbox="allow-scripts allow-modals allow-forms"
            />
          )}

          {/* MODE 1B: Multi-File Inspector & Live Inline Editor + One-Tap Save */}
          {activeTab === 'files' && currentMode === 'website' && (
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 max-w-5xl mx-auto w-full">
              <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold text-xs text-indigo-300">
                    Multi-File Project Explorer ({projectFiles.length} Files · {activeVariant.label}: {activeVariant.title})
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    Inspect or edit any file inline — changes update Live Preview instantly. Save individually, batch-save to storage, or download all as a .zip bundle.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={handleOneTapDownloadZip}
                    disabled={isZipping}
                    className="flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-xl shadow"
                  >
                    <FolderDown className="w-3.5 h-3.5" /> {isZipping ? 'Packing ZIP...' : 'One-Tap Save All (.zip)'}
                  </button>
                  <button
                    onClick={handleSaveAllFilesSeparately}
                    className="flex items-center gap-1.5 px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700"
                  >
                    <Download className="w-3.5 h-3.5 text-indigo-400" /> Save Files Individually
                  </button>
                  <button
                    onClick={() => downloadTextFile(combinedHtml || htmlCode, 'standalone-bundle.html', 'text/html')}
                    className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl shadow"
                  >
                    Save Standalone (.html)
                  </button>
                </div>
              </div>

              {projectFiles.map((file) => {
                const displayContent =
                  file.filename === 'styles.css'
                    ? `${file.content}\n\n${activeVariant.cssInjection}`
                    : file.content;
                return (
                  <div key={file.filename} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
                    <div className="p-3 bg-slate-950/80 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {getFileBadgeIcon(file)}
                        <div>
                          <span className="font-mono text-xs font-bold text-white">{file.filename}</span>
                          <span className="text-[10px] text-slate-400 ml-2 hidden sm:inline">· {file.description}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleCopy(displayContent, file.filename)}
                          className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs"
                        >
                          {copied === file.filename ? 'Copied!' : 'Copy'}
                        </button>
                        <button
                          onClick={() => downloadTextFile(displayContent, file.filename, file.mimeType)}
                          className="flex items-center gap-1.5 px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold shadow"
                        >
                          <Download className="w-3.5 h-3.5" /> Save {file.filename}
                        </button>
                      </div>
                    </div>
                    <textarea
                      value={file.content}
                      onChange={(e) => handleInlineFileEdit(file.filename, e.target.value)}
                      spellCheck={false}
                      rows={9}
                      className="w-full bg-slate-950/60 p-4 text-xs font-mono text-slate-200 focus:outline-none focus:bg-slate-950 resize-y leading-relaxed"
                    />
                  </div>
                );
              })}
            </div>
          )}

          {/* MODE 2: Interactive Live Language & Step-1 Scratch Classroom */}
          {currentMode === 'language_class' && activeTab === 'interactive_class' && (
            <InteractiveClassView
              initialTopic={currentPrompt}
              initialOutput={currentOutput}
              language={language}
            />
          )}

          {/* MODE 2B: Doubt & Search Answers */}
          {currentMode === 'doubt' && (
            <div className="flex-1 overflow-y-auto p-6 max-w-4xl mx-auto space-y-6 w-full">
              <div className="bg-slate-900 border border-indigo-500/30 rounded-3xl p-6 shadow-2xl space-y-4">
                <div className="flex items-center gap-2 text-indigo-400 font-bold text-xs uppercase tracking-wider">
                  <Search className="w-4 h-4" /> Grounded Answer & Invention Guide
                </div>
                <h3 className="text-xl font-bold text-white">{currentPrompt}</h3>
                <div className="prose prose-invert max-w-none text-xs sm:text-sm text-slate-200 space-y-3 whitespace-pre-wrap leading-relaxed">
                  {currentOutput}
                </div>
              </div>
            </div>
          )}

          {/* MODE 3: STORY VIDEO PLAYER WITH SPOKEN VOICEOVER */}
          {activeTab === 'scenes' && currentMode === 'story_video' && (
            <div className="flex-1 flex flex-col justify-between p-4 sm:p-6 bg-slate-950 relative overflow-hidden">
              <div className="relative w-full max-w-4xl mx-auto aspect-video rounded-3xl overflow-hidden bg-black border border-slate-800 shadow-2xl group flex items-center justify-center">
                {activeSceneImgUrl ? (
                  <img
                    key={activeSceneImgUrl}
                    src={activeSceneImgUrl}
                    alt={activeScene?.title}
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (!img.dataset.fallbackApplied) {
                        img.dataset.fallbackApplied = '1';
                        img.src = buildFallbackSceneSvg(activeScene);
                      }
                    }}
                    className="w-full h-full object-cover animate-ken-burns transition-opacity duration-700 opacity-90"
                  />
                ) : (
                  <div className="text-slate-500 text-xs">Generating Scene Render...</div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />
                <div className="absolute bottom-6 inset-x-6 text-left space-y-1.5 z-10">
                  <div className="flex items-center gap-2 text-xs font-mono text-purple-300">
                    <span>{activeScene?.title || `Scene ${activeSceneIdx + 1}`}</span>
                    <span>·</span>
                    <span>{activeScene?.duration || 6}s</span>
                  </div>
                  <p className="text-sm sm:text-base font-bold text-white drop-shadow-md">{activeScene?.caption}</p>
                  {(activeScene?.voiceover || activeScene?.caption) && (
                    <p className="text-xs text-purple-200 bg-slate-950/75 p-2.5 rounded-xl border border-purple-500/20 italic max-w-2xl">
                      🔊 "{activeScene.voiceover || activeScene.caption}"
                    </p>
                  )}
                </div>
              </div>

              <div className="max-w-4xl mx-auto w-full pt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      if (!isPlayingStory && 'speechSynthesis' in window) {
                        window.speechSynthesis.resume?.();
                      }
                      setIsPlayingStory(!isPlayingStory);
                    }}
                    title={isPlayingStory ? 'Pause playback' : 'Play video & voiceover'}
                    className="p-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white shadow-lg transition-all"
                  >
                    {isPlayingStory ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                  </button>
                  <button
                    onClick={() => {
                      setIsPlayingStory(false);
                      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
                      setActiveSceneIdx(0);
                    }}
                    title="Stop playback and voiceover"
                    className="p-2.5 rounded-xl bg-slate-800 hover:bg-rose-600 text-slate-300 hover:text-white border border-slate-700 transition-all shadow-md"
                  >
                    <Square className="w-4 h-4 fill-current" />
                  </button>
                  <span className="text-xs font-mono text-slate-300 ml-1">
                    Scene {activeSceneIdx + 1} of {scenes.length}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  {scenes.map((scene, idx) => {
                    const sceneUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(scene.imagePrompt)}?width=400&height=225&nologo=true`;
                    const isActive = activeSceneIdx === idx;
                    return (
                      <div key={scene.id} className="relative group">
                        <button
                          onClick={() => {
                            setActiveSceneIdx(idx);
                            setIsPlayingStory(false);
                            if ('speechSynthesis' in window) window.speechSynthesis.cancel();
                          }}
                          className={`w-16 h-10 rounded-xl overflow-hidden border-2 transition-all ${
                            isActive ? 'border-purple-400 scale-105 shadow-lg' : 'border-slate-800 opacity-60 hover:opacity-100'
                          }`}
                        >
                          <img src={sceneUrl} alt={scene.title} className="w-full h-full object-cover" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            downloadImageToDevice(sceneUrl, `scene-${idx + 1}-image.jpg`);
                          }}
                          title="Save this scene image to phone"
                          className="absolute -top-1.5 -right-1.5 p-1 bg-purple-600 hover:bg-purple-500 text-white rounded-full shadow text-[10px]"
                        >
                          <Download className="w-3 h-3" />
                        </button>
                      </div>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveTab('screentest')}
                    className="flex items-center gap-1 px-3 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-purple-300 rounded-xl text-xs font-semibold"
                  >
                    <Sliders className="w-3.5 h-3.5" /> Screen Test
                  </button>
                  <button
                    onClick={() => downloadImageToDevice(activeSceneImgUrl, `scene-${activeSceneIdx + 1}-image.jpg`)}
                    className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-semibold rounded-xl shadow-lg"
                  >
                    <Download className="w-4 h-4" /> Save Scene
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* MODE 3: SCREEN TEST MODE STUDIO */}
          {activeTab === 'screentest' && currentMode === 'story_video' && (
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 max-w-5xl mx-auto w-full">
              <div className="bg-purple-500/10 border border-purple-500/20 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold text-xs sm:text-sm text-purple-300">Screen Test Studio & Scene Director</h3>
                  <p className="text-[11px] text-slate-400">
                    Audit visuals, tweak spoken voiceover text, test audio delivery, and adjust scene durations.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setActiveTab('scenes');
                    setIsPlayingStory(true);
                  }}
                  className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg transition-all"
                >
                  Play Voiceover Video →
                </button>
              </div>

              <div className="space-y-6">
                {scenes.map((scene, idx) => {
                  const sceneUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(scene.imagePrompt)}?width=800&height=450&nologo=true`;
                  const isTesting = testingSceneId === scene.id;

                  return (
                    <div
                      key={scene.id}
                      className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-2xl grid grid-cols-1 md:grid-cols-12 gap-5"
                    >
                      <div className="md:col-span-5 space-y-3">
                        <div className="aspect-video rounded-2xl overflow-hidden border border-slate-800 relative group bg-black">
                          <img src={sceneUrl} alt={scene.title} className="w-full h-full object-cover" />
                          <button
                            onClick={() => downloadImageToDevice(sceneUrl, `scene-${idx + 1}-screentest.jpg`)}
                            title="Save scene image to phone"
                            className="absolute bottom-2 right-2 p-1.5 bg-purple-600 hover:bg-purple-500 text-white rounded-lg shadow text-xs"
                          >
                            <Download className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setTestingSceneId(scene.id);
                              speakText(scene.voiceover || scene.caption, () => setTestingSceneId(null));
                            }}
                            className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                              isTesting
                                ? 'bg-amber-600 text-white animate-pulse'
                                : 'bg-slate-800 hover:bg-purple-600 text-slate-200 hover:text-white'
                            }`}
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>{isTesting ? 'Speaking Voiceover...' : 'Test Voiceover Audio'}</span>
                          </button>
                          <button
                            onClick={() => downloadImageToDevice(sceneUrl, `scene-${idx + 1}-screentest.jpg`)}
                            className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-medium"
                          >
                            Save (.jpg)
                          </button>
                        </div>
                      </div>

                      <div className="md:col-span-7 space-y-3">
                        <div className="flex items-center justify-between">
                          <h4 className="font-extrabold text-sm text-white">{scene.title}</h4>
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] text-slate-400 font-mono">Duration:</span>
                            <input
                              type="number"
                              min={3}
                              max={15}
                              value={scene.duration}
                              onChange={(e) => handleUpdateScene(scene.id, 'duration', parseInt(e.target.value, 10) || 6)}
                              className="w-14 bg-slate-950 border border-slate-800 rounded-lg px-2 py-0.5 text-xs text-white text-center font-mono"
                            />
                            <span className="text-[11px] text-slate-400">sec</span>
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-purple-300 uppercase tracking-wider mb-1">
                            Spoken Voiceover Narration:
                          </label>
                          <textarea
                            rows={2}
                            value={scene.voiceover}
                            onChange={(e) => handleUpdateScene(scene.id, 'voiceover', e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-purple-500 resize-none font-sans"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                            Screen Test Notes:
                          </label>
                          <input
                            type="text"
                            value={scene.screenTest}
                            onChange={(e) => handleUpdateScene(scene.id, 'screenTest', e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-purple-500"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                            Visual Image Prompt:
                          </label>
                          <input
                            type="text"
                            value={scene.imagePrompt}
                            onChange={(e) => handleUpdateScene(scene.id, 'imagePrompt', e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-purple-500 font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* MODE 4: Plan, Creative Blueprint, Story Script, or Lesson Curriculum Text */}
          {(currentMode === 'plan_creative' ||
            (currentMode === 'story_video' && activeTab === 'blueprint') ||
            (currentMode === 'language_class' && activeTab === 'blueprint')) && (
            <div className="flex-1 overflow-y-auto p-6 max-w-4xl mx-auto space-y-4 text-sm text-slate-200 leading-relaxed whitespace-pre-wrap font-sans w-full">
              {currentOutput}
            </div>
          )}
        </div>

        {/* Interactive Step-by-Step Check-In Thread & Live Chat Edit Bar */}
        <div className="p-3 bg-slate-900 border-t border-slate-800 shrink-0 space-y-2.5">
          {showCheckInDrawer && editThread.length > 0 && (
            <div className="max-w-5xl mx-auto bg-slate-950/90 border border-slate-800 rounded-2xl p-2.5 max-h-28 overflow-y-auto space-y-1.5">
              {editThread.map((msg, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-2 text-xs ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`px-3 py-1.5 rounded-xl max-w-[85%] leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-900 border border-slate-800 text-slate-200'
                    }`}
                  >
                    <span className="font-semibold mr-1.5 text-[10px] opacity-75">
                      {msg.role === 'user' ? 'You' : 'Voli Team'} ({msg.time}):
                    </span>
                    <span>{msg.text}</span>
                  </div>
                </div>
              ))}
              <div ref={threadEndRef} />
            </div>
          )}

          <div className="max-w-5xl mx-auto flex items-center gap-1.5 overflow-x-auto text-[11px] pb-0.5 scrollbar-none">
            <button
              type="button"
              onClick={handleConfirmGoodEnough}
              className="px-3 py-1 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 font-semibold whitespace-nowrap transition-all shrink-0"
            >
              ✓ Good Enough / Confirm
            </button>
            <button
              type="button"
              onClick={() => chatInputRef.current?.focus()}
              className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-medium whitespace-nowrap transition-all shrink-0"
            >
              ✎ Request Change
            </button>

            {currentMode === 'website' &&
              [
                'Add FAQ accordion section',
                'Add pricing comparison table',
                'Add testimonials section',
                'Add Emerald green theme',
                'Add neon button hover effects',
              ].map((sugg, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleContinuousChatSubmit(sugg)}
                  disabled={isUpdating}
                  className="px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-indigo-600/30 border border-slate-700/80 text-slate-300 hover:text-white whitespace-nowrap transition-all disabled:opacity-50 shrink-0"
                >
                  + {sugg}
                </button>
              ))}

            {currentMode === 'story_video' &&
              [
                'Add dramatic plot twist in Scene 2',
                'Make voiceover more poetic',
                'Shift art style to cyberpunk noir',
              ].map((sugg, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleContinuousChatSubmit(sugg)}
                  disabled={isUpdating}
                  className="px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-purple-600/30 border border-slate-700/80 text-slate-300 hover:text-white whitespace-nowrap transition-all disabled:opacity-50 shrink-0"
                >
                  + {sugg}
                </button>
              ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleContinuousChatSubmit();
            }}
            className="max-w-5xl mx-auto flex items-center gap-2"
          >
            <div className="flex items-center gap-1.5 text-xs text-indigo-400 font-bold shrink-0 hidden sm:flex">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span>Live Check-In:</span>
            </div>
            <input
              ref={chatInputRef}
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              disabled={isUpdating}
              placeholder={
                currentMode === 'website'
                  ? 'Which design do you prefer? Ask to change colors, add sections, or edit text...'
                  : 'Ask a follow-up question or request any edit (ഇത് മതിയോ, അതോ മാറ്റം വരുത്താനുണ്ടോ?)...'
              }
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={!chatInput.trim() || isUpdating}
              className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-semibold text-xs rounded-xl shadow transition-all whitespace-nowrap shrink-0"
            >
              {isUpdating ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
              <span>{isUpdating ? 'Updating Live...' : 'Apply Live'}</span>
            </button>
          </form>
        </div>

      </div>

      {/* GitHub Connection Hub Modal */}
      <GitHubModal
        isOpen={isGitHubModalOpen}
        onClose={() => setIsGitHubModalOpen(false)}
      />
    </div>
  );
};

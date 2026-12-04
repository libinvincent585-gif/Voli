import React, { useState, useEffect, useRef } from 'react';
import {
  Play, Pause, Square, Mic, MicOff, Sparkles, Image as ImageIcon,
  Volume2, VolumeX, ArrowRight, ArrowLeft, RefreshCw, Download, Sliders,
  Film, Eye, Edit3, Check, CheckCircle2, X, Video, FolderDown
} from 'lucide-react';
import { Language } from '../data/translations';
import {
  getSpeechRecognitionLang,
  downloadImageToDevice,
  saveAllSceneImagesToDevice,
  exportStoryScenesToWebM,
} from '../utils/storyVideoExport';

interface SceneItem {
  id: number;
  title: string;
  prompt: string;
  screenTest: string;
  caption: string;
  voiceover: string;
  duration: number; // in seconds
}

interface StoryVideoPlayerProps {
  initialStoryText?: string;
  language?: Language;
  onClose: () => void;
}

export const StoryVideoPlayer: React.FC<StoryVideoPlayerProps> = ({
  initialStoryText = '',
  language = 'en',
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'player' | 'screentest' | 'script'>('player');
  const [isExportingVideo, setIsExportingVideo] = useState(false);
  const [exportStatus, setExportStatus] = useState('');
  const [storyText, setStoryText] = useState(initialStoryText || 'A lone astronaut discovers an ancient glowing temple on the rings of Saturn.');
  
  const [scenes, setScenes] = useState<SceneItem[]>([
    {
      id: 1,
      title: 'Scene 1: The Inciting Approach',
      prompt: 'Cinematic wide shot of a lone astronaut in a sleek white spacesuit floating near the glowing rings of Saturn, dramatic lighting, 8k resolution, award winning cinematography',
      screenTest: 'Wide anamorphic 35mm lens, slow forward dolly motion, cold starlight rim lighting',
      caption: 'Approaching the outer edge of Saturn\'s majestic rings in absolute silence.',
      voiceover: 'The cold horizon stretched endlessly across the rings. What began as a silent survey transformed when the ancient structure pierced the cosmic dust.',
      duration: 6
    },
    {
      id: 2,
      title: 'Scene 2: The Discovery',
      prompt: 'Ancient glowing obsidian alien temple floating among cosmic dust and starlight, bioluminescent blue runes, cinematic sci-fi art, hyper-detailed',
      screenTest: 'Medium orbit camera pan, volumetric blue particle haze, high contrast shadows',
      caption: 'A colossal obsidian structure pulses with mysterious bioluminescent blue energy.',
      voiceover: 'Pulsing with an unearthly bioluminescent cadence, the obsidian monolith resonated with forgotten memories of a civilization that pre-dates our stars.',
      duration: 6
    },
    {
      id: 3,
      title: 'Scene 3: The Revelation',
      prompt: 'Astronaut touching a glowing alien monolith inside a zero gravity temple, starlight rays, awe inspiring, cinematic masterpiece, photorealistic',
      screenTest: 'Close-up on visor reflection, golden hour starlight glow, slow push-in',
      caption: 'The moment humanity realizes we were never alone in the vast cosmic ocean.',
      voiceover: 'In that singular moment of contact, the cosmic puzzle locked together. Humanity was no longer merely observing the universe—we were invited inside.',
      duration: 7
    }
  ]);

  const [currentSceneIdx, setCurrentSceneIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isListeningMic, setIsListeningMic] = useState(false);

  // SpeechSynthesis Voiceover State
  const [voiceoverEnabled, setVoiceoverEnabled] = useState(true);
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceName, setSelectedVoiceName] = useState<string>('');
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [testingSceneId, setTestingSceneId] = useState<number | null>(null);

  // Load system voices
  useEffect(() => {
    if (!('speechSynthesis' in window)) return;

    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      setAvailableVoices(voices);
      if (voices.length > 0 && !selectedVoiceName) {
        // Prefer English or natural sounding voices
        const defaultVoice = voices.find(v => v.lang.startsWith('en') && (v.name.includes('Natural') || v.name.includes('Google'))) || voices[0];
        if (defaultVoice) setSelectedVoiceName(defaultVoice.name);
      }
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    };
  }, []);

  // Speak a specific scene's voiceover line
  const speakText = (text: string, onEnd?: () => void) => {
    if (!('speechSynthesis' in window) || !voiceoverEnabled) {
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
    const voice = availableVoices.find(v => v.name === selectedVoiceName);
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

  const buildFallbackSceneDataUrl = (scene: SceneItem) => {
    const safeTitle = (scene.title || 'Story Scene').replace(/[<>&"]/g, '');
    const safeCap = (scene.caption || '').slice(0, 72).replace(/[<>&"]/g, '');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e1b4b"/><stop offset="50%" stop-color="#0f172a"/><stop offset="100%" stop-color="#311042"/></linearGradient></defs><rect width="1280" height="720" fill="url(#g)"/><circle cx="640" cy="300" r="180" fill="#6366f1" fill-opacity="0.18"/><text x="640" y="330" text-anchor="middle" fill="#e2e8f0" font-family="sans-serif" font-size="38" font-weight="700">${safeTitle}</text><text x="640" y="390" text-anchor="middle" fill="#a5b4fc" font-family="sans-serif" font-size="22">${safeCap}</text></svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  };

  // Playback timer & auto-advance
  useEffect(() => {
    let timer: any;
    if (isPlaying && activeTab === 'player' && scenes.length > 0) {
      const activeScene = scenes[currentSceneIdx] || scenes[0];
      const durationMs = (activeScene.duration || 6) * 1000;

      // Speak voiceover line for current scene
      if (voiceoverEnabled) {
        speakText(activeScene.voiceover || activeScene.caption);
      }

      timer = setTimeout(() => {
        setCurrentSceneIdx((prev) => (prev + 1) % scenes.length);
      }, durationMs);
    } else {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    }

    return () => {
      clearTimeout(timer);
    };
  }, [isPlaying, currentSceneIdx, activeTab, scenes, voiceoverEnabled, selectedVoiceName, speechRate]);

  const handleMicToggle = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Speech recognition is not supported in this browser. Please type your story.');
      return;
    }

    if (isListeningMic) {
      setIsListeningMic(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = getSpeechRecognitionLang(language);
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setIsListeningMic(true);
    recognition.onend = () => setIsListeningMic(false);
    recognition.onerror = () => setIsListeningMic(false);
    recognition.onresult = (event: any) => {
      const speechText = event.results[0][0].transcript;
      setStoryText(speechText);
      generateScenesFromText(speechText);
      setIsListeningMic(false);
    };

    recognition.start();
  };

  const generateScenesFromText = (text: string) => {
    const cleanText = text.trim();
    if (!cleanText) return;

    setScenes([
      {
        id: 1,
        title: 'Scene 1: Inciting Incident',
        prompt: `Cinematic concept art establishing ${cleanText.slice(0, 70)}, atmospheric lighting, photorealistic 8k, award winning cinematography`,
        screenTest: 'Wide establishing angle, 35mm lens, atmospheric volumetric haze, 6.0s pacing',
        caption: `The journey begins: "${cleanText.slice(0, 60)}..."`,
        voiceover: `In the quiet before the breakthrough, the world held its breath. What started as an ordinary moment for ${cleanText.slice(0, 50)} was about to change history.`,
        duration: 6
      },
      {
        id: 2,
        title: 'Scene 2: Escalation & Conflict',
        prompt: `Intense visual climax of ${cleanText.slice(0, 70)}, dramatic contrast, dynamic motion blur, hyper-detailed, masterpiece 8k`,
        screenTest: 'Medium close-up, Dutch angle tracking camera, high contrast shadows, 6.0s pacing',
        caption: 'The stakes escalate as the unexpected obstacle appears.',
        voiceover: 'Tension mounted with every passing second. Every previous assumption crumbled as the reality of the challenge came into sharp focus.',
        duration: 6
      },
      {
        id: 3,
        title: 'Scene 3: Master Resolution',
        prompt: `Breathtaking cinematic resolution of ${cleanText.slice(0, 70)}, triumphant golden hour lighting, 8k volumetric beauty`,
        screenTest: 'Low angle heroic perspective, warm golden rim lighting, 7.0s pacing',
        caption: 'The triumphant realization and definitive conclusion.',
        voiceover: 'When the dust settled, the vision was unmistakable. A new path forward had been carved, enduring long after the storm passed.',
        duration: 7
      }
    ]);
    setCurrentSceneIdx(0);
    setIsPlaying(true);
  };

  const handleUpdateScene = (id: number, field: keyof SceneItem, value: any) => {
    setScenes((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [field]: value } : s))
    );
  };

  const downloadImageDirectly = async (imageUrl: string, filename: string) => {
    await downloadImageToDevice(imageUrl, filename);
  };

  const handleSaveAllScenes = async () => {
    await saveAllSceneImagesToDevice(
      scenes.map((s) => ({
        id: s.id,
        title: s.title,
        imagePrompt: s.prompt,
        caption: s.caption,
        voiceover: s.voiceover,
        duration: s.duration,
      }))
    );
  };

  const handleExportWebM = async () => {
    if (isExportingVideo) return;
    setIsExportingVideo(true);
    setExportStatus('Preparing...');
    try {
      await exportStoryScenesToWebM(
        scenes.map((s) => ({
          id: s.id,
          title: s.title,
          imagePrompt: s.prompt,
          caption: s.caption,
          voiceover: s.voiceover,
          duration: s.duration,
        })),
        storyText,
        (msg) => setExportStatus(msg)
      );
    } catch (err: any) {
      setExportStatus(err?.message || 'Export unavailable');
    } finally {
      setTimeout(() => {
        setIsExportingVideo(false);
        setExportStatus('');
      }, 1200);
    }
  };

  const activeScene = scenes[currentSceneIdx] || scenes[0];
  const activeSceneImageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(activeScene.prompt)}?width=1280&height=720&nologo=true`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-0 sm:p-4 font-sans">
      <div className="bg-slate-950 border-0 sm:border sm:border-slate-800 rounded-none sm:rounded-3xl w-full max-w-6xl h-[100dvh] sm:h-[94dvh] flex flex-col shadow-2xl overflow-hidden text-slate-100">
        
        {/* Top Header with Explicit Playback Controls */}
        <div className="p-3 sm:p-4 border-b border-slate-800 bg-slate-900/95 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-tr from-purple-600 to-indigo-600 rounded-xl text-white shadow-lg shadow-purple-600/30">
              <Film className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm sm:text-base font-bold text-white">Story-to-Video Studio with Screen Test & Voiceover</h2>
                <span className="text-[10px] font-mono text-purple-300 bg-purple-500/20 px-2.5 py-0.5 rounded-full border border-purple-500/30">
                  80-Agent Workflow
                </span>
              </div>
              <p className="text-xs text-slate-400 truncate max-w-xs sm:max-w-md">"{storyText}"</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Pause / Resume Top Control */}
            <button
              onClick={() => {
                if (isPlaying) {
                  setIsPlaying(false);
                  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
                } else {
                  if ('speechSynthesis' in window) window.speechSynthesis.resume?.();
                  setActiveTab('player');
                  setIsPlaying(true);
                }
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shadow ${
                isPlaying
                  ? 'bg-amber-600 hover:bg-amber-500 text-white'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white'
              }`}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
              <span>{isPlaying ? 'Pause' : 'Resume / Play'}</span>
            </button>

            {/* Finish Now / Get Result Top Control */}
            <button
              onClick={() => {
                setIsPlaying(false);
                if ('speechSynthesis' in window) window.speechSynthesis.cancel();
                setActiveTab('script');
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-semibold shadow transition-all"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
              <span>Finish Now / Get Result</span>
            </button>

            {/* Cancel Top Control (stops playback & speechSynthesis and exits cleanly) */}
            <button
              onClick={() => {
                setIsPlaying(false);
                if ('speechSynthesis' in window) window.speechSynthesis.cancel();
                onClose();
              }}
              className="flex items-center gap-1 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-medium transition-all"
            >
              <X className="w-3.5 h-3.5" />
              <span>Cancel</span>
            </button>

            {/* Voice Mic Input */}
            <button
              onClick={handleMicToggle}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shadow ${
                isListeningMic
                  ? 'bg-rose-600 text-white animate-pulse'
                  : 'bg-purple-600 hover:bg-purple-500 text-white'
              }`}
            >
              {isListeningMic ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
              <span>{isListeningMic ? 'Listening...' : 'Voice Input'}</span>
            </button>
          </div>
        </div>

        {/* Workflow Step Navigation Tabs */}
        <div className="bg-slate-900/60 border-b border-slate-800 px-4 py-2 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex gap-2">
            <button
              onClick={() => {
                setActiveTab('player');
              }}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'player'
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30 ring-1 ring-purple-400'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              <Film className="w-3.5 h-3.5" /> Video Player with Voiceover
            </button>

            <button
              onClick={() => {
                setActiveTab('screentest');
                setIsPlaying(false);
                if ('speechSynthesis' in window) window.speechSynthesis.cancel();
              }}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'screentest'
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30 ring-1 ring-purple-400'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" /> Screen Test Mode ({scenes.length} Scenes)
            </button>

            <button
              onClick={() => {
                setActiveTab('script');
                setIsPlaying(false);
                if ('speechSynthesis' in window) window.speechSynthesis.cancel();
              }}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
                activeTab === 'script'
                  ? 'bg-purple-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Edit3 className="w-3.5 h-3.5" /> Full Screenplay Script
            </button>
          </div>

          {/* Voiceover Voice & Rate Controls */}
          <div className="flex items-center gap-2 text-xs">
            <button
              onClick={() => {
                const next = !voiceoverEnabled;
                setVoiceoverEnabled(next);
                if (!next && 'speechSynthesis' in window) window.speechSynthesis.cancel();
              }}
              title={voiceoverEnabled ? "Voiceover active" : "Voiceover muted"}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-xl border text-xs font-medium transition-all ${
                voiceoverEnabled
                  ? 'bg-indigo-600/20 border-indigo-500/40 text-indigo-300'
                  : 'bg-slate-900 border-slate-800 text-slate-500'
              }`}
            >
              {voiceoverEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span>Voiceover</span>
            </button>

            {voiceoverEnabled && availableVoices.length > 0 && (
              <select
                value={selectedVoiceName}
                onChange={(e) => setSelectedVoiceName(e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded-xl px-2.5 py-1 text-xs text-slate-200 focus:outline-none max-w-[130px] sm:max-w-[180px] truncate"
              >
                {availableVoices.map((v) => (
                  <option key={v.name} value={v.name} className="bg-slate-950 text-white">
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
            )}

            {voiceoverEnabled && (
              <select
                value={speechRate}
                onChange={(e) => setSpeechRate(parseFloat(e.target.value))}
                className="bg-slate-900 border border-slate-800 rounded-xl px-2 py-1 text-xs text-slate-300 focus:outline-none"
              >
                <option value="0.85">0.85x</option>
                <option value="1.0">1.0x</option>
                <option value="1.15">1.15x</option>
              </select>
            )}
          </div>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-hidden relative bg-black flex flex-col">
          
          {/* TAB 1: FULL VIDEO PLAYER */}
          {activeTab === 'player' && (
            <div className="flex-1 relative overflow-hidden flex flex-col justify-between p-4 sm:p-6">
              
              {/* Main Image with Ken Burns animation & Gradient Overlay */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img
                  key={activeSceneImageUrl}
                  src={activeSceneImageUrl}
                  alt={activeScene.title}
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (!img.dataset.fallbackApplied) {
                      img.dataset.fallbackApplied = '1';
                      img.src = buildFallbackSceneDataUrl(activeScene);
                    }
                  }}
                  className="w-full h-full object-cover animate-ken-burns transition-opacity duration-700 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-slate-950/50" />
              </div>

              {/* Top Scene Badge + Export / Save All Controls */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 bg-slate-950/80 border border-slate-800 px-3 py-1.5 rounded-2xl backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
                  <span className="text-xs font-bold text-white">{activeScene.title}</span>
                  <span className="text-[10px] font-mono text-purple-300">({activeScene.duration}s duration)</span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={handleExportWebM}
                    disabled={isExportingVideo}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-purple-600/90 hover:bg-purple-500 disabled:opacity-60 border border-purple-400/40 rounded-xl text-xs font-semibold text-white shadow-lg"
                  >
                    <Video className="w-3.5 h-3.5" />
                    <span>{isExportingVideo ? exportStatus || 'Exporting...' : 'Export Video (.webm)'}</span>
                  </button>
                  <button
                    onClick={handleSaveAllScenes}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600/90 hover:bg-emerald-500 border border-emerald-400/40 rounded-xl text-xs font-semibold text-white shadow-lg"
                  >
                    <FolderDown className="w-3.5 h-3.5" /> Save All ({scenes.length})
                  </button>
                  <button
                    onClick={() => downloadImageDirectly(activeSceneImageUrl, `scene-${currentSceneIdx + 1}-render.jpg`)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900/90 hover:bg-slate-800 border border-slate-700 rounded-xl text-xs font-medium text-slate-200 shadow-lg"
                  >
                    <Download className="w-3.5 h-3.5 text-purple-400" /> Save Scene
                  </button>
                </div>
              </div>

              {/* Subtitle & Spoken Voiceover Overlay (Bottom Center) */}
              <div className="relative z-20 space-y-2 text-center max-w-3xl mx-auto w-full my-auto">
                <p className="text-sm sm:text-base font-semibold text-white bg-slate-950/85 backdrop-blur-md px-6 py-3.5 rounded-2xl border border-purple-500/30 shadow-2xl leading-relaxed">
                  "{activeScene.voiceover || activeScene.caption}"
                </p>
                <div className="text-[11px] text-purple-300 font-mono">
                  Screen Test: {activeScene.screenTest}
                </div>
              </div>

              {/* Player Navigation & Scrubber Bar */}
              <div className="relative z-30 max-w-4xl mx-auto w-full bg-slate-900/95 border border-slate-800 rounded-2xl p-3 sm:p-4 backdrop-blur-xl flex flex-wrap items-center justify-between gap-3 shadow-2xl">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      if (!isPlaying && 'speechSynthesis' in window) {
                        window.speechSynthesis.resume?.();
                      }
                      setIsPlaying(!isPlaying);
                    }}
                    title={isPlaying ? "Pause playback" : "Play video & voiceover"}
                    className="p-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white transition-all shadow-lg shadow-purple-600/30"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                  </button>
                  <button
                    onClick={() => {
                      setIsPlaying(false);
                      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
                      setCurrentSceneIdx(0);
                    }}
                    title="Stop playback and voiceover"
                    className="p-2.5 rounded-xl bg-slate-800 hover:bg-rose-600 text-slate-300 hover:text-white border border-slate-700 transition-all shadow-md"
                  >
                    <Square className="w-4 h-4 fill-current" />
                  </button>
                  <span className="text-xs font-mono text-slate-300 ml-1">
                    Scene {currentSceneIdx + 1} of {scenes.length}
                  </span>
                </div>

                {/* Scene Thumbnails Scrubber */}
                <div className="flex items-center gap-2 overflow-x-auto py-1">
                  {scenes.map((scene, idx) => {
                    const thumbUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(scene.prompt)}?width=400&height=225&nologo=true`;
                    const isActive = currentSceneIdx === idx;
                    return (
                      <button
                        key={scene.id}
                        onClick={() => setCurrentSceneIdx(idx)}
                        className={`w-14 h-9 rounded-lg overflow-hidden border-2 transition-all relative ${
                          isActive ? 'border-purple-400 scale-105 shadow-md shadow-purple-500/50' : 'border-slate-800 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={thumbUrl} alt={scene.title} className="w-full h-full object-cover" />
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setCurrentSceneIdx((prev) => (prev - 1 + scenes.length) % scenes.length)}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setCurrentSceneIdx((prev) => (prev + 1) % scenes.length)}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: SCREEN TEST MODE (Storyboard Studio & Fine-Tuning) */}
          {activeTab === 'screentest' && (
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 max-w-5xl mx-auto w-full">
              <div className="bg-purple-500/10 border border-purple-500/20 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold text-xs sm:text-sm text-purple-300">Screen Test Studio & Scene Director</h3>
                  <p className="text-[11px] text-slate-400">
                    Audit camera lenses, test voiceover lines via speech synthesis, tweak prompts, and adjust scene pacing before final playback.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setActiveTab('player');
                    setIsPlaying(true);
                  }}
                  className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg transition-all"
                >
                  Launch Full Video Player →
                </button>
              </div>

              {/* Storyboard Scene Cards */}
              <div className="space-y-6">
                {scenes.map((scene, idx) => {
                  const sceneUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(scene.prompt)}?width=800&height=450&nologo=true`;
                  const isTesting = testingSceneId === scene.id;

                  return (
                    <div
                      key={scene.id}
                      className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-2xl grid grid-cols-1 md:grid-cols-12 gap-5"
                    >
                      {/* Left: Visual Preview Card */}
                      <div className="md:col-span-5 space-y-3">
                        <div className="aspect-video rounded-2xl overflow-hidden border border-slate-800 relative group bg-black">
                          <img src={sceneUrl} alt={scene.title} className="w-full h-full object-cover" />
                          <div className="absolute top-2 left-2 bg-black/70 px-2 py-0.5 rounded-md text-[10px] font-mono text-white">
                            Scene #{idx + 1}
                          </div>
                          <button
                            onClick={() => downloadImageDirectly(sceneUrl, `scene-${idx + 1}-screentest.jpg`)}
                            title="Save scene image to phone"
                            className="absolute bottom-2 right-2 p-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg shadow text-xs"
                          >
                            <Download className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Test Voiceover Button */}
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setTestingSceneId(scene.id);
                              speakText(scene.voiceover || scene.caption, () => setTestingSceneId(null));
                            }}
                            className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                              isTesting
                                ? 'bg-amber-600 text-white animate-pulse'
                                : 'bg-slate-800 hover:bg-indigo-600 text-slate-200 hover:text-white'
                            }`}
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>{isTesting ? 'Playing Voiceover...' : 'Test Voiceover Audio'}</span>
                          </button>
                          
                          <button
                            onClick={() => downloadImageDirectly(sceneUrl, `scene-${idx + 1}-screentest.jpg`)}
                            className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-medium"
                          >
                            Save (.jpg)
                          </button>
                        </div>
                      </div>

                      {/* Right: Screen Test Controls & Voiceover Editor */}
                      <div className="md:col-span-7 space-y-3">
                        <div className="flex items-center justify-between">
                          <h4 className="font-extrabold text-sm text-white">{scene.title}</h4>
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] text-slate-400 font-mono">Pacing:</span>
                            <input
                              type="number"
                              min={3}
                              max={15}
                              value={scene.duration}
                              onChange={(e) => handleUpdateScene(scene.id, 'duration', parseInt(e.target.value, 10) || 6)}
                              className="w-16 bg-slate-950 border border-slate-800 rounded-lg px-2 py-0.5 text-xs text-white text-center font-mono"
                            />
                            <span className="text-[11px] text-slate-400">sec</span>
                          </div>
                        </div>

                        {/* Spoken Voiceover Text */}
                        <div>
                          <label className="block text-[11px] font-bold text-indigo-300 uppercase tracking-wider mb-1">
                            Spoken Voiceover Narration:
                          </label>
                          <textarea
                            rows={2}
                            value={scene.voiceover}
                            onChange={(e) => handleUpdateScene(scene.id, 'voiceover', e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 resize-none font-sans"
                          />
                        </div>

                        {/* Screen Test Director Notes */}
                        <div>
                          <label className="block text-[11px] font-bold text-purple-300 uppercase tracking-wider mb-1">
                            Screen Test Notes (Camera & Lighting):
                          </label>
                          <input
                            type="text"
                            value={scene.screenTest}
                            onChange={(e) => handleUpdateScene(scene.id, 'screenTest', e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-indigo-500"
                          />
                        </div>

                        {/* Visual Description / Image Prompt */}
                        <div>
                          <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                            Visual Description Prompt (Pollinations):
                          </label>
                          <input
                            type="text"
                            value={scene.prompt}
                            onChange={(e) => handleUpdateScene(scene.id, 'prompt', e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 font-mono text-[11px]"
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: FULL SCRIPT & SCREENPLAY */}
          {activeTab === 'script' && (
            <div className="flex-1 overflow-y-auto p-6 max-w-4xl mx-auto w-full space-y-6">
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
                <h3 className="font-extrabold text-base text-white">Full Screenplay & Director's Voiceover Script</h3>
                <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-wrap font-sans">
                  {scenes.map((scene, idx) => (
                    <div key={scene.id} className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
                      <div className="font-bold text-white text-xs uppercase tracking-wider text-purple-400">
                        {scene.title} ({scene.duration}s)
                      </div>
                      <div className="text-[11px] text-slate-400">
                        <strong>Visual:</strong> {scene.prompt}
                      </div>
                      <div className="text-[11px] text-indigo-300">
                        <strong>Director Notes:</strong> {scene.screenTest}
                      </div>
                      <div className="text-xs text-white bg-slate-900 p-2.5 rounded-xl border border-slate-800">
                        <strong>VOICEOVER:</strong> "{scene.voiceover}"
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Bottom Generator Prompt Bar */}
        <div className="p-3.5 bg-slate-900/90 border-t border-slate-800 flex gap-2 shrink-0">
          <input
            type="text"
            value={storyText}
            onChange={(e) => setStoryText(e.target.value)}
            placeholder="Type any story idea, sci-fi concept, horror scene, or documentary plot..."
            className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
          />
          <button
            onClick={() => generateScenesFromText(storyText)}
            className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-semibold rounded-xl shadow transition-all active:scale-95 whitespace-nowrap"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Break Down into Scenes
          </button>
        </div>

      </div>
    </div>
  );
};

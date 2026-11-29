import React, { useRef, useEffect, useState } from 'react';
import { Agent } from '../data/agents';
import { CATEGORIES_150, CategoryItem, OutputMode, detectOutputMode, isStrictWebsiteBuildIntent, detectCategoryAndDepartment } from '../data/categories';
import { ComplexityMode, ComplexityConfig } from '../data/complexity';
import {
  Play, Pause, Square, Sparkles, Send, RefreshCw, Terminal, AlertCircle,
  MessageSquarePlus, Clock, Search, Mic, MicOff, Film, Globe, HelpCircle, FileText,
  Sliders, Zap, Cpu, X, CheckCircle2, BookOpen
} from 'lucide-react';
import { StoryVideoPlayer } from './StoryVideoPlayer';
import { Language } from '../data/translations';
import { getSpeechRecognitionLang } from '../utils/storyVideoExport';

import { DiscussionMessage } from '../types/session';
export type { DiscussionMessage };

interface AgentFeedProps {
  prompt: string;
  setPrompt: (p: string) => void;
  outputMode: OutputMode;
  setOutputMode: (mode: OutputMode) => void;
  selectedCategoryName?: string;
  onCategorySelect?: (categoryName: string) => void;
  complexityMode: ComplexityMode;
  setComplexityMode: (m: ComplexityMode) => void;
  maxCapSeconds: number;
  setMaxCapSeconds: (s: number) => void;
  detectedConfig: ComplexityConfig;
  isRunning: boolean;
  isPaused: boolean;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onStopAndBuild: () => void;
  onCancel?: () => void;
  history: DiscussionMessage[];
  activeAgentId: number | null;
  error: string | null;
  onRetry: () => void;
  hasStarted: boolean;
  hasFinalOutput?: boolean;
  onOpenLivePreview?: () => void;
  onOpenLiveClass?: () => void;
  language?: Language;
  t: Record<string, string>;
  onIntervention: (text: string) => void;
  onFollowUp?: (text: string) => Promise<void> | void;
  isCooldown: boolean;
  cooldownTimer: number;
}

export const AgentFeed: React.FC<AgentFeedProps> = ({
  prompt,
  setPrompt,
  outputMode,
  setOutputMode,
  selectedCategoryName = 'General',
  onCategorySelect,
  complexityMode,
  setComplexityMode,
  maxCapSeconds,
  setMaxCapSeconds,
  detectedConfig,
  isRunning,
  isPaused,
  onStart,
  onPause,
  onResume,
  onStopAndBuild,
  onCancel,
  history,
  activeAgentId,
  error,
  onRetry,
  hasStarted,
  hasFinalOutput = false,
  onOpenLivePreview,
  onOpenLiveClass,
  language = 'en',
  t,
  onIntervention,
  onFollowUp,
  isCooldown,
  cooldownTimer,
}) => {
  const feedEndRef = useRef<HTMLDivElement>(null);
  const [interventionText, setInterventionText] = useState('');
  const [categorySearch, setCategorySearch] = useState('');
  const [selectedCategoryTab, setSelectedCategoryTab] = useState<string>('All');
  const [isStoryPlayerOpen, setIsStoryPlayerOpen] = useState(false);
  const [isListeningMic, setIsListeningMic] = useState(false);

  useEffect(() => {
    feedEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleInterventionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = interventionText.trim();
    if (!text) return;
    setInterventionText('');
    if (!isRunning && onFollowUp) {
      onFollowUp(text);
    } else {
      onIntervention(text);
    }
  };

  const handleMicVoiceInput = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Speech recognition is not supported in this browser. Please type your prompt.');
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
      setPrompt(speechText);
      if (speechText.trim()) {
        const routed = detectCategoryAndDepartment(speechText);
        setOutputMode(routed.outputMode);
        setSelectedCategoryTab(routed.categoryTab);
        if (onCategorySelect) onCategorySelect(routed.categoryName);
      }
      setIsListeningMic(false);
    };

    recognition.start();
  };

  const categoryTabs: { id: string; label: string }[] = [
    { id: 'All', label: `All (${CATEGORIES_150.length})` },
    { id: 'English & Languages', label: 'English & Languages' },
    { id: 'Market-First Inventions', label: 'Market-First Inventions' },
    { id: 'School & Education', label: 'School & Education' },
    { id: 'Websites & Games', label: 'Web & Gaming' },
    { id: 'House & Land', label: 'House & Land/Plot' },
    { id: 'Agri, Electronics & DIY', label: 'Agri, Electronics & DIY' },
    { id: 'Health, Social & Life', label: 'Health, Social & Life' },
    { id: 'Business & Finance', label: 'Business & Finance' },
    { id: 'Stories & Media', label: 'Stories & Media' },
  ];

  const handleTabSelect = (tabId: string) => {
    setSelectedCategoryTab(tabId);
    // If user clicks/focuses a specific category tab while a search string hides all items in that tab, clear search so items under that tab immediately appear
    if (categorySearch.trim()) {
      const q = categorySearch.trim().toLowerCase();
      const wouldHaveMatches = CATEGORIES_150.some((item) => {
        const matchesTab = tabId === 'All' || item.category === tabId;
        const matchesQ =
          item.name.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.prompt.toLowerCase().includes(q);
        return matchesTab && matchesQ;
      });
      if (!wouldHaveMatches) setCategorySearch('');
    }
  };

  const filteredCategories = CATEGORIES_150.filter((item) => {
    const matchesTab = selectedCategoryTab === 'All' || item.category === selectedCategoryTab;
    const q = categorySearch.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.prompt.toLowerCase().includes(q);
    return matchesTab && matchesSearch;
  });

  return (
    <div className="flex-1 flex flex-col min-h-0 w-full bg-slate-900/60 overflow-hidden font-sans">
      {/* Top Bar Controls */}
      <div className="p-3 sm:p-4 border-b border-slate-800 bg-slate-950/70 backdrop-blur-md flex flex-wrap items-center justify-between gap-2.5 sm:gap-4 shrink-0">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-indigo-500 animate-pulse shrink-0"></span>
            <h1 className="text-sm sm:text-base font-bold text-white tracking-wide whitespace-nowrap truncate">{t.appName}</h1>
          </div>
          <span className="text-xs text-slate-400 hidden lg:inline truncate">| {t.tagline}</span>
        </div>

        {/* Action Controls, Live Touch Class & Story Video Player Trigger */}
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          {onOpenLiveClass && (
            <button
              onClick={onOpenLiveClass}
              className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold text-xs shadow-lg shadow-emerald-600/25 transition-all"
            >
              <BookOpen className="w-4 h-4 shrink-0" /> <span>{t.liveTouchClass || 'Live Touch Class (Step 1)'}</span>
            </button>
          )}

          <button
            onClick={() => setIsStoryPlayerOpen(true)}
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white font-semibold text-xs shadow-lg shadow-purple-600/30 transition-all"
          >
            <Film className="w-4 h-4 shrink-0" /> <span>Story Player</span>
          </button>

          {!hasStarted && !isRunning && (
            <button
              onClick={onStart}
              disabled={!prompt.trim()}
              className="flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold text-xs shadow-lg shadow-indigo-600/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <Play className="w-4 h-4 fill-current shrink-0" /> <span>{t.startTeam}</span>
            </button>
          )}

          {isRunning && !isPaused && (
            <button
              onClick={onPause}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-600/90 hover:bg-amber-600 text-white font-medium text-xs shadow-lg shadow-amber-600/20 transition-all"
            >
              <Pause className="w-4 h-4" /> {t.pause}
            </button>
          )}

          {isRunning && isPaused && (
            <button
              onClick={onResume}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs shadow-lg shadow-emerald-600/20 transition-all"
            >
              <Play className="w-4 h-4 fill-current" /> {t.resume}
            </button>
          )}

          {hasFinalOutput && onOpenLivePreview && (
            <button
              onClick={onOpenLivePreview}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-lg shadow-emerald-600/20 transition-all"
            >
              <Sparkles className="w-3.5 h-3.5" /> Open Live Preview / Result
            </button>
          )}

          {isRunning && (
            <button
              onClick={onStopAndBuild}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs shadow-lg shadow-rose-600/30 transition-all animate-pulse"
            >
              <Square className="w-4 h-4 fill-current" /> Finish Now / Get Result
            </button>
          )}

          {hasStarted && onCancel && (
            <button
              onClick={onCancel}
              title="Cancel and return cleanly"
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-medium transition-all"
            >
              <X className="w-4 h-4" /> Cancel
            </button>
          )}
        </div>
      </div>

      {/* Cooldown Banner */}
      {isCooldown && (
        <div className="bg-amber-950/60 border-b border-amber-500/30 px-4 py-3 flex items-center justify-between text-amber-300 text-xs shrink-0">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 animate-spin" />
            <span>{t.cooldownNotice} ({cooldownTimer}s remaining)</span>
          </div>
        </div>
      )}

      {/* Prompt Input Section & 150+ Categories Grid (Shown before start) */}
      {!hasStarted && (
        <div className="flex-1 min-h-0 p-3 sm:p-6 bg-slate-950/40 space-y-4 sm:space-y-5 overflow-y-auto w-full">
          <div className="max-w-5xl mx-auto space-y-4 w-full">
            
            {/* Dynamic Output Mode Selector Chips */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-400">Output Mode:</span>
              <button
                onClick={() => setOutputMode('website')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  outputMode === 'website'
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 ring-1 ring-indigo-400'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                <Globe className="w-3.5 h-3.5" /> 🌐 Website & Code
              </button>
              <button
                onClick={() => setOutputMode('doubt')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  outputMode === 'doubt'
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 ring-1 ring-indigo-400'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                <HelpCircle className="w-3.5 h-3.5" /> 🔍 Doubt & Search Answers
              </button>
              <button
                onClick={() => setOutputMode('story_video')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  outputMode === 'story_video'
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30 ring-1 ring-purple-400'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                <Film className="w-3.5 h-3.5" /> 🎬 Voice Story & Video
              </button>
              <button
                onClick={() => setOutputMode('plan_creative')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  outputMode === 'plan_creative'
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 ring-1 ring-indigo-400'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                <FileText className="w-3.5 h-3.5" /> 📋 Plan, Work & Ideas
              </button>
              <button
                onClick={() => setOutputMode('language_class')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  outputMode === 'language_class'
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30 ring-1 ring-emerald-400'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" /> 📚 Language & Step-1 Class
              </button>
            </div>

            {/* Smart Adaptive Timing & Complexity Speed Selector */}
            <div className="bg-slate-900/80 border border-slate-800/90 rounded-2xl p-3.5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-indigo-400" />
                  Speed & Discussion Duration (Adaptive by Question Size):
                </span>
                <span className="text-[11px] font-mono text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-md">
                  Active: {detectedConfig.badge} (~{detectedConfig.estimatedTime})
                </span>
              </div>

              {/* Mode Buttons */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setComplexityMode('auto')}
                  className={`p-2 rounded-xl text-left border transition-all ${
                    complexityMode === 'auto'
                      ? 'bg-indigo-600/30 border-indigo-500 text-white ring-1 ring-indigo-400'
                      : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="font-bold flex items-center gap-1">⚡ Auto Adaptive</div>
                  <div className="text-[10px] text-slate-400 truncate">~1 min build · Fast Q&A</div>
                </button>

                <button
                  type="button"
                  onClick={() => setComplexityMode('quick')}
                  className={`p-2 rounded-xl text-left border transition-all ${
                    complexityMode === 'quick'
                      ? 'bg-indigo-600/30 border-indigo-500 text-white ring-1 ring-indigo-400'
                      : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="font-bold flex items-center gap-1">🚀 Quick (Seconds)</div>
                  <div className="text-[10px] text-slate-400 truncate">Crisp 10–25 sec response</div>
                </button>

                <button
                  type="button"
                  onClick={() => setComplexityMode('medium')}
                  className={`p-2 rounded-xl text-left border transition-all ${
                    complexityMode === 'medium'
                      ? 'bg-indigo-600/30 border-indigo-500 text-white ring-1 ring-indigo-400'
                      : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="font-bold flex items-center gap-1">⚡ Round-Table (~1 min)</div>
                  <div className="text-[10px] text-slate-400 truncate">10–25 experts + Live Code</div>
                </button>

                <button
                  type="button"
                  onClick={() => setComplexityMode('deep')}
                  className={`p-2 rounded-xl text-left border transition-all ${
                    complexityMode === 'deep'
                      ? 'bg-purple-600/30 border-purple-500 text-white ring-1 ring-purple-400'
                      : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="font-bold flex items-center gap-1">🌌 Deep Panel (2–5 min)</div>
                  <div className="text-[10px] text-slate-400 truncate">25-seat round table / 80 R&D</div>
                </button>
              </div>

              {/* Time Cap Options (Visible when Deep or Medium is active) */}
              {(complexityMode === 'deep' || detectedConfig.mode === 'deep' || complexityMode === 'medium') && (
                <div className="flex flex-wrap items-center justify-between pt-1 border-t border-slate-800/80 gap-2 text-xs">
                  <span className="text-[11px] text-slate-400">
                    Maximum Time Cap (auto-compiles deliverable at cap):
                  </span>
                  <div className="flex gap-1.5 font-mono">
                    {[
                      { sec: 300, label: '5 Min' },
                      { sec: 480, label: '8 Min' },
                      { sec: 600, label: '10 Min' },
                    ].map((opt) => (
                      <button
                        key={opt.sec}
                        type="button"
                        onClick={() => setMaxCapSeconds(opt.sec)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all ${
                          maxCapSeconds === opt.sec
                            ? 'bg-indigo-600 text-white border-indigo-400 shadow'
                            : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Input Box with Voice Mic Button */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <label className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-indigo-400" /> Ask ANY A-to-Z topic: Market-first products, School studies, Land/Place checks, Websites, Games, or Stories:
                  </label>
                  {selectedCategoryName && selectedCategoryName !== 'General' && (
                    <span className="text-[11px] font-semibold text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 rounded-lg flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Topic: {selectedCategoryName}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const surpriseIdeas: { prompt: string; mode: OutputMode; category: string }[] = [
                      {
                        prompt: 'Design a market-first zero-electricity lunchbox liner using bio-based Phase Change Materials that keeps food cool for 8 hours without ice packs, including safe material checks, prototype test plan, and market viability.',
                        mode: 'doubt',
                        category: 'Off-Grid PCM Lunch Chiller',
                      },
                      {
                        prompt: 'Design a market-first heat-reflective outerwear raincoat without electricity, batteries, or pumps using safe, non-penetrating passive cooling materials and step-by-step build/test instructions.',
                        mode: 'doubt',
                        category: 'Passive Cooling Raincoat',
                      },
                      {
                        prompt: 'Design a safe, award-winning school science fair working model (smart rainwater turbine or hydraulic bridge) with low-cost materials, step-by-step assembly, and viva Q&A.',
                        mode: 'plan_creative',
                        category: 'School Science Fair Model',
                      },
                      {
                        prompt: 'Perform a complete land & plot suitability verification checklist: soil bearing capacity, flood/drainage risk, road width, sun orientation, water table, and legal title checks before buying residential land.',
                        mode: 'doubt',
                        category: 'Land & Plot Suitability Check',
                      },
                      {
                        prompt: 'Design a safe low-voltage capacitive soil moisture monitor using Arduino/ESP32 with wiring diagram, corrosion protection, and garden suitability guide.',
                        mode: 'doubt',
                        category: 'Arduino Moisture Sensor DIY',
                      },
                      {
                        prompt: 'Build a playable HTML5 Space Shooter arcade browser game with score counter, enemy waves, and touch controls.',
                        mode: 'website',
                        category: 'Space Shooter Game',
                      },
                      {
                        prompt: 'Write a gripping 3-scene sci-fi story about a coastal diver discovering an ancient luminescent archive beneath the sea.',
                        mode: 'story_video',
                        category: 'Sci-Fi Discovery Story',
                      },
                    ];
                    const pick = surpriseIdeas[Math.floor(Math.random() * surpriseIdeas.length)];
                    setPrompt(pick.prompt);
                    setOutputMode(pick.mode);
                    if (onCategorySelect) onCategorySelect(pick.category);
                  }}
                  className="flex items-center gap-1.5 px-3 py-1 bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/30 text-indigo-300 rounded-xl text-xs font-semibold transition-all shadow-sm"
                >
                  <Sparkles className="w-3 h-3 text-amber-300" />
                  <span>Auto-Unseen Idea (Surprise Me)</span>
                </button>
              </div>
              <div className="relative">
                <textarea
                  rows={3}
                  value={prompt}
                  onChange={(e) => {
                    const val = e.target.value;
                    setPrompt(val);
                    if (val.trim().length >= 3) {
                      const routed = detectCategoryAndDepartment(val);
                      setOutputMode(routed.outputMode);
                      setSelectedCategoryTab(routed.categoryTab);
                      if (onCategorySelect) onCategorySelect(routed.categoryName);
                    } else if (!val.trim()) {
                      if (onCategorySelect) onCategorySelect('General');
                    }
                  }}
                  placeholder={t.promptPlaceholder}
                  className="w-full bg-slate-900 border border-slate-700/80 rounded-2xl p-4 pr-24 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors shadow-inner resize-none font-sans"
                />
                
                {/* Voice Mic and Send buttons inside input */}
                <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleMicVoiceInput}
                    title="Speak into microphone"
                    className={`p-2.5 rounded-xl transition-all shadow-md ${
                      isListeningMic
                        ? 'bg-rose-600 text-white animate-pulse shadow-rose-600/50'
                        : 'bg-slate-800 hover:bg-slate-700 text-indigo-300'
                    }`}
                  >
                    {isListeningMic ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  </button>

                  <button
                    onClick={onStart}
                    disabled={!prompt.trim()}
                    title="Start Voli Team"
                    className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white disabled:opacity-40 disabled:cursor-not-allowed shadow-md transition-all"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* 150+ A-to-Z Categories Explorer Grid */}
            <div className="space-y-3 pt-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Explore {CATEGORIES_150.length} A-to-Z Topics & Specialized Categories ({filteredCategories.length} shown):
                </span>
                <div className="relative w-full sm:w-80">
                  <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Search 170+ topics (English, coding step 1, invention, plot, game)..."
                    value={categorySearch}
                    onChange={(e) => setCategorySearch(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-8 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                  {categorySearch && (
                    <button
                      type="button"
                      onClick={() => setCategorySearch('')}
                      title="Clear search"
                      className="absolute right-2.5 top-2 text-slate-400 hover:text-white"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Category Group Tabs (click or focus immediately renders sub-categories) */}
              <div className="flex gap-1.5 overflow-x-auto pb-1 text-xs scrollbar-none">
                {categoryTabs.map((tab) => {
                  const count =
                    tab.id === 'All'
                      ? CATEGORIES_150.length
                      : CATEGORIES_150.filter((c) => c.category === tab.id).length;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => handleTabSelect(tab.id)}
                      onFocus={() => handleTabSelect(tab.id)}
                      className={`px-3 py-1.5 rounded-xl whitespace-nowrap font-medium text-xs transition-colors flex items-center gap-1.5 ${
                        selectedCategoryTab === tab.id
                          ? 'bg-indigo-600 text-white shadow'
                          : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                      }`}
                    >
                      <span>{tab.label}</span>
                      <span className="text-[10px] opacity-75">({count})</span>
                    </button>
                  );
                })}
              </div>

              {/* 150+ A-to-Z Category Clickable Chips */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 max-h-60 overflow-y-auto p-1.5 bg-slate-950/60 rounded-2xl border border-slate-800/80">
                {filteredCategories.length === 0 ? (
                  <div className="col-span-full py-6 text-center space-y-2 text-xs text-slate-400">
                    <p>No categories matched "{categorySearch}" inside {selectedCategoryTab}.</p>
                    <button
                      type="button"
                      onClick={() => {
                        setCategorySearch('');
                        setSelectedCategoryTab('All');
                      }}
                      className="px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold"
                    >
                      Show All {CATEGORIES_150.length} Categories
                    </button>
                  </div>
                ) : (
                  filteredCategories.map((item) => {
                    const categoryIcon =
                      item.outputMode === 'website'
                        ? '🌐'
                        : item.outputMode === 'doubt'
                        ? '🔍'
                        : item.outputMode === 'story_video'
                        ? '🎬'
                        : item.outputMode === 'language_class'
                        ? '📚'
                        : '📋';
                    const isSelected = selectedCategoryName === item.name;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setPrompt(item.prompt);
                          setOutputMode(item.outputMode);
                          if (onCategorySelect) onCategorySelect(item.name);
                        }}
                        className={`flex flex-col items-start p-2.5 rounded-xl border text-left transition-all group ${
                          isSelected
                            ? 'bg-indigo-950/80 border-indigo-400 ring-1 ring-indigo-500 shadow-lg'
                            : 'bg-slate-900/80 hover:bg-indigo-950/50 hover:border-indigo-500/50 border-slate-800/80'
                        }`}
                      >
                        <span className="text-base mb-1">{categoryIcon}</span>
                        <span className="font-semibold text-xs text-slate-200 group-hover:text-white truncate w-full">
                          {item.name}
                        </span>
                        <span className="text-[10px] text-slate-500 group-hover:text-indigo-400 mt-0.5 truncate w-full">
                          {item.category}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Transcript Feed Section (when debate is underway or finished) */}
      {hasStarted && (
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          <div className="max-w-4xl mx-auto space-y-4">
            {history.map((msg, idx) => (
              <div
                key={idx}
                className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-lg space-y-2 hover:border-slate-700 transition-colors"
              >
                <div className="flex items-center justify-between border-b border-slate-800/60 pb-2">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-7 h-7 rounded-lg bg-gradient-to-tr ${msg.color} flex items-center justify-center text-white text-xs font-bold shadow`}>
                      {msg.agentName.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-white">{msg.agentName}</h4>
                      <p className="text-[10px] text-indigo-400">{msg.role} • {msg.department}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">{msg.timestamp}</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">
                  {msg.content}
                </p>
              </div>
            ))}
            <div ref={feedEndRef} />
          </div>
        </div>
      )}

      {/* User Intervention / Follow-up Chat Bar */}
      {hasStarted && (
        <div className="p-3 bg-slate-950 border-t border-slate-800">
          <form onSubmit={handleInterventionSubmit} className="max-w-4xl mx-auto flex items-center gap-2">
            <input
              type="text"
              value={interventionText}
              onChange={(e) => setInterventionText(e.target.value)}
              placeholder={
                isRunning
                  ? 'Inject a new constraint, idea, or challenge to the 80 agents...'
                  : 'Ask a follow-up question or request changes to this project...'
              }
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
            <button
              type="submit"
              disabled={!interventionText.trim()}
              className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl disabled:opacity-40 transition-all whitespace-nowrap"
            >
              {isRunning ? 'Intervene' : 'Send Follow-Up'}
            </button>
          </form>
        </div>
      )}

      {/* Voice-to-Story Video Player Modal */}
      {isStoryPlayerOpen && (
        <StoryVideoPlayer
          initialStoryText={prompt}
          language={language}
          onClose={() => setIsStoryPlayerOpen(false)}
        />
      )}
    </div>
  );
};

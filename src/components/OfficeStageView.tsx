import React, { useMemo, useState } from 'react';
import { Agent } from '../data/agents';
import { ALL_7_DEPARTMENTS, OutputMode } from '../data/categories';
import { DiscussionMessage } from './AgentFeed';
import {
  parseMultiFileProjectOutput,
  buildCombinedWebsiteDocument,
} from '../utils/designVariants';
import {
  Play, Pause, Square, Clock, Grid, LayoutDashboard, Zap, CheckCircle2, X,
  MessageSquare, Code, Eye, Sparkles, Users, Columns
} from 'lucide-react';

interface OfficeStageViewProps {
  agents: Agent[];
  activeAgentId: number | null;
  agentStatuses: Record<number, 'waiting' | 'speaking' | 'done'>;
  history: DiscussionMessage[];
  isRunning: boolean;
  isPaused: boolean;
  onPause: () => void;
  onResume: () => void;
  onStopAndBuild: () => void;
  onCancel?: () => void;
  userPrompt: string;
  selectedCategory?: string;
  primaryDepartment?: string;
  outputMode?: OutputMode;
  liveCodeOutput?: string;
  hasFinalOutput?: boolean;
  onOpenLivePreview?: () => void;
  elapsedSeconds?: number;
  maxCapSeconds?: number;
  targetTurns?: number;
  complexityLabel?: string;
  t: Record<string, string>;
}

export const OfficeStageView: React.FC<OfficeStageViewProps> = ({
  agents,
  activeAgentId,
  agentStatuses,
  history,
  isRunning,
  isPaused,
  onPause,
  onResume,
  onStopAndBuild,
  onCancel,
  userPrompt,
  selectedCategory = 'App & Website Building',
  primaryDepartment = 'Tech & Web Builders',
  outputMode = 'website',
  liveCodeOutput = '',
  hasFinalOutput = false,
  onOpenLivePreview,
  elapsedSeconds = 0,
  maxCapSeconds = 30,
  targetTurns = 24,
  complexityLabel = '24 Specialists · 7 Depts Connected',
  t,
}) => {
  const [boardLayout, setBoardLayout] = useState<'roundtable' | 'clusters' | 'grid'>('roundtable');
  const [selectedDeptFilter, setSelectedDeptFilter] = useState<string>('All');
  const [livePaneView, setLivePaneView] = useState<'split' | 'preview' | 'code'>('split');
  const [selectedCodeFileIdx, setSelectedCodeFileIdx] = useState<number>(0);

  const latestMessage = history[history.length - 1];
  const activeAgent = agents.find((a) => a.id === activeAgentId) || agents[0];
  const prevMessage = history[history.length - 2];
  const prevAgent = agents.find((a) => a.name === prevMessage?.agentName) || agents[1] || agents[0];

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const remainingSeconds = Math.max(0, maxCapSeconds - elapsedSeconds);

  // Round-table active group: all 24 interconnected specialists spanning all 7 departments
  const roundTableSeats = useMemo(() => agents.slice(0, Math.min(24, Math.max(7, agents.length))), [agents]);
  const seatCount = roundTableSeats.length || 1;
  const activeSeatIdx = Math.max(
    0,
    roundTableSeats.findIndex((a) => a.id === activeAgent?.id)
  );
  const effectiveTarget = Math.max(1, Math.min(roundTableSeats.length, targetTurns));
  const connectedCount = useMemo(
    () =>
      roundTableSeats.filter((a) => agentStatuses[a.id] === 'done' || agentStatuses[a.id] === 'speaking').length,
    [roundTableSeats, agentStatuses]
  );
  const deptConnectionStats = useMemo(() => {
    return ALL_7_DEPARTMENTS.map((dept) => {
      const seated = roundTableSeats.filter((a) => a.department === dept);
      const activeOrDone = seated.filter(
        (a) => agentStatuses[a.id] === 'done' || agentStatuses[a.id] === 'speaking'
      ).length;
      const isSpeakingNow = seated.some((a) => a.id === activeAgentId);
      return { dept, total: seated.length, activeOrDone, isSpeakingNow };
    });
  }, [roundTableSeats, agentStatuses, activeAgentId]);
  const progressPercent = hasFinalOutput ? 100 : Math.min(100, Math.round((history.length / effectiveTarget) * 100));

  // Build stable starter preview below Round Table (never depends on elapsedSeconds/history ticks so iframe never flickers!)
  const safePromptShort = (userPrompt || 'Interactive Web Application').slice(0, 80);
  const progressiveWebsiteFallback = useMemo(() => {
    const safeTitleEsc = safePromptShort.replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const safeCatEsc = (selectedCategory || 'App Building').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return `\`\`\`html:index.html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${safeTitleEsc}</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen p-4 sm:p-6 font-sans">
  <div class="max-w-3xl mx-auto space-y-4">
    <header class="flex items-center justify-between border-b border-slate-800 pb-3">
      <div>
        <span class="text-[11px] uppercase tracking-wider text-emerald-400 font-bold">${safeCatEsc} · Instant Interactive Shell</span>
        <h1 class="text-lg sm:text-xl font-extrabold text-white mt-0.5">${safeTitleEsc}</h1>
      </div>
      <span id="statusPill" class="px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold">Ready</span>
    </header>
    <main class="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
      <p class="text-xs text-slate-300">Round-Table specialists are finalizing your full multi-file code. Test quick interactive actions below:</p>
      <div class="flex flex-wrap items-center gap-2">
        <button id="quickTestBtn" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold">Run Quick Action</button>
        <span id="quickCount" class="text-xs font-mono text-emerald-300">Actions: 0</span>
      </div>
    </main>
  </div>
  <script src="script.js"></script>
</body>
</html>
\`\`\`

\`\`\`css:styles.css
body { background: #020617; color: #f8fafc; margin: 0; }
\`\`\`

\`\`\`javascript:script.js
var btn = document.getElementById('quickTestBtn');
var cnt = document.getElementById('quickCount');
var hits = 0;
if (btn && cnt) {
  btn.addEventListener('click', function () {
    hits += 1;
    cnt.textContent = 'Actions: ' + hits;
  });
}
\`\`\``;
  }, [safePromptShort, selectedCategory, hasFinalOutput, history.length]);

  const effectiveLiveOutput = liveCodeOutput || (outputMode === 'website' ? progressiveWebsiteFallback : '');

  const parsedFiles = useMemo(() => {
    if (outputMode !== 'website' || !effectiveLiveOutput) return [];
    return parseMultiFileProjectOutput(effectiveLiveOutput);
  }, [outputMode, effectiveLiveOutput]);

  const activeCodeFile = parsedFiles[selectedCodeFileIdx] || parsedFiles[0];

  const livePreviewSrcDoc = useMemo(() => {
    if (outputMode !== 'website' || parsedFiles.length === 0) return '';
    const htmlFile = parsedFiles.find((f) => f.filename === 'index.html') || parsedFiles[0];
    const cssFile = parsedFiles.find((f) => f.filename === 'styles.css');
    const jsFile = parsedFiles.find((f) => f.filename === 'script.js');
    const extraJs = parsedFiles.filter((f) => f.language === 'javascript' && f.filename !== 'script.js');
    return buildCombinedWebsiteDocument(
      htmlFile?.content || '',
      cssFile?.content || '',
      jsFile?.content || '',
      0,
      extraJs
    );
  }, [outputMode, parsedFiles]);

  const departments = [
    'All',
    'Tech & Web Builders',
    'Invention & R&D',
    'Manufacturing & Sourcing',
    'Strategy & Finance',
    'Creative & Media',
    'First-Principles Panel',
    'Critics & Compilers',
  ];

  const filteredGridAgents = agents.filter(
    (a) => selectedDeptFilter === 'All' || a.department === selectedDeptFilter
  );

  const quarter = Math.ceil(agents.length / 4);
  const officeClusters = [
    {
      id: 'c1',
      title: `🎯 Primary Team: ${primaryDepartment}`,
      accent: 'border-indigo-500/30',
      textAccent: 'text-indigo-300',
      seats: agents.slice(0, quarter),
    },
    {
      id: 'c2',
      title: '💻 Tech, Web & Builders Cluster',
      accent: 'border-purple-500/30',
      textAccent: 'text-purple-300',
      seats: agents.slice(quarter, quarter * 2),
    },
    {
      id: 'c3',
      title: '🧭 Strategy, Planning & Audit',
      accent: 'border-emerald-500/30',
      textAccent: 'text-emerald-300',
      seats: agents.slice(quarter * 2, quarter * 3),
    },
    {
      id: 'c4',
      title: '🛡️ Media, QA & Critics Cluster',
      accent: 'border-amber-500/30',
      textAccent: 'text-amber-300',
      seats: agents.slice(quarter * 3),
    },
  ];

  const activeSeatAngle = (activeSeatIdx / seatCount) * Math.PI * 2 - Math.PI / 2;
  const activeSeatX = 50 + 40 * Math.cos(activeSeatAngle);
  const activeSeatY = 50 + 40 * Math.sin(activeSeatAngle);

  return (
    <div className="flex-1 min-h-0 w-full flex flex-col justify-between bg-slate-950 relative overflow-hidden select-none font-sans">
      {/* Subtle Studio Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(99,102,241,0.16)_0,transparent_70%)] pointer-events-none" />

      {/* Top Office Status & Category Bar */}
      <div className="p-2.5 sm:p-3.5 border-b border-slate-800 bg-slate-950/90 backdrop-blur-md flex flex-wrap items-center justify-between gap-2 z-30 shadow-lg shrink-0">
        <div className="flex items-center gap-2 flex-wrap min-w-0">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
          <h2 className="font-extrabold text-xs sm:text-sm text-white tracking-wide">
            {roundTableSeats.length} Specialists Round-Table
          </h2>
          <span className="text-[11px] font-semibold text-emerald-300">
            · {selectedCategory} ({primaryDepartment})
          </span>
          <span className="hidden md:inline text-[11px] text-indigo-300">
            · {complexityLabel}
          </span>
        </div>

        {/* Timer, View Toggle & Controls */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-xl text-[11px] font-mono">
            <Clock className="w-3.5 h-3.5 text-indigo-400" />
            <span className="text-white font-bold">{formatTime(elapsedSeconds)}</span>
            <span className="text-slate-600">/</span>
            <span className="text-amber-400">{formatTime(remainingSeconds)} left</span>
          </div>

          <div className="flex bg-slate-900 p-0.5 rounded-xl border border-slate-800 text-[11px]">
            <button
              onClick={() => setBoardLayout('roundtable')}
              className={`flex items-center gap-1 px-2 py-1 rounded-lg font-medium transition-all ${
                boardLayout === 'roundtable' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Users className="w-3 h-3" /> <span className="hidden sm:inline">Round Table ({roundTableSeats.length})</span>
            </button>
            <button
              onClick={() => setBoardLayout('clusters')}
              className={`flex items-center gap-1 px-2 py-1 rounded-lg font-medium transition-all ${
                boardLayout === 'clusters' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              <LayoutDashboard className="w-3 h-3" /> <span className="hidden sm:inline">All {agents.length}</span>
            </button>
            <button
              onClick={() => setBoardLayout('grid')}
              className={`flex items-center gap-1 px-2 py-1 rounded-lg font-medium transition-all ${
                boardLayout === 'grid' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Grid className="w-3 h-3" /> <span className="hidden sm:inline">Grid</span>
            </button>
          </div>

          {isRunning && !isPaused && (
            <button
              onClick={onPause}
              className="flex items-center gap-1 px-2.5 py-1.5 bg-amber-600/90 hover:bg-amber-600 text-white rounded-xl text-xs font-medium shadow"
            >
              <Pause className="w-3 h-3" /> {t.pause}
            </button>
          )}

          {isRunning && isPaused && (
            <button
              onClick={onResume}
              className="flex items-center gap-1 px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-medium shadow"
            >
              <Play className="w-3 h-3 fill-current" /> {t.resume}
            </button>
          )}

          {onCancel && (
            <button
              onClick={onCancel}
              className="flex items-center gap-1 px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-medium"
            >
              <X className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Cancel</span>
            </button>
          )}

          <button
            onClick={onStopAndBuild}
            className="flex items-center gap-1 px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-rose-600/30"
          >
            <Square className="w-3 h-3 fill-current" /> Finish Now
          </button>
        </div>
      </div>

      {/* Progress Line */}
      <div className="w-full bg-slate-900 h-1 shrink-0">
        <div
          className="bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 h-full transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* MAIN SCROLLABLE STAGE: TOP ROUND TABLE + BOTTOM LIVE CODING & LIVE PREVIEW */}
      {boardLayout === 'roundtable' ? (
        <div className="flex-1 min-h-0 overflow-y-auto p-3 sm:p-4 space-y-4 w-full">
          {/* 1. TOP: CIRCULAR ROUND-TABLE OFFICE DISCUSSION (10–25 SPECIALISTS) */}
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-4 items-center bg-slate-900/70 border border-slate-800 rounded-3xl p-3 sm:p-4 shadow-xl">
            {/* Left/Top: Circular Round-Table Ring */}
            <div className="lg:col-span-6 flex items-center justify-center">
              <div className="relative w-full max-w-[330px] sm:max-w-[370px] aspect-square mx-auto">
                {/* Round Table Surface Ring */}
                <div className="absolute inset-[17%] rounded-full border-2 border-indigo-500/30 bg-slate-950/90 shadow-inner flex flex-col items-center justify-center p-4 text-center z-10">
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr ${activeAgent?.color || 'from-indigo-600 to-violet-600'} flex items-center justify-center text-white font-extrabold text-base shadow-lg border border-indigo-300/60 mb-1.5`}>
                    {activeAgent?.name.charAt(0)}
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400">
                    ● Speaking Around Table
                  </span>
                  <h3 className="text-xs sm:text-sm font-bold text-white truncate max-w-full mt-0.5">
                    {activeAgent?.name}
                  </h3>
                  <p className="text-[10px] text-indigo-300 truncate max-w-full">
                    {activeAgent?.role}
                  </p>
                  <span className="text-[9px] text-slate-400 mt-1">
                    {roundTableSeats.length} Seated · Turn #{history.length}
                  </span>
                </div>

                {/* 24-Seat x 7-Department Interconnected SVG Network Mesh */}
                <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full pointer-events-none z-0">
                  {roundTableSeats.map((seat, idx) => {
                    const ang1 = (idx / seatCount) * Math.PI * 2 - Math.PI / 2;
                    const x1 = 50 + 40 * Math.cos(ang1);
                    const y1 = 50 + 40 * Math.sin(ang1);
                    const nextIdx = (idx + 1) % seatCount;
                    const ang2 = (nextIdx / seatCount) * Math.PI * 2 - Math.PI / 2;
                    const x2 = 50 + 40 * Math.cos(ang2);
                    const y2 = 50 + 40 * Math.sin(ang2);
                    const st = agentStatuses[seat.id] || 'waiting';
                    const isLinked = st === 'done' || st === 'speaking';
                    return (
                      <g key={`net-${seat.id}`}>
                        <line
                          x1={x1}
                          y1={y1}
                          x2={x2}
                          y2={y2}
                          stroke={isLinked ? '#34d399' : '#334155'}
                          strokeOpacity={isLinked ? 0.45 : 0.25}
                          strokeWidth={isLinked ? '0.55' : '0.35'}
                        />
                        {isLinked && (
                          <line
                            x1={x1}
                            y1={y1}
                            x2="50"
                            y2="50"
                            stroke="#10b981"
                            strokeOpacity="0.4"
                            strokeWidth="0.45"
                          />
                        )}
                      </g>
                    );
                  })}
                  <line
                    x1={activeSeatX}
                    y1={activeSeatY}
                    x2="50"
                    y2="50"
                    stroke="#818cf8"
                    strokeWidth="0.95"
                    strokeDasharray="2.5 2"
                    className="animate-pulse"
                  />
                </svg>

                {/* Circular Seats */}
                {roundTableSeats.map((agent, idx) => {
                  const angle = (idx / seatCount) * Math.PI * 2 - Math.PI / 2;
                  const x = 50 + 40 * Math.cos(angle);
                  const y = 50 + 40 * Math.sin(angle);
                  const isSpeaking = agent.id === activeAgent?.id;
                  const status = agentStatuses[agent.id] || 'waiting';

                  return (
                    <div
                      key={agent.id}
                      style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}
                      title={`${agent.name} — ${agent.role} (${agent.department})`}
                      className={`absolute z-20 flex flex-col items-center transition-all duration-300 ${
                        isSpeaking ? 'scale-125 z-30' : ''
                      }`}
                    >
                      <div
                        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-gradient-to-tr ${agent.color} flex items-center justify-center text-white text-[10px] font-bold shadow-md border ${
                          isSpeaking
                            ? 'border-amber-300 ring-2 ring-indigo-400 shadow-indigo-500/60'
                            : status === 'done'
                            ? 'border-emerald-400/70 opacity-95'
                            : 'border-slate-700 opacity-80'
                        }`}
                      >
                        {agent.name.charAt(0)}
                      </div>
                      <span
                        className={`text-[8px] sm:text-[9px] font-medium px-1 rounded mt-0.5 max-w-[54px] truncate ${
                          isSpeaking ? 'bg-indigo-600 text-white font-bold' : 'text-slate-300 bg-slate-950/80'
                        }`}
                      >
                        {agent.name.split(' ')[0]}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Live Round-Table Topic & Back-and-Forth Discussion Feed */}
            <div className="lg:col-span-6 flex flex-col gap-3 min-w-0">
              <div className="bg-slate-950/90 border border-indigo-500/30 rounded-2xl p-3.5 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-indigo-300 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                    Auto-Routed Category: {selectedCategory}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">
                    Lead Team: {primaryDepartment}
                  </span>
                </div>
                <p className="text-xs text-slate-300 font-medium truncate">
                  Prompt: "{userPrompt}"
                </p>
                <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1.5">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="font-bold text-white">{activeAgent?.name} · {activeAgent?.role}</span>
                    <span className="text-purple-300">Partner: {prevAgent?.name}</span>
                  </div>
                  <p className="text-xs text-slate-100 leading-relaxed line-clamp-4">
                    "{latestMessage?.content || `Seated ${roundTableSeats.length} ${primaryDepartment} experts around the table to build "${userPrompt}" step-by-step...`}"
                  </p>
                </div>
              </div>

              {/* 7-Department Live Connection Mesh Strip */}
              <div className="bg-slate-950/75 border border-slate-800/90 rounded-2xl p-2.5 space-y-1.5">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="font-bold text-emerald-300">
                    🔗 24 Seats ↔ All 7 Departments Connected ({connectedCount}/{roundTableSeats.length})
                  </span>
                  <span className="font-mono text-slate-400">{history.length} responses</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {deptConnectionStats.map(({ dept, total, activeOrDone, isSpeakingNow }) => (
                    <div
                      key={dept}
                      className={`px-2 py-1 rounded-lg border text-[10px] flex items-center justify-between gap-1 ${
                        isSpeakingNow
                          ? 'bg-indigo-600/25 border-indigo-400 text-white font-bold'
                          : activeOrDone > 0
                          ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300'
                          : 'bg-slate-900/70 border-slate-800 text-slate-400'
                      }`}
                    >
                      <span className="truncate">{dept.split('&')[0].trim()}</span>
                      <span className="font-mono shrink-0">
                        {activeOrDone}/{total}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Complete Scrollable Round-Table Turns Across All 24 Specialists */}
              <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
                {history.slice().reverse().map((msg, i) => (
                  <div
                    key={`${msg.agentId}-${history.length - i}`}
                    className="flex items-start gap-2 p-2 rounded-xl bg-slate-950/70 border border-slate-800/80 text-xs"
                  >
                    <span className={`w-5 h-5 rounded-md bg-gradient-to-tr ${msg.color} text-white text-[9px] font-bold flex items-center justify-center shrink-0 mt-0.5`}>
                      {msg.agentName.charAt(0)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center flex-wrap gap-1.5">
                        <span className="font-bold text-white">{msg.agentName}</span>
                        <span className="text-[10px] text-indigo-400">{msg.role}</span>
                        <span className="text-[9px] text-emerald-400/90 font-mono">[{msg.department}]</span>
                      </div>
                      <p className="text-[11px] text-slate-300 leading-relaxed mt-0.5">{msg.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 2. BOTTOM (DIRECTLY BELOW ROUND TABLE): LIVE CODING & LIVE VISUAL PREVIEW */}
          {outputMode === 'website' ? (
            <div className="max-w-6xl mx-auto bg-slate-900/85 border border-indigo-500/30 rounded-3xl overflow-hidden shadow-2xl flex flex-col">
              {/* Live Code + Preview Header */}
              <div className="px-3.5 py-2.5 bg-slate-950 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <Code className="w-4 h-4 text-emerald-400 shrink-0" />
                  <h3 className="text-xs sm:text-sm font-bold text-white truncate">
                    Live Coding & Visual Preview (Updating Under Round Table)
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <div className="flex bg-slate-900 p-0.5 rounded-xl border border-slate-800 text-[11px]">
                    <button
                      type="button"
                      onClick={() => setLivePaneView('split')}
                      className={`flex items-center gap-1 px-2 py-1 rounded-lg font-medium ${
                        livePaneView === 'split' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Columns className="w-3 h-3" /> Split
                    </button>
                    <button
                      type="button"
                      onClick={() => setLivePaneView('preview')}
                      className={`flex items-center gap-1 px-2 py-1 rounded-lg font-medium ${
                        livePaneView === 'preview' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Eye className="w-3 h-3" /> Preview
                    </button>
                    <button
                      type="button"
                      onClick={() => setLivePaneView('code')}
                      className={`flex items-center gap-1 px-2 py-1 rounded-lg font-medium ${
                        livePaneView === 'code' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Code className="w-3 h-3" /> Live Code
                    </button>
                  </div>

                  {hasFinalOutput && onOpenLivePreview && (
                    <button
                      type="button"
                      onClick={onOpenLivePreview}
                      className="flex items-center gap-1 px-3 py-1 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow"
                    >
                      <Sparkles className="w-3.5 h-3.5" /> Open 4-Design Studio
                    </button>
                  )}
                </div>
              </div>

              {/* Split Live Coding + Live Iframe Preview */}
              <div
                className={`grid gap-0 ${
                  livePaneView === 'split' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
                }`}
              >
                {(livePaneView === 'split' || livePaneView === 'code') && (
                  <div className="flex flex-col border-b lg:border-b-0 lg:border-r border-slate-800 bg-slate-950 min-h-[280px] sm:min-h-[340px]">
                    <div className="px-3 py-2 border-b border-slate-800 flex items-center gap-1.5 overflow-x-auto scrollbar-none bg-slate-900/60">
                      {parsedFiles.map((file, fIdx) => (
                        <button
                          key={file.filename}
                          type="button"
                          onClick={() => setSelectedCodeFileIdx(fIdx)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-mono whitespace-nowrap transition-all ${
                            (activeCodeFile?.filename === file.filename)
                              ? 'bg-indigo-600 text-white font-bold shadow'
                              : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                          }`}
                        >
                          {file.filename}
                        </button>
                      ))}
                      <span className="ml-auto text-[10px] font-mono text-emerald-400 whitespace-nowrap">
                        {liveCodeOutput ? '● Playable Multi-File Ready' : '● Fast Starter Ready'}
                      </span>
                    </div>
                    <pre className="flex-1 p-3.5 text-[11px] font-mono text-emerald-300 overflow-auto max-h-[340px] leading-relaxed whitespace-pre-wrap break-words">
                      {activeCodeFile?.content || '// Building project files...'}
                    </pre>
                  </div>
                )}

                {(livePaneView === 'split' || livePaneView === 'preview') && (
                  <div className="flex flex-col bg-white min-h-[300px] sm:min-h-[360px]">
                    <div className="px-3 py-1.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-[11px] text-slate-200">
                      <span className="font-semibold flex items-center gap-1.5">
                        <Eye className="w-3.5 h-3.5 text-emerald-400" /> Interactive Live App Preview
                      </span>
                      <span className="text-[10px] text-emerald-400 font-mono">
                        {liveCodeOutput ? 'Playable Live' : 'Ready'}
                      </span>
                    </div>
                    <iframe
                      srcDoc={livePreviewSrcDoc}
                      title="Round-Table Live Preview"
                      className="flex-1 w-full min-h-[280px] sm:min-h-[340px] border-0 bg-white"
                      sandbox="allow-scripts allow-modals allow-forms"
                    />
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Non-Website Live Answer & Blueprint Preview Underneath Round Table */
            <div className="max-w-6xl mx-auto bg-slate-900/85 border border-indigo-500/30 rounded-3xl p-4 shadow-xl space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
                <h3 className="text-xs sm:text-sm font-bold text-emerald-300 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" /> Live Answer & Result Preview ({selectedCategory})
                </h3>
                {hasFinalOutput && onOpenLivePreview && (
                  <button
                    type="button"
                    onClick={onOpenLivePreview}
                    className="px-3 py-1 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold"
                  >
                    Open Full Result
                  </button>
                )}
              </div>
              <div className="text-xs sm:text-sm text-slate-200 leading-relaxed whitespace-pre-wrap max-h-72 overflow-y-auto pr-1">
                {liveCodeOutput ||
                  history
                    .map((h) => `• ${h.agentName} (${h.role}): ${h.content}`)
                    .join('\n\n') ||
                  `Round-table experts are synthesizing the verified answer for "${userPrompt}"...`}
              </div>
            </div>
          )}
        </div>
      ) : boardLayout === 'clusters' ? (
        /* ALL 80 AGENTS OFFICE FLOOR VIEW */
        <div className="flex-1 min-h-0 overflow-y-auto p-3 sm:p-4 space-y-4">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-3">
            {officeClusters.map((cluster) => {
              const hasSpeaker = cluster.seats.some((a) => a.id === activeAgentId);
              return (
                <div
                  key={cluster.id}
                  className={`bg-slate-900/75 border ${hasSpeaker ? 'border-indigo-400 ring-1 ring-indigo-500/40' : cluster.accent} rounded-2xl p-3 backdrop-blur-md shadow-lg`}
                >
                  <div className="flex items-center justify-between mb-2 px-1">
                    <span className={`text-xs font-bold ${cluster.textAccent} uppercase tracking-wider`}>
                      {cluster.title}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {hasSpeaker ? '● Speaking' : `${cluster.seats.length} seated`}
                    </span>
                  </div>
                  <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
                    {cluster.seats.map((agent) => {
                      const isSpeaking = agent.id === activeAgentId;
                      const status = agentStatuses[agent.id] || 'waiting';
                      return (
                        <div
                          key={agent.id}
                          title={`${agent.name} (${agent.role})`}
                          className={`p-1.5 rounded-xl border text-center flex flex-col items-center justify-center relative ${
                            isSpeaking
                              ? 'bg-indigo-600 text-white border-indigo-300 shadow-lg scale-105 z-10'
                              : status === 'done'
                              ? 'bg-slate-900/90 text-emerald-300 border-emerald-500/30'
                              : 'bg-slate-950/80 text-slate-400 border-slate-800/90'
                          }`}
                        >
                          <div className={`w-5 h-5 rounded-md bg-gradient-to-tr ${agent.color} flex items-center justify-center text-white text-[9px] font-bold`}>
                            {agent.name.charAt(0)}
                          </div>
                          <span className="text-[9px] font-medium truncate w-full mt-0.5">{agent.name.split(' ')[0]}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* GRID VIEW */
        <div className="flex-1 min-h-0 overflow-y-auto p-3 sm:p-6 space-y-4">
          <div className="max-w-6xl mx-auto space-y-3">
            <div className="flex items-center gap-1 overflow-x-auto pb-1 text-xs scrollbar-none">
              {departments.map((dept) => (
                <button
                  key={dept}
                  onClick={() => setSelectedDeptFilter(dept)}
                  className={`px-3 py-1.5 rounded-xl whitespace-nowrap font-medium transition-all ${
                    selectedDeptFilter === dept
                      ? 'bg-indigo-600 text-white shadow'
                      : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
              {filteredGridAgents.map((agent) => {
                const isSpeaking = agent.id === activeAgentId;
                const status = agentStatuses[agent.id] || 'waiting';
                return (
                  <div
                    key={agent.id}
                    className={`p-2.5 rounded-2xl border transition-all flex items-start gap-2.5 ${
                      isSpeaking
                        ? 'bg-indigo-950/80 border-indigo-400 ring-2 ring-indigo-500 shadow-xl'
                        : status === 'done'
                        ? 'bg-slate-900/70 border-emerald-500/30'
                        : 'bg-slate-900/40 border-slate-800'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-xl bg-gradient-to-tr ${agent.color} flex items-center justify-center text-white font-bold text-xs shrink-0`}>
                      {agent.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-xs text-white truncate">{agent.name}</h4>
                      <p className="text-[10px] text-slate-400 truncate">{agent.role}</p>
                      <span className="text-[9px] text-indigo-300 block mt-0.5 truncate">{agent.department}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Dynamic Lower-Third Broadcast Ticker */}
      <div className="p-2.5 sm:p-3 bg-slate-950/95 border-t border-indigo-500/30 backdrop-blur-xl z-30 shadow-2xl shrink-0">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr ${activeAgent?.color || 'from-indigo-600 to-violet-600'} flex items-center justify-center text-white font-extrabold text-xs shrink-0`}>
              {activeAgent?.name.charAt(0)}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <h3 className="font-extrabold text-xs text-white truncate">{activeAgent?.name}</h3>
                <span className="text-[10px] text-indigo-300 truncate">· {activeAgent?.department}</span>
              </div>
              <p className="text-[11px] text-slate-300 truncate max-w-[260px] sm:max-w-xl">
                {latestMessage?.content || `Building ${selectedCategory} round-table output...`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[10px] font-mono text-emerald-400 shrink-0">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Turn {history.length} · {primaryDepartment}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

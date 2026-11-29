import React, { useState } from 'react';
import { Agent } from '../data/agents';
import { DiscussionMessage } from './AgentFeed';
import {
  Play, Pause, Square, Clock, Grid, LayoutDashboard, Zap, CheckCircle2, X, MessageSquare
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
  elapsedSeconds?: number;
  maxCapSeconds?: number;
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
  selectedCategory = 'General',
  elapsedSeconds = 0,
  maxCapSeconds = 480,
  complexityLabel = 'Adaptive Scientific R&D',
  t,
}) => {
  const [boardLayout, setBoardLayout] = useState<'stage' | 'grid'>('stage');
  const [selectedDeptFilter, setSelectedDeptFilter] = useState<string>('All');

  const latestMessage = history[history.length - 1];
  const activeAgent = agents.find((a) => a.id === activeAgentId) || agents[0];
  const prevMessage = history[history.length - 2];
  const prevAgent = agents.find((a) => a.name === prevMessage?.agentName) || agents[1];

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const remainingSeconds = Math.max(0, maxCapSeconds - elapsedSeconds);
  const progressPercent = Math.min(100, Math.round((history.length / Math.max(agents.length, 1)) * 100));

  const departments = [
    'All',
    'Invention & R&D',
    'Manufacturing & Sourcing',
    'Tech & Web Builders',
    'Strategy & Finance',
    'Creative & Media',
    'First-Principles Panel',
    'Critics & Compilers'
  ];

  const filteredGridAgents = agents.filter(
    (a) => selectedDeptFilter === 'All' || a.department === selectedDeptFilter
  );

  // Split ALL active agents (40, 60, or 80) across 4 animated office desk clusters so 100% of agents are visibly seated in the room
  const quarter = Math.ceil(agents.length / 4);
  const officeClusters = [
    {
      id: 'c1',
      title: '🔬 Desk Cluster 1: Invention, Science & R&D',
      accent: 'border-indigo-500/30',
      textAccent: 'text-indigo-300',
      seats: agents.slice(0, quarter),
    },
    {
      id: 'c2',
      title: '💻 Desk Cluster 2: Tech, Web & Game Builders',
      accent: 'border-purple-500/30',
      textAccent: 'text-purple-300',
      seats: agents.slice(quarter, quarter * 2),
    },
    {
      id: 'c3',
      title: '🧭 Desk Cluster 3: House, Strategy & Social Panel',
      accent: 'border-emerald-500/30',
      textAccent: 'text-emerald-300',
      seats: agents.slice(quarter * 2, quarter * 3),
    },
    {
      id: 'c4',
      title: '🛡️ Desk Cluster 4: Creative, Media & Critics Audit',
      accent: 'border-amber-500/30',
      textAccent: 'text-amber-300',
      seats: agents.slice(quarter * 3),
    },
  ];

  // Build real step-by-step revealing review items one-by-one from live discussion turns
  const liveReviews = history.slice(-8).map((msg, idx) => ({
    id: history.length - Math.min(8, history.length) + idx + 1,
    reviewer: msg.agentName,
    role: msg.role,
    department: msg.department,
    color: msg.color,
    note: msg.content,
    time: msg.timestamp,
  }));

  const fallbackPhaseReviews = [
    {
      id: 1,
      reviewer: 'Peer Check #1',
      role: 'First-Principles & Feasibility',
      department: 'R&D Audit',
      color: 'from-indigo-600 to-violet-600',
      note: `Initiating 80-agent office group check for "${selectedCategory}": validating requirements, materials, and clarity.`,
      time: 'Live',
    },
  ];

  const displayedReviews = liveReviews.length > 0 ? liveReviews : fallbackPhaseReviews;

  return (
    <div className="flex-1 flex flex-col justify-between bg-slate-950 relative overflow-hidden select-none font-sans">
      {/* Background Studio Glow & Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(99,102,241,0.18)_0,transparent_75%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b08_1px,transparent_1px),linear-gradient(to_bottom,#1e293b08_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      {/* Top Office & Adaptive Timing Status Bar */}
      <div className="p-3 sm:p-4 border-b border-slate-800 bg-slate-950/90 backdrop-blur-md flex flex-wrap items-center justify-between gap-3 z-30 shadow-lg">
        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
            <h2 className="font-extrabold text-xs sm:text-sm text-white tracking-wide uppercase">
              {agents.length} Agents in Office Group Discussion
            </h2>
          </div>
          {selectedCategory && selectedCategory !== 'General' && (
            <span className="text-[11px] font-semibold text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
              {selectedCategory}
            </span>
          )}
          <span className="hidden md:inline-block text-[11px] font-medium text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-0.5 rounded-full">
            {complexityLabel}
          </span>
        </div>

        {/* Live Elapsed / Countdown Timer & Controls */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl text-xs font-mono">
            <Clock className="w-3.5 h-3.5 text-indigo-400" />
            <span className="text-slate-300">Elapsed: <strong className="text-white">{formatTime(elapsedSeconds)}</strong></span>
            <span className="text-slate-600">|</span>
            <span className="text-amber-400">Left: <strong>{formatTime(remainingSeconds)}</strong></span>
          </div>

          {/* Board View Mode Toggle */}
          <div className="flex bg-slate-900 p-0.5 rounded-xl border border-slate-800 text-xs">
            <button
              onClick={() => setBoardLayout('stage')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg font-medium transition-all ${
                boardLayout === 'stage' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              <LayoutDashboard className="w-3 h-3" /> <span className="hidden sm:inline">Office Floor ({agents.length})</span>
            </button>
            <button
              onClick={() => setBoardLayout('grid')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg font-medium transition-all ${
                boardLayout === 'grid' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Grid className="w-3 h-3" /> <span className="hidden sm:inline">Detail Grid</span>
            </button>
          </div>

          {/* Action Controls: Pause / Resume, Cancel, Finish Now */}
          {isRunning && !isPaused && (
            <button
              onClick={onPause}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-600/90 hover:bg-amber-600 text-white rounded-xl text-xs font-medium shadow transition-all"
            >
              <Pause className="w-3 h-3" /> {t.pause}
            </button>
          )}

          {isRunning && isPaused && (
            <button
              onClick={onResume}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-medium shadow transition-all"
            >
              <Play className="w-3 h-3 fill-current" /> {t.resume}
            </button>
          )}

          {onCancel && (
            <button
              onClick={onCancel}
              title="Cancel discussion and return cleanly"
              className="flex items-center gap-1 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-medium transition-all"
            >
              <X className="w-3.5 h-3.5" /> Cancel
            </button>
          )}

          <button
            onClick={onStopAndBuild}
            title="Finish debate instantly and get confirmed output"
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-rose-600/30 transition-all animate-pulse"
          >
            <Square className="w-3 h-3 fill-current" /> Finish Now / Get Result
          </button>
        </div>
      </div>

      {/* Live Debate Progress Line */}
      <div className="w-full bg-slate-900 h-1">
        <div
          className="bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 h-full transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Main War Room Body */}
      {boardLayout === 'stage' ? (
        <div className="flex-1 relative flex flex-col items-center justify-between p-4 overflow-y-auto space-y-5">
          {/* Animated Office Workspace with ALL 80 Agents Seated in 4 Desk Clusters */}
          <div className="w-full max-w-6xl space-y-4">
            {/* Top 2 Office Desk Clusters */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              {officeClusters.slice(0, 2).map((cluster) => {
                const hasSpeaker = cluster.seats.some((a) => a.id === activeAgentId);
                return (
                  <div
                    key={cluster.id}
                    className={`bg-slate-900/75 border ${hasSpeaker ? 'border-indigo-400 ring-1 ring-indigo-500/40' : cluster.accent} rounded-2xl p-3 backdrop-blur-md shadow-lg transition-all`}
                  >
                    <div className="flex items-center justify-between mb-2 px-1">
                      <span className={`text-xs font-bold ${cluster.textAccent} uppercase tracking-wider flex items-center gap-1.5`}>
                        {cluster.title}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {hasSpeaker ? '● Asking / Speaking' : `${cluster.seats.length} seated`}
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
                            className={`p-1.5 rounded-xl border text-center transition-all flex flex-col items-center justify-center relative ${
                              isSpeaking
                                ? 'bg-indigo-600 text-white border-indigo-300 shadow-xl shadow-indigo-600/60 scale-110 ring-2 ring-indigo-400 z-10'
                                : status === 'done'
                                ? 'bg-slate-900/90 text-emerald-300 border-emerald-500/30'
                                : 'bg-slate-950/80 text-slate-400 border-slate-800/90'
                            }`}
                          >
                            <div className={`w-5 h-5 rounded-md bg-gradient-to-tr ${agent.color} flex items-center justify-center text-white text-[9px] font-bold shadow`}>
                              {agent.name.charAt(0)}
                            </div>
                            <span className="text-[9px] font-medium truncate w-full mt-0.5">{agent.name.split(' ')[0]}</span>
                            {isSpeaking && (
                              <span className="absolute -top-1 -right-1 w-2 h-2 bg-amber-400 rounded-full animate-ping" />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Central Animated Active Speaker & Traveling Back-and-Forth Q&A Stage */}
            <div className="relative bg-slate-900/90 border border-indigo-500/40 rounded-3xl p-4 sm:p-5 shadow-2xl backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-5">
              {/* Traveling Pulse SVG Arc */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none hidden md:block">
                <defs>
                  <linearGradient id="officePulseGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity="0.9" />
                    <stop offset="50%" stopColor="#a855f7" stopOpacity="1" />
                    <stop offset="100%" stopColor="#ec4899" stopOpacity="0.9" />
                  </linearGradient>
                </defs>
                <line
                  x1="16%"
                  y1="50%"
                  x2="84%"
                  y2="50%"
                  stroke="url(#officePulseGrad)"
                  strokeWidth="3"
                  strokeDasharray="10 6"
                  className="animate-pulse"
                />
              </svg>

              {/* Speaker Left Desk */}
              <div className="flex items-center gap-3 z-10 shrink-0">
                <div className="relative">
                  <div className="absolute -inset-2.5 rounded-2xl bg-indigo-500/40 animate-ping" />
                  <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-tr ${activeAgent?.color || 'from-indigo-600 to-violet-600'} flex items-center justify-center text-white text-xl font-extrabold shadow-2xl border-2 border-indigo-300`}>
                    {activeAgent?.name.charAt(0)}
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                    <h3 className="font-extrabold text-xs sm:text-sm text-white">{activeAgent?.name}</h3>
                  </div>
                  <p className="text-[11px] text-indigo-300">{activeAgent?.role}</p>
                  <p className="text-[10px] text-slate-400 font-mono">{activeAgent?.department}</p>
                </div>
              </div>

              {/* Live Traveling Q&A Bubble */}
              <div className="flex-1 max-w-xl bg-slate-950/95 border border-indigo-500/30 rounded-2xl p-3.5 sm:p-4 shadow-inner z-10 w-full">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1">
                    <Zap className="w-3 h-3 animate-pulse" /> Back-and-Forth Group Exchange (Turn #{history.length})
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">{latestMessage?.timestamp || 'Live'}</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-100 leading-relaxed italic line-clamp-3">
                  "{latestMessage?.content || `Discussing ${selectedCategory}: "${userPrompt}" across ${agents.length} office seats...`}"
                </p>
              </div>

              {/* Responding Partner Right Desk */}
              <div className="flex items-center gap-3 z-10 shrink-0">
                <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-tr ${prevAgent?.color || 'from-purple-600 to-pink-600'} flex items-center justify-center text-white text-lg font-bold shadow-xl opacity-90`}>
                  {prevAgent?.name.charAt(0)}
                </div>
                <div className="hidden sm:block">
                  <span className="text-[9px] font-mono uppercase text-purple-400 block">Replying / Challenging</span>
                  <h4 className="font-bold text-xs text-slate-200">{prevAgent?.name}</h4>
                  <p className="text-[10px] text-purple-300">{prevAgent?.role}</p>
                </div>
              </div>
            </div>

            {/* Bottom 2 Office Desk Clusters */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              {officeClusters.slice(2, 4).map((cluster) => {
                const hasSpeaker = cluster.seats.some((a) => a.id === activeAgentId);
                return (
                  <div
                    key={cluster.id}
                    className={`bg-slate-900/75 border ${hasSpeaker ? 'border-purple-400 ring-1 ring-purple-500/40' : cluster.accent} rounded-2xl p-3 backdrop-blur-md shadow-lg transition-all`}
                  >
                    <div className="flex items-center justify-between mb-2 px-1">
                      <span className={`text-xs font-bold ${cluster.textAccent} uppercase tracking-wider flex items-center gap-1.5`}>
                        {cluster.title}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {hasSpeaker ? '● Replying / Auditing' : `${cluster.seats.length} seated`}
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
                            className={`p-1.5 rounded-xl border text-center transition-all flex flex-col items-center justify-center relative ${
                              isSpeaking
                                ? 'bg-purple-600 text-white border-purple-300 shadow-xl shadow-purple-600/60 scale-110 ring-2 ring-purple-400 z-10'
                                : status === 'done'
                                ? 'bg-slate-900/90 text-emerald-300 border-emerald-500/30'
                                : 'bg-slate-950/80 text-slate-400 border-slate-800/90'
                            }`}
                          >
                            <div className={`w-5 h-5 rounded-md bg-gradient-to-tr ${agent.color} flex items-center justify-center text-white text-[9px] font-bold shadow`}>
                              {agent.name.charAt(0)}
                            </div>
                            <span className="text-[9px] font-medium truncate w-full mt-0.5">{agent.name.split(' ')[0]}</span>
                            {isSpeaking && (
                              <span className="absolute -top-1 -right-1 w-2 h-2 bg-amber-400 rounded-full animate-ping" />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* STEP-BY-STEP REVEALING REVIEWS (Directly Below Discussion Workspace) */}
          <div className="w-full max-w-6xl space-y-3 pb-2">
            <div className="flex items-center justify-between px-1">
              <h3 className="font-bold text-xs sm:text-sm text-indigo-300 uppercase tracking-wider flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-emerald-400" /> Step-by-Step Revealing Reviews & Critiques (ഓരോന്നോരോന്നായി)
              </h3>
              <span className="text-xs font-mono text-slate-400">
                {displayedReviews.length} Review{displayedReviews.length === 1 ? '' : 's'} Revealed
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {displayedReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 shadow-lg space-y-2 relative overflow-hidden animate-fadeIn"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className={`w-6 h-6 rounded-lg bg-gradient-to-tr ${rev.color} flex items-center justify-center text-white text-[10px] font-bold shrink-0`}>
                        {rev.reviewer.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-bold text-xs text-white truncate">{rev.reviewer}</h4>
                        <p className="text-[10px] text-indigo-400 truncate">{rev.role} · {rev.department}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full flex items-center gap-1 shrink-0">
                      <CheckCircle2 className="w-3 h-3" /> Check #{rev.id}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-300 leading-relaxed line-clamp-3">{rev.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* GRID VIEW: High-Density Interactive Matrix of All 80 Agents */
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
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
                    className={`p-2.5 rounded-2xl border transition-all relative overflow-hidden flex items-start gap-2.5 ${
                      isSpeaking
                        ? 'bg-indigo-950/80 border-indigo-400 ring-2 ring-indigo-500 shadow-xl shadow-indigo-600/30 scale-102'
                        : status === 'done'
                        ? 'bg-slate-900/70 border-emerald-500/30 opacity-90'
                        : 'bg-slate-900/40 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className={`w-9 h-9 rounded-xl bg-gradient-to-tr ${agent.color} flex items-center justify-center text-white font-bold text-xs shrink-0 shadow`}>
                      {agent.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-xs text-white truncate">{agent.name}</h4>
                        <span className="text-[10px] font-mono text-slate-500">#{agent.id}</span>
                      </div>
                      <p className="text-[10px] text-slate-400 truncate">{agent.role}</p>

                      <div className="flex items-center gap-1.5 mt-1.5">
                        {isSpeaking ? (
                          <span className="inline-flex items-center gap-1 text-[9px] font-bold text-amber-300 bg-amber-500/20 px-1.5 py-0.5 rounded-full animate-pulse">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" /> Speaking
                          </span>
                        ) : status === 'done' ? (
                          <span className="inline-flex items-center gap-1 text-[9px] font-semibold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded-full">
                            <CheckCircle2 className="w-2.5 h-2.5" /> Done
                          </span>
                        ) : (
                          <span className="text-[9px] text-slate-500">Waiting</span>
                        )}
                        <span className="text-[9px] text-slate-500 truncate ml-auto">{agent.department.split(' ')[0]}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Dynamic Lower-Third Broadcast Bar (Bottom) */}
      <div className="p-3.5 sm:p-4 bg-slate-950/95 border-t border-indigo-500/30 backdrop-blur-xl z-30 shadow-2xl space-y-2">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-tr ${activeAgent?.color || 'from-indigo-600 to-violet-600'} flex items-center justify-center text-white font-extrabold text-sm shadow-lg shrink-0 border border-indigo-400/40`}>
              {activeAgent?.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-xs sm:text-sm text-white">{activeAgent?.name}</h3>
                <span className="text-[9px] font-mono text-indigo-300 bg-indigo-500/20 border border-indigo-500/30 px-2 py-0.5 rounded-full">
                  {activeAgent?.department}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium">{activeAgent?.role}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-slate-400 bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-xl">
              Turn {history.length} of {agents.length}
            </span>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-xl flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Live Office Group Discussion
            </span>
          </div>
        </div>

        <div className="max-w-5xl mx-auto bg-slate-900/80 border border-slate-800 rounded-2xl p-2.5 sm:p-3 shadow-inner">
          <p className="text-xs sm:text-sm text-slate-100 leading-relaxed font-sans line-clamp-2">
            {latestMessage?.content || 'Voli office group discussion active...'}
          </p>
        </div>
      </div>
    </div>
  );
};

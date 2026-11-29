import React, { useEffect, useState } from 'react';
import { Agent } from '../data/agents';
import { DiscussionMessage } from './AgentFeed';
import { Sparkles, Cpu, Zap, MessageSquare, Play, Pause, Square, Clock, Network, Activity, X } from 'lucide-react';

interface CinematicWarRoomProps {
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
  elapsedSeconds?: number;
  maxCapSeconds?: number;
  complexityLabel?: string;
  t: Record<string, string>;
}

export const CinematicWarRoom: React.FC<CinematicWarRoomProps> = ({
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
  elapsedSeconds = 0,
  maxCapSeconds = 480,
  complexityLabel = 'Scientific Debate',
  t,
}) => {
  const latestMessage = history[history.length - 1];
  const activeAgent = agents.find((a) => a.id === activeAgentId) || agents[0];
  const [partnerAgent, setPartnerAgent] = useState<Agent>(agents[1] || agents[0]);

  useEffect(() => {
    if (activeAgentId) {
      const otherAgents = agents.filter((a) => a.id !== activeAgentId);
      const randomPartner = otherAgents[Math.floor(Math.random() * otherAgents.length)] || agents[0];
      setPartnerAgent(randomPartner);
    }
  }, [activeAgentId, agents]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const remainingSeconds = Math.max(0, maxCapSeconds - elapsedSeconds);

  return (
    <div className="flex-1 min-h-0 w-full flex flex-col items-center justify-between p-3 sm:p-6 bg-slate-950 relative overflow-y-auto font-sans select-none">
      {/* Background radial gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.18)_0,transparent_75%)] pointer-events-none" />

      {/* Top Bar: Topic, Timers & Controls */}
      <div className="w-full max-w-5xl flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 bg-slate-900/80 border border-slate-800 p-2.5 sm:p-4 rounded-2xl backdrop-blur-md shadow-xl z-20">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping shrink-0" />
          <div className="min-w-0">
            <h3 className="font-extrabold text-xs sm:text-sm text-white truncate">Voli Neural Arena ({agents.length} Experts Active)</h3>
            <p className="text-[11px] text-slate-400 truncate max-w-[220px] sm:max-w-md">Topic: "{userPrompt}"</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {/* Live Timer */}
          <div className="flex items-center gap-2 bg-slate-950/80 border border-slate-800 px-3 py-1.5 rounded-xl text-xs font-mono">
            <Clock className="w-3.5 h-3.5 text-indigo-400" />
            <span className="text-slate-300">{formatTime(elapsedSeconds)}</span>
            <span className="text-slate-600">/</span>
            <span className="text-amber-400">{formatTime(remainingSeconds)} left</span>
          </div>

          {isRunning && !isPaused && (
            <button
              onClick={onPause}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-600/90 hover:bg-amber-600 text-white rounded-xl text-xs font-medium shadow transition-all"
            >
              <Pause className="w-3.5 h-3.5" /> {t.pause}
            </button>
          )}

          {isRunning && isPaused && (
            <button
              onClick={onResume}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-medium shadow transition-all"
            >
              <Play className="w-3.5 h-3.5 fill-current" /> {t.resume}
            </button>
          )}

          <button
            onClick={onStopAndBuild}
            className="flex items-center gap-1.5 px-4 py-1.5 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-rose-600/30 transition-all animate-pulse"
          >
            <Square className="w-3.5 h-3.5 fill-current" /> {t.stopAndBuild}
          </button>

          {onCancel && (
            <button
              onClick={onCancel}
              title="Cancel discussion"
              className="flex items-center gap-1 px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl text-xs font-medium border border-slate-700 transition-all"
            >
              <X className="w-3.5 h-3.5" /> Cancel
            </button>
          )}
        </div>
      </div>

      {/* Surrounding Ring of All 40–80 Agent Node Indicators */}
      <div className="w-full max-w-5xl py-2 flex flex-wrap items-center justify-center gap-1.5 z-10 max-h-24 overflow-y-auto">
        {agents.map((agent) => {
          const isSpeaking = agent.id === activeAgentId;
          const status = agentStatuses[agent.id] || 'waiting';
          return (
            <div
              key={agent.id}
              title={`${agent.name} (${agent.role})`}
              className={`px-2 py-0.5 rounded-lg border text-[10px] font-medium transition-all ${
                isSpeaking
                  ? 'bg-indigo-600 text-white border-indigo-300 scale-110 shadow-lg shadow-indigo-600/50'
                  : status === 'done'
                  ? 'bg-emerald-950/40 text-emerald-300 border-emerald-500/20'
                  : 'bg-slate-900/40 text-slate-400 border-slate-800'
              }`}
            >
              {agent.name.split(' ')[0]}
            </div>
          );
        })}
      </div>

      {/* Center Cinematic Arena: Sparring nodes & Floating Live Bubble */}
      <div className="relative w-full max-w-5xl flex-1 flex flex-col items-center justify-center my-2">
        {/* SVG Laser / Data Streams */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <linearGradient id="streamGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#a855f7" stopOpacity="1" />
              <stop offset="100%" stopColor="#ec4899" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <line
            x1="22%"
            y1="50%"
            x2="78%"
            y2="50%"
            stroke="url(#streamGrad2)"
            strokeWidth="3"
            strokeDasharray="10 6"
            className="animate-pulse"
          />
        </svg>

        {/* Active Speaking Node (Left) */}
        <div className="absolute left-[8%] sm:left-[18%] top-1/2 -translate-y-1/2 flex flex-col items-center z-20">
          <div className="relative">
            <div className="absolute -inset-5 rounded-full bg-indigo-500/30 animate-ping" />
            <div className={`w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-tr ${activeAgent?.color || 'from-indigo-600 to-violet-600'} flex items-center justify-center text-white shadow-2xl border-2 border-indigo-400 transform scale-110 transition-all`}>
              <Cpu className="w-10 h-10 animate-spin-slow" />
            </div>
          </div>
          <div className="mt-3 text-center bg-slate-900/95 border border-indigo-500/40 px-3.5 py-1.5 rounded-xl shadow-xl max-w-[170px]">
            <h4 className="font-bold text-xs text-white truncate">{activeAgent?.name}</h4>
            <p className="text-[10px] text-indigo-400 truncate">{activeAgent?.role}</p>
          </div>
        </div>

        {/* Floating Center Debate Bubble */}
        <div className="z-20 max-w-lg w-full px-4">
          <div className="bg-slate-900/90 border border-indigo-500/40 rounded-3xl p-5 sm:p-6 shadow-2xl backdrop-blur-xl space-y-3 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-indigo-400" />
                <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider">
                  Live Debate Exchange
                </span>
              </div>
              <span className="text-[10px] font-mono text-slate-400">{latestMessage?.timestamp || 'Just now'}</span>
            </div>

            <p className="text-xs sm:text-sm text-slate-100 leading-relaxed font-sans min-h-[60px]">
              {latestMessage?.content || "Initiating multi-agent R&D neural exchange..."}
            </p>
          </div>
        </div>

        {/* Responding Partner Node (Right) */}
        <div className="absolute right-[8%] sm:right-[18%] top-1/2 -translate-y-1/2 flex flex-col items-center z-20">
          <div className="relative">
            <div className={`w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-tr ${partnerAgent?.color || 'from-purple-600 to-pink-600'} flex items-center justify-center text-white shadow-2xl border-2 border-purple-400/40 opacity-90`}>
              <Zap className="w-10 h-10" />
            </div>
          </div>
          <div className="mt-3 text-center bg-slate-900/95 border border-slate-800 px-3.5 py-1.5 rounded-xl shadow-xl max-w-[170px]">
            <h4 className="font-bold text-xs text-slate-200 truncate">{partnerAgent?.name}</h4>
            <p className="text-[10px] text-purple-400 truncate">{partnerAgent?.role}</p>
          </div>
        </div>
      </div>

      {/* Dynamic Lower Bar */}
      <div className="w-full max-w-5xl bg-slate-900/80 border border-slate-800 rounded-2xl p-3 text-center text-xs text-slate-400">
        Turn {history.length} of {agents.length} • Adaptive Pacing: {complexityLabel}
      </div>
    </div>
  );
};

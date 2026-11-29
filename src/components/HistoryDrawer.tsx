import React, { useState, useMemo } from 'react';
import { X, Search, History, Globe, HelpCircle, Film, FileText, MessageSquare, Trash2, ArrowUpRight, Clock } from 'lucide-react';
import { SavedSession } from '../types/session';
import { OutputMode } from '../data/categories';

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  sessions: SavedSession[];
  onOpenSession: (session: SavedSession) => void;
  onDeleteSession: (sessionId: string) => void;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  isOpen,
  onClose,
  sessions,
  onOpenSession,
  onDeleteSession,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [modeFilter, setModeFilter] = useState<'all' | OutputMode>('all');

  const filteredSessions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return sessions.filter((s) => {
      const matchesMode = modeFilter === 'all' || s.outputMode === modeFilter;
      if (!matchesMode) return false;
      if (!q) return true;
      return (
        s.websiteName.toLowerCase().includes(q) ||
        s.prompt.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.badge.toLowerCase().includes(q)
      );
    });
  }, [sessions, searchQuery, modeFilter]);

  if (!isOpen) return null;

  const getModeIcon = (mode: OutputMode) => {
    switch (mode) {
      case 'website':
        return <Globe className="w-4 h-4 text-indigo-400" />;
      case 'story_video':
        return <Film className="w-4 h-4 text-purple-400" />;
      case 'doubt':
        return <HelpCircle className="w-4 h-4 text-emerald-400" />;
      case 'language_class':
        return <Globe className="w-4 h-4 text-cyan-400" />;
      default:
        return <FileText className="w-4 h-4 text-amber-400" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm font-sans">
      <div className="w-full max-w-xl bg-slate-950 border-l border-slate-800 h-full flex flex-col shadow-2xl text-slate-100">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between gap-3 bg-slate-900/80">
          <div className="flex items-center gap-2.5">
            <History className="w-5 h-5 text-indigo-400" />
            <div>
              <h2 className="text-base font-bold text-white">Searchable Project History</h2>
              <p className="text-xs text-slate-400">
                Click any session to reopen directly into active Chat & Live Preview
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close history"
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Filter Bar */}
        <div className="p-4 border-b border-slate-800/80 space-y-3 bg-slate-950">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by website name, topic, or category..."
              className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {[
              { id: 'all', label: `All (${sessions.length})` },
              { id: 'website', label: 'Websites & Games' },
              { id: 'language_class', label: 'Language & Step-1' },
              { id: 'doubt', label: 'Doubts & House/R&D' },
              { id: 'story_video', label: 'Story & Video' },
              { id: 'plan_creative', label: 'Plans & Blueprints' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setModeFilter(tab.id as any)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  modeFilter === tab.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Sessions List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {filteredSessions.length === 0 ? (
            <div className="text-center py-16 space-y-2">
              <History className="w-8 h-8 text-slate-700 mx-auto" />
              <p className="text-sm font-medium text-slate-400">No matching history sessions found.</p>
              <p className="text-xs text-slate-500">
                Completed websites, games, doubts, inventions, and stories appear here automatically.
              </p>
            </div>
          ) : (
            filteredSessions.map((session) => {
              const totalMessages = (session.chatHistory?.length || 0) + (session.editThread?.length || 0);
              return (
                <div
                  key={session.id}
                  onClick={() => {
                    onOpenSession(session);
                    onClose();
                  }}
                  className="p-4 rounded-2xl bg-slate-900/70 hover:bg-slate-900 border border-slate-800 hover:border-indigo-500/50 cursor-pointer transition-all group space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <div className="p-2 rounded-xl bg-slate-950 border border-slate-800 shrink-0 mt-0.5">
                        {getModeIcon(session.outputMode)}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-bold text-sm text-white group-hover:text-indigo-300 transition-colors truncate">
                          {session.websiteName}
                        </h3>
                        <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-400 mt-0.5">
                          <span>{session.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{session.hasWebsite ? 'Website Built' : session.badge}</span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <Clock className="w-3 h-3" /> {session.date}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteSession(session.id);
                        }}
                        title="Delete from history"
                        className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-slate-800 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                      <span className="p-1.5 rounded-lg text-indigo-400 group-hover:bg-indigo-600/20 transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                    {session.prompt}
                  </p>

                  <div className="flex items-center justify-between pt-1 text-[11px] text-slate-500 border-t border-slate-800/60">
                    <span className="inline-flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-indigo-400" />
                      {totalMessages} chat & check-in messages saved
                    </span>
                    <span className="font-semibold text-indigo-400 group-hover:text-indigo-300 whitespace-nowrap">
                      Reopen Chat & Live View →
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

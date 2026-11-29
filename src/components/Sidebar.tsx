import React, { useState } from 'react';
import { Agent } from '../data/agents';
import {
  Cpu, Palette, Code, Terminal, Smartphone, Network, GitBranch, Database, ShieldCheck, Bug, Zap, Eye,
  Calendar, TrendingUp, Clock, AlertTriangle, DollarSign, Layers, Briefcase, CheckSquare, Compass, PieChart, HelpCircle, CheckCircle,
  Sparkles, BookOpen, MessageSquare, Anchor, Search, Image as ImageIcon, UserCheck, Feather, Share2, Layout,
  Flame, Sliders, Award, Minimize2, FileText, Crown, Search as SearchIcon, Users, CheckCircle2, Clock3, Beaker, Wrench, ShieldAlert, Hammer, Leaf, Package, Box, Truck, BarChart, Recycle, MapPin, Rocket, Globe
} from 'lucide-react';

interface SidebarProps {
  agents: Agent[];
  activeAgentId: number | null;
  agentStatuses: Record<number, 'waiting' | 'speaking' | 'done'>;
  agentCountOption: number | 'auto';
  onAgentCountChange: (count: number | 'auto') => void;
  isOpen: boolean;
  onToggle: () => void;
  t: Record<string, string>;
}

export const Sidebar: React.FC<SidebarProps> = ({
  agents,
  activeAgentId,
  agentStatuses,
  agentCountOption,
  onAgentCountChange,
  isOpen,
  onToggle,
  t,
}) => {
  const [filterDept, setFilterDept] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const getIcon = (iconName: string) => {
    const props = { className: "w-4 h-4" };
    switch (iconName) {
      case 'Cpu': return <Cpu {...props} />;
      case 'Palette': return <Palette {...props} />;
      case 'Code': return <Code {...props} />;
      case 'Terminal': return <Terminal {...props} />;
      case 'Smartphone': return <Smartphone {...props} />;
      case 'Network': return <Network {...props} />;
      case 'GitBranch': return <GitBranch {...props} />;
      case 'Database': return <Database {...props} />;
      case 'ShieldCheck': return <ShieldCheck {...props} />;
      case 'Bug': return <Bug {...props} />;
      case 'Zap': return <Zap {...props} />;
      case 'Eye': return <Eye {...props} />;
      case 'Calendar': return <Calendar {...props} />;
      case 'TrendingUp': return <TrendingUp {...props} />;
      case 'Clock': return <Clock {...props} />;
      case 'AlertTriangle': return <AlertTriangle {...props} />;
      case 'DollarSign': return <DollarSign {...props} />;
      case 'Layers': return <Layers {...props} />;
      case 'Briefcase': return <Briefcase {...props} />;
      case 'CheckSquare': return <CheckSquare {...props} />;
      case 'Compass': return <Compass {...props} />;
      case 'PieChart': return <PieChart {...props} />;
      case 'HelpCircle': return <HelpCircle {...props} />;
      case 'CheckCircle': return <CheckCircle {...props} />;
      case 'Sparkles': return <Sparkles {...props} />;
      case 'BookOpen': return <BookOpen {...props} />;
      case 'MessageSquare': return <MessageSquare {...props} />;
      case 'Anchor': return <Anchor {...props} />;
      case 'Search': return <Search {...props} />;
      case 'Image': return <ImageIcon {...props} />;
      case 'UserCheck': return <UserCheck {...props} />;
      case 'Feather': return <Feather {...props} />;
      case 'Share2': return <Share2 {...props} />;
      case 'Layout': return <Layout {...props} />;
      case 'Flame': return <Flame {...props} />;
      case 'Sliders': return <Sliders {...props} />;
      case 'Award': return <Award {...props} />;
      case 'Minimize2': return <Minimize2 {...props} />;
      case 'FileText': return <FileText {...props} />;
      case 'Crown': return <Crown {...props} />;
      case 'Beaker': return <Beaker {...props} />;
      case 'Wrench': return <Wrench {...props} />;
      case 'ShieldAlert': return <ShieldAlert {...props} />;
      case 'Hammer': return <Hammer {...props} />;
      case 'Leaf': return <Leaf {...props} />;
      case 'Package': return <Package {...props} />;
      case 'Box': return <Box {...props} />;
      case 'Truck': return <Truck {...props} />;
      case 'BarChart': return <BarChart {...props} />;
      case 'Recycle': return <Recycle {...props} />;
      case 'MapPin': return <MapPin {...props} />;
      case 'Tool': return <Wrench {...props} />;
      case 'Rocket': return <Rocket {...props} />;
      case 'Globe': return <Globe {...props} />;
      default: return <Users {...props} />;
    }
  };

  const filteredAgents = agents.filter((agent) => {
    const matchesDept = filterDept === 'All' || agent.department === filterDept;
    const matchesSearch = agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          agent.role.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDept && matchesSearch;
  });

  const doneCount = Object.values(agentStatuses).filter((s) => s === 'done').length;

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

  return (
    <aside
      className={`fixed lg:static inset-y-0 left-0 z-40 w-[85vw] max-w-80 lg:w-80 bg-slate-950/95 backdrop-blur-xl border-r border-slate-800 flex flex-col transition-transform duration-300 shrink-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}
    >
      {/* Header & Agent Count Selector */}
      <div className="p-4 border-b border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <Users className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-sm text-white">{t.panelTitle}</h2>
              <p className="text-xs text-slate-400">{doneCount} / {agents.length} {t.done}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onToggle}
            aria-label="Close sidebar"
            className="lg:hidden px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300 hover:text-white"
          >
            ✕
          </button>
        </div>

        {/* Panel Size Selector */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">Mega Panel Size</label>
          <div className="grid grid-cols-3 gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs">
            {[40, 60, 80].map((opt) => (
              <button
                key={opt}
                onClick={() => onAgentCountChange(opt as any)}
                className={`py-1.5 rounded-lg font-medium transition-all ${
                  agentCountOption === opt
                    ? 'bg-indigo-600 text-white shadow'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                {opt} Agents
              </button>
            ))}
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <SearchIcon className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder={t.searchPlaceholder}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>

        {/* Department Filters */}
        <div className="flex gap-1 overflow-x-auto pb-1 text-[11px] scrollbar-none">
          {departments.map((dept) => (
            <button
              key={dept}
              onClick={() => setFilterDept(dept)}
              className={`px-2.5 py-1 rounded-lg whitespace-nowrap font-medium transition-colors ${
                filterDept === dept
                  ? 'bg-slate-800 text-indigo-400 border border-indigo-500/30'
                  : 'text-slate-400 hover:text-slate-200 bg-slate-900/50'
              }`}
            >
              {dept === 'All' ? 'All Depts' : dept}
            </button>
          ))}
        </div>
      </div>

      {/* Agents List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {filteredAgents.map((agent) => {
          const status = agentStatuses[agent.id] || 'waiting';
          const isActive = activeAgentId === agent.id;

          return (
            <div
              key={agent.id}
              className={`p-3 rounded-xl border transition-all flex items-start gap-3 relative overflow-hidden ${
                isActive
                  ? 'bg-indigo-950/40 border-indigo-500/50 shadow-lg shadow-indigo-500/10 ring-1 ring-indigo-500/30'
                  : status === 'done'
                  ? 'bg-slate-900/60 border-slate-800/80 opacity-90'
                  : 'bg-slate-900/30 border-slate-800/50 hover:border-slate-700'
              }`}
            >
              <div className={`p-2 rounded-xl bg-gradient-to-tr ${agent.color} text-white shrink-0 shadow-md`}>
                {getIcon(agent.icon)}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-xs text-slate-200 truncate">{agent.name}</h3>
                  <span className="text-[10px] font-mono text-slate-500">#{agent.id}</span>
                </div>
                <p className="text-[11px] text-slate-400 truncate mt-0.5">{agent.role}</p>

                {/* Status Indicator */}
                <div className="flex items-center gap-1.5 mt-2">
                  {status === 'speaking' && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-medium text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20 animate-pulse">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping"></span> {t.speaking}
                    </span>
                  )}
                  {status === 'done' && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                      <CheckCircle2 className="w-3 h-3" /> {t.done}
                    </span>
                  )}
                  {status === 'waiting' && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-medium text-slate-500 bg-slate-800 px-2 py-0.5 rounded-full">
                      <Clock3 className="w-3 h-3" /> {t.waiting}
                    </span>
                  )}
                  <span className="text-[10px] text-slate-500 ml-auto">{agent.department}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
};

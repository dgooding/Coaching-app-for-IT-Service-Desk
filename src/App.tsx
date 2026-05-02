/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  BarChart3, 
  Users, 
  PlusCircle, 
  Target, 
  LayoutDashboard, 
  Bell, 
  LogOut,
  Search,
  ChevronRight,
  ClipboardList,
  Calendar,
  Filter
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';
import Dashboard from './components/Dashboard';
import CoachingForm from './components/CoachingForm';
import TeamList from './components/TeamList';
import GoalTracker from './components/GoalTracker';
import TechReview from './components/TechReview';
import FollowUpTasks from './components/FollowUpTasks';
import ManagerReport from './components/ManagerReport';
import { TECH_ROSTER, SAMPLE_SESSIONS, SAMPLE_GOALS } from './constants';
import { CoachingSession, SMARTGoal, FrontlineTech } from './types';

type Tab = 'dashboard' | 'team' | 'new-session' | 'goals' | 'review' | 'follow-ups' | 'report';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [simplifiedMode, setSimplifiedMode] = useState(false);
  
  // Initialize state from localStorage or fallback to defaults
  const [sessions, setSessions] = useState<CoachingSession[]>(() => {
    const saved = localStorage.getItem('frontline_sessions');
    return saved ? JSON.parse(saved) : SAMPLE_SESSIONS;
  });
  
  const [goals, setGoals] = useState<SMARTGoal[]>(() => {
    const saved = localStorage.getItem('frontline_goals');
    return saved ? JSON.parse(saved) : SAMPLE_GOALS;
  });
  
  const [roster, setRoster] = useState<FrontlineTech[]>(() => {
    const saved = localStorage.getItem('frontline_roster');
    return saved ? JSON.parse(saved) : TECH_ROSTER;
  });

  const [selectedTech, setSelectedTech] = useState<FrontlineTech | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Persist state to localStorage whenever it changes
  React.useEffect(() => {
    localStorage.setItem('frontline_sessions', JSON.stringify(sessions));
  }, [sessions]);

  React.useEffect(() => {
    localStorage.setItem('frontline_goals', JSON.stringify(goals));
  }, [goals]);

  React.useEffect(() => {
    localStorage.setItem('frontline_roster', JSON.stringify(roster));
  }, [roster]);

  const filteredTechs = roster.filter(t => 
    t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddSession = (session: CoachingSession) => {
    setSessions([session, ...sessions]);
    setActiveTab('dashboard');
  };

  const handleAddTech = (tech: FrontlineTech) => {
    setRoster([...roster, tech]);
  };

  const handleReviewTech = (tech: FrontlineTech) => {
    setSelectedTech(tech);
    setActiveTab('review');
    setSearchQuery(''); // Clear search on selection
  };

  const menuItems = [
    { id: 'dashboard', label: 'Monitor Dashboard', icon: LayoutDashboard },
    { id: 'team', label: 'Frontline Roster', icon: Users },
    { id: 'new-session', label: 'Log Coaching', icon: PlusCircle },
    { id: 'goals', label: 'Performance Goals', icon: Target },
  ];

  return (
    <div className="flex flex-col h-screen bg-slate-100 font-sans text-slate-900 overflow-hidden print:h-auto print:overflow-visible print:bg-white print:block">
      {/* Theme Header */}
      <header className="h-14 bg-slate-900 text-white flex items-center justify-between px-6 shrink-0 shadow-lg z-20 print:hidden">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center font-bold text-sm shadow-inner">FC</div>
          <h1 className="text-lg font-semibold tracking-tight">
            Frontline Coaching Center <span className="text-slate-400 font-normal text-xs ml-2 uppercase tracking-widest opacity-80 decoration-slate-600">Lead Coach Edition</span>
          </h1>
        </div>
        
        <div className="flex items-center gap-6 text-sm">
          <div className="flex flex-col items-end">
            <span className="font-medium text-xs">Daniel Gooding</span>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Lead Performance Coach</span>
          </div>
          <div className="w-9 h-9 rounded-full bg-slate-700 border border-slate-600 flex items-center justify-center relative shadow-sm">
            <div className="w-full h-full bg-blue-500 opacity-20 rounded-full" />
            <span className="absolute text-[10px] font-bold">DG</span>
          </div>
        </div>
      </header>

      <main className="flex flex-1 overflow-hidden print:block print:overflow-visible">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shrink-0 shadow-sm print:hidden">
          <div className="p-4 border-b border-slate-100 bg-slate-50/50">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 block">Quick Navigation</label>
            <div className="relative mb-4">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Find technician..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-200 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 transition-shadow" 
              />
            </div>

            <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
              {filteredTechs.map(tech => (
                <button
                  key={tech.id}
                  onClick={() => handleReviewTech(tech)}
                  className={cn(
                    "w-full flex items-center gap-2 px-2 py-1.5 rounded text-[10px] font-bold transition-all border",
                    selectedTech?.id === tech.id && activeTab === 'review'
                      ? "bg-slate-900 text-white border-slate-900"
                      : "text-slate-600 hover:bg-slate-50 border-transparent"
                  )}
                >
                  <div className={cn(
                    "w-5 h-5 rounded flex items-center justify-center shrink-0",
                    selectedTech?.id === tech.id && activeTab === 'review' ? "bg-slate-700" : "bg-slate-100"
                  )}>
                    {tech.name[0]}
                  </div>
                  <span className="truncate">{tech.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto py-2">
            <nav className="px-2 space-y-0.5">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as Tab)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2 rounded text-xs font-semibold transition-all",
                    activeTab === item.id 
                      ? "bg-blue-50 border-l-4 border-blue-600 text-blue-900 rounded-r shadow-sm" 
                      : "text-slate-600 hover:bg-slate-50 border-l-4 border-transparent"
                  )}
                >
                  <item.icon className={cn("w-4 h-4", activeTab === item.id ? "text-blue-600" : "text-slate-400")} />
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-4 border-t border-slate-100 mt-auto bg-slate-50/30">
            <button 
              onClick={() => {
                setSelectedTech(null);
                setActiveTab('new-session');
              }}
              className="w-full py-2 bg-slate-900 text-white rounded text-xs font-bold uppercase tracking-wider hover:bg-slate-800 transition-colors shadow-md"
            >
              + Launch Session
            </button>
          </div>
        </aside>

        {/* View Port */}
        <section className="flex-1 flex flex-col min-w-0 bg-slate-50 overflow-y-auto print:block print:overflow-visible print:bg-white print:p-0 print:h-auto">
          <div className="p-6 max-w-[1400px] mx-auto w-full print:max-w-none print:w-full print:p-0 print:mx-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab === 'review' ? `review-${selectedTech?.id}` : activeTab}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                {activeTab === 'dashboard' && (
                  <Dashboard 
                    sessions={sessions} 
                    techs={roster} 
                    goals={goals} 
                    onViewFollowUps={() => setActiveTab('follow-ups')}
                    onViewGoals={() => setActiveTab('goals')}
                    simplifiedMode={simplifiedMode}
                    onToggleSimplified={() => setSimplifiedMode(!simplifiedMode)}
                    onReviewTech={handleReviewTech}
                    onPrintReport={() => setActiveTab('report')}
                  />
                )}
                {activeTab === 'report' && (
                  <ManagerReport 
                    sessions={sessions}
                    techs={roster}
                    goals={goals}
                    onBack={() => setActiveTab('dashboard')}
                  />
                )}
                {activeTab === 'new-session' && (
                  <CoachingForm 
                    techs={roster} 
                    initialTech={selectedTech} 
                    onSubmit={handleAddSession} 
                  />
                )}
                {activeTab === 'team' && (
                  <TeamList 
                    techs={roster} 
                    sessions={sessions}
                    onSelect={(tech) => {
                      setSelectedTech(tech);
                      setActiveTab('review');
                    }} 
                    onAddTech={handleAddTech}
                  />
                )}
                {activeTab === 'goals' && (
                  <GoalTracker 
                    goals={goals} 
                    techs={roster}
                    onAddGoal={(goal) => setGoals([goal, ...goals])}
                    onUpdateGoal={(updatedGoal) => {
                      setGoals(goals.map(g => g.id === updatedGoal.id ? updatedGoal : g));
                    }}
                  />
                )}
                {activeTab === 'review' && selectedTech && (
                  <TechReview 
                    tech={selectedTech}
                    sessions={sessions}
                    goals={goals}
                    onAddSession={(tech) => {
                      setSelectedTech(tech);
                      setActiveTab('new-session');
                    }}
                    onViewGoals={() => setActiveTab('goals')}
                  />
                )}
                {activeTab === 'follow-ups' && (
                  <FollowUpTasks 
                    sessions={sessions}
                    techs={roster}
                    onReviewTech={handleReviewTech}
                    onBack={() => setActiveTab('dashboard')}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>
      </main>


      {/* Footer Info Bar */}
      <footer className="h-6 bg-white border-t border-slate-200 px-6 flex items-center justify-between shrink-0 text-[10px] text-slate-500 font-bold uppercase tracking-tighter print:hidden">
        <div className="flex gap-4">
          <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-green-500 rounded-full" /> SHAREPOINT SYNCED</span>
          <span>SYSTEM UPTIME: 99.9%</span>
        </div>
        <div className="flex gap-4">
          <span>ROSTER CACHE: 2M AGO</span>
          <span>V1.0.4 - HIGH DENSITY MODE</span>
        </div>
      </footer>
    </div>
  );
}


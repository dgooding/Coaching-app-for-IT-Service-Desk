import React from 'react';
import { 
  User, 
  Target, 
  Calendar, 
  MessageSquare, 
  TrendingUp, 
  Clock,
  ChevronRight,
  ClipboardCheck
} from 'lucide-react';
import { FrontlineTech, CoachingSession, SMARTGoal } from '../types';
import { cn } from '../lib/utils';

interface TechReviewProps {
  tech: FrontlineTech;
  sessions: CoachingSession[];
  goals: SMARTGoal[];
  onAddSession: (tech: FrontlineTech) => void;
  onViewGoals: () => void;
}

export default function TechReview({ tech, sessions, goals, onAddSession, onViewGoals }: TechReviewProps) {
  const techSessions = sessions.filter(s => s.technicianId === tech.id);
  const techGoals = goals.filter(g => g.technicianId === tech.id);
  
  const stats = {
    totalSessions: techSessions.length,
    averageRating: techSessions.length > 0 
      ? techSessions.filter(s => s.rating === 'Exceeds').length / techSessions.length 
      : 0,
    activeGoals: techGoals.filter(g => g.status === 'In Progress').length,
    lastSession: techSessions[0]?.date
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
      {/* Header Profile */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm flex flex-col md:flex-row md:items-center gap-6">
        <div className="w-20 h-20 bg-slate-900 rounded-lg flex items-center justify-center text-white text-2xl font-bold shadow-lg shrink-0">
          {tech.name.split(' ').map(n => n[0]).join('')}
        </div>
        <div className="flex-1 space-y-1">
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">{tech.name}</h2>
            <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-[10px] font-bold rounded uppercase tracking-widest border border-blue-200">
              {tech.role}
            </span>
          </div>
          <p className="text-sm text-slate-500 font-medium">{tech.email} • {tech.shift} Shift</p>
          <div className="flex flex-wrap gap-4 pt-2">
            <div className="flex items-center gap-1.5 text-xs text-slate-600">
              <User className="w-3.5 h-3.5" />
              <span>Supervisor: {tech.supervisor}</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-600">
              <Calendar className="w-3.5 h-3.5" />
              <span>Member since {new Date(tech.startDate).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
        <button 
          onClick={() => onAddSession(tech)}
          className="bg-slate-900 text-white px-6 py-2.5 rounded font-bold text-xs uppercase tracking-widest hover:bg-slate-800 transition-all shadow-md active:scale-95"
        >
          New Coaching Session
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Metrics & Goals */}
        <div className="lg:col-span-1 space-y-6">
          {/* Quick Metrics */}
          <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm space-y-4">
            <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-50 pb-2">Technical Overview</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Sessions</p>
                <p className="text-xl font-bold text-slate-800">{stats.totalSessions}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Active Goals</p>
                <p className="text-xl font-bold text-blue-600">{stats.activeGoals}</p>
              </div>
            </div>
          </div>

          {/* Goals List */}
          <button 
            onClick={onViewGoals}
            className="w-full text-left bg-slate-900 rounded-lg p-5 shadow-xl text-white space-y-5 hover:bg-slate-800 transition-all group"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Target className="w-3 h-3 text-blue-400" />
                Active Development Goals
              </h3>
              <ChevronRight className="w-3 h-3 text-slate-600 group-hover:text-blue-400 transition-colors" />
            </div>
            <div className="space-y-4">
              {techGoals.length > 0 ? techGoals.map(goal => (
                <div key={goal.id} className="space-y-2">
                  <div className="flex justify-between items-start">
                    <p className="text-xs font-bold text-slate-100 group-hover:text-blue-400 transition-colors">{goal.title}</p>
                    <span className={cn(
                      "text-[8px] font-bold px-1.5 py-0.5 rounded uppercase tracking-tighter",
                      goal.status === 'In Progress' ? "bg-blue-500/20 text-blue-400" : "bg-orange-500/20 text-orange-400"
                    )}>
                      {goal.status}
                    </span>
                  </div>
                  <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                    <div 
                      className="bg-blue-500 h-full rounded-full transition-all duration-1000" 
                      style={{ width: goal.status === 'Completed' ? '100%' : '35%' }} 
                    />
                  </div>
                  <p className="text-[10px] text-slate-500 italic line-clamp-2">{goal.specific}</p>
                  <p className="text-[9px] text-slate-400 font-bold uppercase">Target: {new Date(goal.targetDate).toLocaleDateString()}</p>
                </div>
              )) : (
                <p className="text-xs text-slate-500 italic">No goals assigned yet.</p>
              )}
            </div>
          </button>
        </div>

        {/* Right Column: Sessions History */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-slate-200 rounded-lg shadow-sm flex flex-col min-h-[400px]">
            <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 rounded-t-lg">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest flex items-center gap-2">
                <ClipboardCheck className="w-4 h-4 text-slate-400" />
                Coaching History
              </h3>
              <span className="text-[10px] font-bold text-slate-500 uppercase">{techSessions.length} Entries Logged</span>
            </div>
            <div className="flex-1 overflow-y-auto">
              {techSessions.length > 0 ? (
                <div className="divide-y divide-slate-100">
                  {techSessions.map(session => (
                    <div key={session.id} className="p-5 hover:bg-slate-50 transition-colors group">
                      <div className="flex justify-between items-start mb-3">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-slate-900">{session.type}</span>
                            <span className={cn(
                              "text-[10px] font-bold px-2 py-0.5 rounded border uppercase tracking-tighter",
                              session.rating === 'Exceeds' ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                              session.rating === 'Meets' ? "bg-blue-50 text-blue-700 border-blue-200" :
                              "bg-orange-50 text-orange-700 border-orange-200"
                            )}>
                              {session.rating}
                            </span>
                          </div>
                          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                            {new Date(session.date).toLocaleDateString()} • {session.interactionRef || 'N/A'}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-[9px] font-bold text-slate-400 uppercase mb-0.5">Follow-up Due</p>
                          <p className={cn(
                            "text-xs font-bold",
                            new Date(session.followUpDate) < new Date() ? "text-red-500" : "text-slate-700"
                          )}>
                            {new Date(session.followUpDate).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Performance Highlights</p>
                          <div className="flex flex-wrap gap-1">
                            {session.strengths.map(s => (
                              <span key={s} className="px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded-[2px] text-[9px] font-bold uppercase border border-slate-200">{s}</span>
                            ))}
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Coach Notes</p>
                          <p className="text-xs text-slate-600 line-clamp-2 italic leading-relaxed">
                            {session.coachNotes || (session.format === 'STAR' ? session.result : session.freeFormNotes)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center p-12 opacity-50">
                  <MessageSquare className="w-12 h-12 text-slate-200 mb-4" />
                  <p className="text-sm font-bold text-slate-400 uppercase">No coaching history available</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { 
  Clock, 
  AlertCircle, 
  User, 
  ChevronRight, 
  CheckCircle2,
  Calendar,
  MessageSquare,
  ArrowLeft
} from 'lucide-react';
import { CoachingSession, FrontlineTech } from '../types';
import { cn } from '../lib/utils';

interface FollowUpTasksProps {
  sessions: CoachingSession[];
  techs: FrontlineTech[];
  onReviewTech: (tech: FrontlineTech) => void;
  onBack: () => void;
}

export default function FollowUpTasks({ sessions, techs, onReviewTech, onBack }: FollowUpTasksProps) {
  const overdueFollowUps = sessions.filter(s => {
    const date = new Date(s.followUpDate);
    const now = new Date();
    return date < now && s.rating !== 'Exceeds';
  });

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-500"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Critical Follow-Ups</h2>
            <p className="text-sm text-slate-500 font-medium">Technicians requiring immediate performance review and intervention.</p>
          </div>
        </div>
        <div className="px-4 py-2 bg-orange-100 border border-orange-200 rounded-lg flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-orange-600" />
          <span className="text-xs font-bold text-orange-700 uppercase">{overdueFollowUps.length} Actions Required</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {overdueFollowUps.map((session) => {
          const tech = techs.find(t => t.id === session.technicianId);
          if (!tech) return null;

          return (
            <div 
              key={session.id} 
              className="bg-white border-2 border-slate-200 rounded-xl overflow-hidden hover:border-orange-300 transition-all shadow-sm group"
            >
              <div className="p-5 border-b border-slate-100 flex justify-between items-start bg-slate-50/50">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center text-white text-lg font-bold">
                    {tech.name[0]}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{tech.name}</h3>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{tech.role}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[9px] font-bold text-orange-600 uppercase mb-0.5">Follow-up Due</p>
                  <p className="text-xs font-bold text-slate-900">{new Date(session.followUpDate).toLocaleDateString()}</p>
                </div>
              </div>
              
              <div className="p-5 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                    <p className="text-[9px] font-bold text-slate-400 uppercase mb-1 flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> Last Session
                    </p>
                    <p className="text-xs font-bold text-slate-700">{new Date(session.date).toLocaleDateString()}</p>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                    <p className="text-[9px] font-bold text-slate-400 uppercase mb-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> Rating
                    </p>
                    <p className="text-xs font-bold text-orange-600 uppercase">{session.rating}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-[10px] font-bold text-slate-500 uppercase flex justify-between items-center">
                    Action Items Needed
                    <span className="text-[9px] font-normal normal-case italic text-slate-400">Reference: {session.interactionRef || 'System Audit'}</span>
                  </p>
                  <div className="p-3 bg-orange-50/50 border border-orange-100 rounded-lg">
                    <p className="text-xs text-slate-700 font-medium leading-relaxed italic">
                      "{session.actionItems || "Coach to verify that session goals were met and previous improvements observed."}"
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button 
                    onClick={() => onReviewTech(tech)}
                    className="flex-1 py-2 bg-slate-900 text-white rounded text-[10px] font-bold uppercase tracking-wider hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
                  >
                    View Tech History
                    <ChevronRight className="w-3 h-3" />
                  </button>
                  <button 
                    className="flex-1 py-2 border border-slate-200 text-slate-700 rounded text-[10px] font-bold uppercase tracking-wider hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                    Complete Action
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {overdueFollowUps.length === 0 && (
          <div className="col-span-full py-20 flex flex-col items-center justify-center bg-white border border-dashed border-slate-300 rounded-xl">
            <CheckCircle2 className="w-12 h-12 text-slate-200 mb-4" />
            <h3 className="text-slate-400 font-bold uppercase tracking-widest">Great Work! No Pending Follow-Ups</h3>
            <p className="text-xs text-slate-400 mt-1">All technicians are within their performance windows.</p>
          </div>
        )}
      </div>
    </div>
  );
}

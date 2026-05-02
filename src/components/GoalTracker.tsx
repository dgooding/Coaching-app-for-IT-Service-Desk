import React, { useState } from 'react';
import { 
  Target, 
  Plus, 
  MapPin, 
  MoreVertical, 
  CheckCircle2, 
  Clock,
  ChevronRight,
  TrendingUp,
  Briefcase
} from 'lucide-react';
import { SMARTGoal, FrontlineTech, GoalStatus } from '../types';
import { cn } from '../lib/utils';

interface GoalTrackerProps {
  goals: SMARTGoal[];
  techs: FrontlineTech[];
  onAddGoal: (goal: SMARTGoal) => void;
  onUpdateGoal: (goal: SMARTGoal) => void;
}

export default function GoalTracker({ goals, techs, onAddGoal, onUpdateGoal }: GoalTrackerProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [updatingGoalId, setUpdatingGoalId] = useState<string | null>(null);
  const [progressText, setProgressText] = useState('');
  const [progressDate, setProgressDate] = useState(new Date().toISOString().split('T')[0]);

  const [newGoal, setNewGoal] = useState({
    technicianId: '',
    title: '',
    specific: '',
    measurable: '',
    achievable: '',
    relevant: '',
    timeBound: '',
    targetDate: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const goal: SMARTGoal = {
      ...newGoal,
      id: Math.random().toString(36).substr(2, 9),
      status: 'Not Started',
      progressNotes: []
    };
    onAddGoal(goal);
    setNewGoal({
      technicianId: '',
      title: '',
      specific: '',
      measurable: '',
      achievable: '',
      relevant: '',
      timeBound: '',
      targetDate: ''
    });
    setIsAdding(false);
  };

  const handleLogProgress = (goal: SMARTGoal) => {
    if (!progressText.trim()) return;

    const updatedGoal: SMARTGoal = {
      ...goal,
      progressNotes: [
        ...goal.progressNotes,
        { date: progressDate, text: progressText }
      ],
      status: goal.status === 'Not Started' ? 'In Progress' : goal.status
    };

    onUpdateGoal(updatedGoal);
    setUpdatingGoalId(null);
    setProgressText('');
    setProgressDate(new Date().toISOString().split('T')[0]);
  };

  const handleFinalize = (goal: SMARTGoal) => {
    const updatedGoal: SMARTGoal = {
      ...goal,
      status: 'Completed',
      completionDate: new Date().toISOString().split('T')[0]
    };
    onUpdateGoal(updatedGoal);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-2">
        <div className="flex flex-col">
          <h2 className="text-xl font-bold text-slate-900 tracking-tight leading-none mb-1">Performance Goals</h2>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Frontline Development & Growth Tracking</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="px-6 py-2 bg-slate-900 text-white rounded text-xs font-bold uppercase tracking-widest shadow-lg hover:bg-slate-800 transition-all flex items-center gap-2"
        >
          <Target className="w-4 h-4" />
          Assign Tech Goal
        </button>
      </div>

      {isAdding && (
         <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded border border-slate-200 w-full max-w-2xl shadow-2xl overflow-hidden">
              <form onSubmit={handleSubmit} className="p-8 space-y-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest">Assign Development Objective</h3>
                  <button onClick={() => setIsAdding(false)} className="p-2 text-slate-400 hover:text-slate-600">
                    <Plus className="rotate-45 w-5 h-5" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5 col-span-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Goal Title / Objective Name</label>
                    <input 
                      required
                      placeholder="e.g. AZ-900 Certification" 
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-blue-500"
                      onChange={e => setNewGoal({...newGoal, title: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Frontline Tech</label>
                    <select 
                      required
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-blue-500"
                      onChange={e => setNewGoal({...newGoal, technicianId: e.target.value})}
                    >
                      <option value="">Choose tech...</option>
                      {techs.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Deadline (SLA)</label>
                    <input 
                      type="date" 
                      required
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-blue-500"
                      onChange={e => setNewGoal({...newGoal, targetDate: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-slate-100">
                  <SMARTInput label="S" full="Specific" value={newGoal.specific} onChange={v => setNewGoal({...newGoal, specific: v})} />
                  <SMARTInput label="M" full="Measurable" value={newGoal.measurable} onChange={v => setNewGoal({...newGoal, measurable: v})} />
                  <SMARTInput label="T" full="Time-bound" value={newGoal.timeBound} onChange={v => setNewGoal({...newGoal, timeBound: v})} />
                </div>

                <div className="flex gap-3 justify-end pt-6 border-t border-slate-100">
                  <button type="button" onClick={() => setIsAdding(false)} className="px-4 py-2 text-xs font-bold text-slate-500 uppercase">Discard</button>
                  <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded text-xs font-bold uppercase tracking-widest shadow-md hover:bg-blue-700 transition-all">Establish Goal</button>
                </div>
              </form>
            </div>
         </div>
      )}

      <div className="grid grid-cols-1 gap-4">
        {goals.map((goal) => {
          const tech = techs.find(t => t.id === goal.technicianId);
          return (
            <div key={goal.id} className="bg-white rounded border border-slate-200 shadow-sm overflow-hidden flex flex-col">
              <div className="p-5 border-b border-slate-100 bg-slate-50/30 flex items-start justify-between">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded bg-slate-900 flex items-center justify-center text-white shadow-lg">
                    <Target className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 tracking-tight leading-none mb-1.5">{goal.title}</h3>
                    <div className="flex items-center gap-2">
                       <span className="text-[10px] text-blue-600 font-bold uppercase tracking-widest">{tech?.name}</span>
                       <span className="text-slate-300">•</span>
                       <span className="text-[9px] text-slate-400 font-bold uppercase tracking-tight">{tech?.role}</span>
                    </div>
                  </div>
                </div>
                <div className={cn(
                  "px-2.5 py-1 rounded text-[9px] font-bold uppercase tracking-widest border",
                  goal.status === 'Completed' ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                  goal.status === 'Overdue' ? "bg-red-50 text-red-700 border-red-200" :
                  "bg-orange-50 text-orange-700 border-orange-200"
                )}>
                  {goal.status}
                </div>
              </div>

              <div className="p-5 grid grid-cols-1 md:grid-cols-5 gap-3">
                <GoalPart label="Specific" text={goal.specific} />
                <GoalPart label="Measurable" text={goal.measurable} />
                <GoalPart label="Achievable" text={goal.achievable} />
                <GoalPart label="Relevant" text={goal.relevant} />
                <GoalPart label="Time-bound" text={goal.timeBound} />
              </div>

              {/* Progress History */}
              {goal.progressNotes.length > 0 && (
                <div className="px-5 pb-4 space-y-2">
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                    <TrendingUp className="w-3 h-3" /> Progress Feed
                  </p>
                  <div className="space-y-2 max-h-32 overflow-y-auto pr-2">
                    {goal.progressNotes.map((note, idx) => (
                      <div key={idx} className="p-2.5 bg-slate-50 border border-slate-100 rounded text-[11px] flex gap-3">
                        <span className="font-bold text-slate-400 shrink-0">{new Date(note.date).toLocaleDateString()}</span>
                        <span className="text-slate-600 italic leading-snug">"{note.text}"</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Update Form */}
              {updatingGoalId === goal.id && (
                <div className="px-5 py-4 bg-blue-50/50 border-y border-blue-100 space-y-3 animate-in slide-in-from-top-2 duration-200">
                   <div className="flex justify-between items-center">
                     <p className="text-[10px] font-bold text-blue-800 uppercase tracking-widest">Log Progress Entry</p>
                     <button onClick={() => setUpdatingGoalId(null)} className="text-blue-400 hover:text-blue-600 text-[10px] uppercase font-bold">Cancel</button>
                   </div>
                   <div className="flex gap-3">
                     <input 
                       type="date"
                       className="px-2 py-1.5 bg-white border border-blue-200 rounded text-[11px] font-semibold focus:outline-none focus:ring-1 focus:ring-blue-500"
                       value={progressDate}
                       onChange={e => setProgressDate(e.target.value)}
                     />
                     <input 
                       autoFocus
                       placeholder="What progress was made? e.g. Passed Practice Exam"
                       className="flex-1 px-3 py-1.5 bg-white border border-blue-200 rounded text-[11px] font-medium focus:outline-none focus:ring-1 focus:ring-blue-500"
                       value={progressText}
                       onChange={e => setProgressText(e.target.value)}
                       onKeyDown={e => e.key === 'Enter' && handleLogProgress(goal)}
                     />
                     <button 
                       onClick={() => handleLogProgress(goal)}
                       className="px-4 py-1.5 bg-blue-600 text-white rounded text-[10px] font-bold uppercase tracking-widest shadow-sm hover:bg-blue-700"
                     >
                       Post
                     </button>
                   </div>
                </div>
              )}

              <div className="px-5 py-3 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between">
                <div className="flex gap-6">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Target: <span className="text-slate-800">{new Date(goal.targetDate).toLocaleDateString()}</span></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Velocity: <span className="text-slate-800">{goal.progressNotes.length} Events</span></span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setUpdatingGoalId(goal.id)}
                    className="px-3 py-1 bg-white text-slate-700 rounded text-[10px] font-bold uppercase border border-slate-200 hover:bg-slate-50 transition-colors"
                  >
                    Log Update
                  </button>
                  {goal.status !== 'Completed' && (
                    <button 
                      onClick={() => handleFinalize(goal)}
                      className="px-3 py-1 bg-slate-900 text-white rounded text-[10px] font-bold uppercase shadow-sm hover:bg-slate-800"
                    >
                      Finalize Objective
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SMARTInput({ label, full, value, onChange }: { label: string, full: string, value: string, onChange: (v: string) => void }) {
  return (
    <div className="flex gap-3 items-center">
      <div className="w-8 h-8 rounded bg-slate-900 flex items-center justify-center font-bold text-white text-[10px] shrink-0 shadow-md">
        {label}
      </div>
      <div className="flex-1">
        <input 
          value={value}
          onChange={e => onChange(e.target.value)}
          className="w-full px-2 py-1 text-xs border-b border-slate-200 bg-transparent focus:outline-none focus:border-blue-500 transition-colors font-medium"
          placeholder={`${full} Objective Details...`}
        />
      </div>
    </div>
  );
}

function GoalPart({ label, text }: { label: string, text: string }) {
  return (
    <div className="p-2.5 bg-slate-50/50 rounded border border-slate-100/50">
      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1 leading-none">{label}</p>
      <p className="text-[11px] font-medium text-slate-700 leading-[1.3] line-clamp-2">{text}</p>
    </div>
  );
}

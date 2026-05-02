import React, { useState } from 'react';
import { Mail, Calendar, MapPin, ChevronRight, MessageSquare, ClipboardList, Search, X, UserPlus } from 'lucide-react';
import { FrontlineTech, CoachingSession } from '../types';
import { cn } from '../lib/utils';

interface TeamListProps {
  techs: FrontlineTech[];
  sessions: CoachingSession[];
  onSelect: (tech: FrontlineTech) => void;
  onAddTech: (tech: FrontlineTech) => void;
}

export default function TeamList({ techs, sessions, onSelect, onAddTech }: TeamListProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTech, setNewTech] = useState({
    name: '',
    role: 'Frontline Technician Level 1',
    shift: 'First Shift (7AM - 4PM)',
    timezone: 'EST',
    email: '',
    supervisor: 'Lead Coach',
    startDate: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const tech: FrontlineTech = {
      ...newTech,
      id: `tech-${Date.now()}`,
    };
    onAddTech(tech);
    setShowAddModal(false);
    setNewTech({
      name: '',
      role: 'Frontline Technician Level 1',
      shift: 'First Shift (7AM - 4PM)',
      timezone: 'EST',
      email: '',
      supervisor: 'Lead Coach',
      startDate: new Date().toISOString().split('T')[0]
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-2">
        <div className="flex flex-col">
          <h2 className="text-xl font-bold text-slate-900 tracking-tight leading-none mb-1">Frontline Tech Roster</h2>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Coaching Operations Management</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Find tech..." 
              className="pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-200 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 outline-none"
            />
          </div>
          <button 
            onClick={() => setShowAddModal(true)}
            className="px-4 py-1.5 bg-slate-900 text-white rounded text-xs font-bold uppercase tracking-tighter hover:bg-slate-800 transition-all active:scale-95 shadow-md flex items-center gap-2"
          >
            <UserPlus className="w-3 h-3" />
            + New Tech
          </button>
        </div>
      </div>

      {/* Add Tech Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-md border border-slate-200 animate-in fade-in zoom-in duration-200">
            <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50 rounded-t-lg">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest flex items-center gap-2">
                <UserPlus className="w-4 h-4 text-blue-600" />
                Add New Technician
              </h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Full Name</label>
                <input 
                  required
                  type="text" 
                  value={newTech.name}
                  onChange={e => setNewTech({...newTech, name: e.target.value})}
                  className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded focus:bg-white outline-none focus:ring-1 focus:ring-blue-500"
                  placeholder="e.g. Marcus Aurelius"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Role</label>
                  <select 
                    className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded focus:bg-white outline-none focus:ring-1 focus:ring-blue-500"
                    value={newTech.role}
                    onChange={e => setNewTech({...newTech, role: e.target.value})}
                  >
                    <option>Frontline Technician Level 1</option>
                    <option>Frontline Technician Level 2</option>
                    <option>Lead Technician</option>
                    <option>Clinical Support Specialist</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Shift</label>
                  <select 
                    className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded focus:bg-white outline-none focus:ring-1 focus:ring-blue-500"
                    value={newTech.shift}
                    onChange={e => setNewTech({...newTech, shift: e.target.value})}
                  >
                    <option>First Shift (7AM - 4PM)</option>
                    <option>Mid Shift (11AM - 8PM)</option>
                    <option>Night Shift (10PM - 7AM)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Email Address</label>
                <input 
                  required
                  type="email" 
                  value={newTech.email}
                  onChange={e => setNewTech({...newTech, email: e.target.value})}
                  className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded focus:bg-white outline-none focus:ring-1 focus:ring-blue-500"
                  placeholder="name@frontline.com"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Timezone</label>
                  <select 
                    className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded focus:bg-white outline-none focus:ring-1 focus:ring-blue-500"
                    value={newTech.timezone}
                    onChange={e => setNewTech({...newTech, timezone: e.target.value})}
                  >
                    <option>EST</option>
                    <option>CST</option>
                    <option>MST</option>
                    <option>PST</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Start Date</label>
                  <input 
                    type="date" 
                    value={newTech.startDate}
                    onChange={e => setNewTech({...newTech, startDate: e.target.value})}
                    className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded focus:bg-white outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button 
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2.5 border border-slate-200 text-slate-600 rounded text-[10px] font-bold uppercase tracking-wider hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-2.5 bg-blue-600 text-white rounded text-[10px] font-bold uppercase tracking-wider hover:bg-blue-700 transition-all shadow-md active:scale-95"
                >
                  Add Technician
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {techs.map((tech) => {
          const techSessions = sessions.filter(s => s.technicianId === tech.id);
          const lastSession = techSessions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
          
          return (
            <div 
              key={tech.id} 
              className="group bg-white rounded border border-slate-200 shadow-sm p-4 hover:border-blue-400 hover:shadow-md transition-all cursor-pointer flex gap-4 items-center relative overflow-hidden"
              onClick={() => onSelect(tech)}
            >
              <div className="w-1.5 h-full bg-blue-600 absolute left-0 top-0 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="w-10 h-10 rounded shrink-0 bg-slate-900 flex items-center justify-center text-white text-xs font-bold shadow-inner relative">
                {tech.name.split(' ').map(n => n[0]).join('')}
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full shadow-sm" />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-0.5">
                  <h3 className="text-sm font-bold text-slate-900 truncate">{tech.name}</h3>
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">{tech.shift.split(' ')[0]} SHIFT</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest leading-none">{tech.role}</span>
                  <span className="text-slate-300">•</span>
                  <span className="text-[10px] text-slate-500 font-medium truncate">{tech.email}</span>
                </div>
              </div>

              <div className="text-right shrink-0">
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tight mb-0.5">Recent Session</p>
                <p className="text-[10px] font-bold text-slate-800">
                  {lastSession ? new Date(lastSession.date).toLocaleDateString() : 'N/A'}
                </p>
              </div>

              <div className="pl-2 border-l border-slate-100 opacity-40 group-hover:opacity-100 transition-opacity">
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-500" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-slate-900 rounded-lg p-5 mt-8 shadow-inner border border-slate-800">
         <div className="flex items-center justify-between mb-4">
            <h3 className="text-white text-xs font-bold uppercase tracking-widest flex items-center gap-2">
              <span className="w-1.5 h-4 bg-orange-500 rounded-full" />
              Roster Insights
            </h3>
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">Live Status</span>
         </div>
         <div className="grid grid-cols-3 gap-6">
            <div className="space-y-1">
               <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Active Now</p>
               <p className="text-2xl font-bold text-white">08 <span className="text-xs text-slate-500 font-normal">/ 12</span></p>
            </div>
            <div className="space-y-1">
               <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Pending Coaching</p>
               <p className="text-2xl font-bold text-orange-400">03</p>
            </div>
            <div className="space-y-1">
               <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Coverage Ratio</p>
               <p className="text-2xl font-bold text-blue-400">92%</p>
            </div>
         </div>
      </div>
    </div>
  );
}

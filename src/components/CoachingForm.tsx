import React, { useState } from 'react';
import { 
  Save, 
  X, 
  MapPin, 
  MessageSquare, 
  CheckCircle, 
  Lightbulb,
  ArrowRight,
  Plus
} from 'lucide-react';
import { FrontlineTech, CoachingSession, CoachingType, Rating } from '../types';
import { COACHING_TYPES, TAGS } from '../constants';
import { cn } from '../lib/utils';

interface CoachingFormProps {
  techs: FrontlineTech[];
  initialTech: FrontlineTech | null;
  onSubmit: (session: CoachingSession) => void;
}

export default function CoachingForm({ techs, initialTech, onSubmit }: CoachingFormProps) {
  const [formData, setFormData] = useState({
    technicianId: initialTech?.id || '',
    type: 'Ticket Quality Audit' as CoachingType,
    format: 'STAR' as 'STAR' | 'FREEFORM',
    interactionRef: '',
    situation: '',
    task: '',
    action: '',
    result: '',
    freeFormNotes: '',
    strengths: [] as string[],
    improvements: [] as string[],
    rating: 'Meets' as Rating,
    actionItems: '',
    followUpDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    coachNotes: '',
  });

  const toggleTag = (tag: string, field: 'strengths' | 'improvements') => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].includes(tag) 
        ? prev[field].filter(t => t !== tag)
        : [...prev[field], tag]
    }));
  };

  const handleSumbit = (e: React.FormEvent) => {
    e.preventDefault();
    const newSession: CoachingSession = {
      ...formData,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString(),
    };
    onSubmit(newSession);
    localStorage.removeItem('coaching_entry_draft');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Session Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-slate-900 rounded flex items-center justify-center text-white text-lg font-bold shadow-lg">CS</div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight leading-none mb-1">New Coaching Entry</h2>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Frontline Tech Coaching Workflow</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
           <span className="text-[10px] font-bold px-2 py-1 bg-slate-200 text-slate-600 rounded uppercase tracking-tighter">Draft ID: AUTO-TEMP</span>
        </div>
      </div>

      <form onSubmit={handleSumbit} className="space-y-6 pb-20">
        <div className="grid grid-cols-12 gap-6 items-start">
          {/* Main Left Column (Form Data) */}
          <div className="col-span-12 lg:col-span-8 space-y-6">
            <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-5 space-y-5">
              <div className="flex justify-between items-center mb-2 border-b border-slate-100 pb-3">
                <h2 className="text-sm font-bold text-slate-800 flex items-center gap-2 uppercase tracking-wide">
                  <span className="w-5 h-5 rounded bg-blue-100 text-blue-600 flex items-center justify-center text-[10px]">★</span> 
                  Session Entry Details
                </h2>
                <div className="flex bg-slate-100 p-1 rounded-md">
                  <button
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, format: 'STAR' }))}
                    className={cn(
                      "px-3 py-1 text-[10px] font-bold rounded transition-all uppercase tracking-tighter",
                      formData.format === 'STAR' ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
                    )}
                  >
                    STAR Format
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, format: 'FREEFORM' }))}
                    className={cn(
                      "px-3 py-1 text-[10px] font-bold rounded transition-all uppercase tracking-tighter",
                      formData.format === 'FREEFORM' ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
                    )}
                  >
                    Free Form
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Coaching Type</label>
                  <select 
                    value={formData.type}
                    onChange={e => setFormData({ ...formData, type: e.target.value as CoachingType })}
                    className="w-full p-2 text-xs border border-slate-200 rounded bg-slate-50 focus:bg-white focus:ring-1 focus:ring-blue-500 outline-none transition-all"
                  >
                    {COACHING_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Interaction Ref #</label>
                  <input 
                    type="text" 
                    value={formData.interactionRef}
                    placeholder="e.g. INC-0082721"
                    onChange={e => setFormData({ ...formData, interactionRef: e.target.value })}
                    className="w-full p-2 text-xs border border-slate-200 rounded font-mono focus:ring-1 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>

              {formData.format === 'STAR' ? (
                <div className="space-y-4 pt-2">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600 uppercase flex justify-between items-center group">
                      <span>Situation</span>
                      <span className="font-normal normal-case opacity-40 italic tracking-normal">Context & Problem Statement</span>
                    </label>
                    <textarea 
                      className="w-full p-3 text-xs border border-slate-200 rounded h-16 resize-none bg-slate-50 hover:bg-slate-25 transition-colors focus:bg-white outline-none focus:ring-1 focus:ring-blue-500"
                      placeholder="Context of the interaction or problem statement..."
                      value={formData.situation}
                      onChange={e => setFormData({ ...formData, situation: e.target.value })}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600 uppercase flex justify-between items-center">
                      <span>Task</span>
                      <span className="font-normal normal-case opacity-40 italic tracking-normal">Expected Procedure</span>
                    </label>
                    <textarea 
                      className="w-full p-3 text-xs border border-slate-200 rounded h-16 resize-none bg-slate-50 hover:bg-slate-25 transition-colors focus:bg-white outline-none focus:ring-1 focus:ring-blue-500"
                      placeholder="What was the tech expected to do per SOP?"
                      value={formData.task}
                      onChange={e => setFormData({ ...formData, task: e.target.value })}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600 uppercase flex justify-between items-center">
                      <span>Action</span>
                      <span className="font-normal normal-case opacity-40 italic tracking-normal text-blue-600">Observed Behavior</span>
                    </label>
                    <textarea 
                      className="w-full p-3 text-xs border border-slate-200 rounded h-16 resize-none focus:ring-1 focus:ring-blue-500 outline-none shadow-inner"
                      placeholder="Specific steps taken by the frontline tech..."
                      value={formData.action}
                      onChange={e => setFormData({ ...formData, action: e.target.value })}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600 uppercase flex justify-between items-center">
                      <span>Result</span>
                      <span className="font-normal normal-case opacity-40 italic tracking-normal">Outcome & Impact</span>
                    </label>
                    <textarea 
                      className="w-full p-3 text-xs border border-slate-200 rounded h-16 resize-none focus:ring-1 focus:ring-blue-500 outline-none"
                      placeholder="Outcome of the actions and business impact..."
                      value={formData.result}
                      onChange={e => setFormData({ ...formData, result: e.target.value })}
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-1 pt-2">
                  <label className="text-[10px] font-bold text-slate-600 uppercase flex justify-between items-center">
                    <span>Performance Narrative</span>
                    <span className="font-normal normal-case opacity-40 italic tracking-normal">Free-form Coaching Documentation</span>
                  </label>
                  <textarea 
                    className="w-full p-4 text-xs border border-slate-200 rounded h-[348px] resize-none bg-slate-50 hover:bg-slate-25 transition-colors focus:bg-white outline-none focus:ring-1 focus:ring-blue-500 leading-relaxed"
                    placeholder="Enter comprehensive coaching notes, behavioral observations, or general feedback here..."
                    value={formData.freeFormNotes}
                    onChange={e => setFormData({ ...formData, freeFormNotes: e.target.value })}
                  />
                </div>
              )}
            </div>

            <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-5 space-y-4">
               <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-50 pb-2">Growth Matrix / Tagging</h3>
               <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-emerald-600 uppercase tracking-tighter">Strengths Identified</label>
                    <div className="flex flex-wrap gap-1.5">
                      {TAGS.map(tag => (
                        <button
                          key={`s-${tag}`}
                          type="button"
                          onClick={() => toggleTag(tag, 'strengths')}
                          className={cn(
                            "px-2 py-1 rounded text-[9px] font-bold uppercase transition-all border",
                            formData.strengths.includes(tag)
                              ? "bg-emerald-600 text-white border-emerald-600 shadow-md"
                              : "bg-slate-50 text-slate-500 border-slate-200 hover:border-emerald-300"
                          )}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-orange-600 uppercase tracking-tighter">Growth Opportunities</label>
                    <div className="flex flex-wrap gap-1.5">
                      {TAGS.map(tag => (
                        <button
                          key={`i-${tag}`}
                          type="button"
                          onClick={() => toggleTag(tag, 'improvements')}
                          className={cn(
                            "px-2 py-1 rounded text-[9px] font-bold uppercase transition-all border",
                            formData.improvements.includes(tag)
                              ? "bg-orange-600 text-white border-orange-600 shadow-md"
                              : "bg-slate-50 text-slate-500 border-slate-200 hover:border-orange-300"
                          )}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>
               </div>
            </div>
          </div>

          {/* Right Column (Control Panel) */}
          <div className="col-span-12 lg:col-span-4 space-y-6 sticky top-6">
            <div className="bg-slate-900 rounded-lg p-5 shadow-xl text-white space-y-6">
               <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Frontline Tech</label>
                    <select 
                      value={formData.technicianId}
                      onChange={e => setFormData({ ...formData, technicianId: e.target.value })}
                      className="w-full p-2.5 text-xs bg-slate-800 border border-slate-700 rounded text-slate-100 outline-none focus:ring-2 focus:ring-blue-500/50"
                      required
                    >
                      <option value="">Select Tech...</option>
                      {techs.map(t => (
                        <option key={t.id} value={t.id}>{t.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Follow-up Due</label>
                    <input 
                      type="date" 
                      value={formData.followUpDate}
                      onChange={e => setFormData({ ...formData, followUpDate: e.target.value })}
                      className="w-full p-2.5 text-xs bg-slate-800 border border-slate-700 rounded text-slate-100 outline-none focus:ring-2 focus:ring-blue-500/50"
                    />
                  </div>
               </div>

               <div className="pt-6 border-t border-slate-800">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 block">Performance Rating</label>
                  <div className="grid grid-cols-1 gap-2">
                    {(['Exceeds', 'Meets', 'Needs Improvement', 'Does Not Meet'] as Rating[]).map(r => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setFormData({ ...formData, rating: r })}
                        className={cn(
                          "w-full px-3 py-2 rounded text-[10px] font-bold uppercase tracking-wide transition-all text-left border",
                          formData.rating === r
                            ? "bg-blue-600 text-white border-blue-500 shadow-lg"
                            : "bg-slate-800 text-slate-400 border-slate-700 hover:border-slate-500"
                        )}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
               </div>

               <div className="pt-6">
                  <button 
                    type="submit"
                    className="w-full py-3 bg-blue-600 text-white rounded font-bold text-xs uppercase tracking-widest shadow-lg hover:bg-blue-500 transition-all flex items-center justify-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    Submit Session
                  </button>
                  <button 
                    type="button" 
                    className="w-full mt-3 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest hover:text-white transition-colors"
                  >
                    Draft & Exit
                  </button>
               </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
               <h4 className="text-[10px] font-bold text-amber-800 uppercase mb-2">Compliance Alert</h4>
               <p className="text-[10px] text-amber-700 leading-relaxed font-medium">This session will be recorded to the SharePoint backend. Ensure STAR fields meet the 500-char descriptive minimum for auditing.</p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

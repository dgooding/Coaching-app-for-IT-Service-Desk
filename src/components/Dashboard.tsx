import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';
import { TrendingUp, AlertCircle, CheckCircle2, Clock, Printer } from 'lucide-react';
import { CoachingSession, FrontlineTech, SMARTGoal } from '../types';
import { cn } from '../lib/utils';

interface DashboardProps {
  sessions: CoachingSession[];
  techs: FrontlineTech[];
  goals: SMARTGoal[];
  onViewFollowUps: () => void;
  onViewGoals: () => void;
  simplifiedMode: boolean;
  onToggleSimplified: () => void;
  onReviewTech: (tech: FrontlineTech) => void;
  onPrintReport: () => void;
}

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

export default function Dashboard({ 
  sessions, 
  techs, 
  goals, 
  onViewFollowUps, 
  onViewGoals,
  simplifiedMode,
  onToggleSimplified,
  onReviewTech,
  onPrintReport
}: DashboardProps) {
  // Aggregate data for charts
  const ratingDistribution = [
    { name: 'Exceeds', count: sessions.filter(s => s.rating === 'Exceeds').length, color: '#10B981' },
    { name: 'Meets', count: sessions.filter(s => s.rating === 'Meets').length, color: '#3B82F6' },
    { name: 'Needs Imp.', count: sessions.filter(s => s.rating === 'Needs Improvement').length, color: '#F59E0B' },
    { name: 'Below Std.', count: sessions.filter(s => s.rating === 'Does Not Meet').length, color: '#EF4444' },
  ];

  const typeData = Array.from(new Set(sessions.map(s => s.type))).map(type => ({
    name: type,
    value: sessions.filter(s => s.type === type).length
  }));

  const overdueFollowUps = sessions.filter(s => {
    const date = new Date(s.followUpDate);
    const now = new Date();
    return date < now && s.rating !== 'Exceeds';
  });

  const improvementAreas = sessions.reduce((acc: {[key: string]: number}, session) => {
    session.improvements.forEach(area => {
      acc[area] = (acc[area] || 0) + 1;
    });
    return acc;
  }, {});

  const topOpportunities = Object.entries(improvementAreas)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* View Toggle */}
      <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div>
          <h2 className="text-sm font-bold text-slate-800 uppercase tracking-widest">Control Center</h2>
          <p className="text-[10px] text-slate-500 font-medium">Toggle between team analytics and a simplified action-first workflow.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={onPrintReport}
            className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold transition-all border border-slate-200 shadow-sm uppercase tracking-wider"
          >
            <Printer className="w-3.5 h-3.5" />
            Print Report
          </button>
          <button 
            onClick={onToggleSimplified}
            className={cn(
              "flex items-center gap-3 px-4 py-2 rounded-lg text-xs font-bold transition-all border shadow-sm uppercase tracking-wider",
              simplifiedMode 
                ? "bg-slate-900 text-white border-slate-900" 
                : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
            )}
          >
            {simplifiedMode ? "Exit Focus Mode" : "Enter Coach Focus Mode"}
          </button>
        </div>
      </div>

      {simplifiedMode ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {techs.map(tech => {
            const techGoals = goals.filter(g => g.technicianId === tech.id && g.status !== 'Completed');
            const alert = overdueFollowUps.find(s => s.technicianId === tech.id);
            const latestSession = sessions
              .filter(s => s.technicianId === tech.id)
              .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];

            return (
              <div key={tech.id} className="bg-white border-2 border-slate-200 rounded-xl overflow-hidden hover:border-blue-300 transition-all group flex flex-col">
                <div className="p-4 border-b border-slate-100 flex justify-between items-start bg-slate-50/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-900 rounded flex items-center justify-center text-white text-sm font-bold">
                      {tech.name[0]}
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-slate-900">{tech.name}</h3>
                      <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest leading-none mt-0.5">{tech.role}</p>
                    </div>
                  </div>
                  {alert && (
                    <div className="px-1.5 py-0.5 bg-orange-100 border border-orange-200 rounded text-[8px] font-bold text-orange-700 uppercase flex items-center gap-1">
                      <AlertCircle className="w-2.5 h-2.5" /> Action Due
                    </div>
                  )}
                </div>

                <div className="p-4 space-y-4 flex-1">
                  {/* Goal Progress */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-[9px] font-bold text-slate-500 uppercase tracking-tighter">
                      <span>Active Goal Pulse</span>
                      <span className="text-blue-600">Strategic</span>
                    </div>
                    {techGoals.length > 0 ? (
                      <button 
                        onClick={onViewGoals}
                        className="w-full text-left p-2.5 bg-slate-50 border border-slate-100 rounded-lg hover:border-blue-200 transition-colors group/goal"
                      >
                        <p className="text-[11px] font-bold text-slate-800 line-clamp-1 mb-1.5">{techGoals[0].title}</p>
                        <div className="w-full h-1 bg-slate-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-blue-500 rounded-full" 
                            style={{ width: techGoals[0].status === 'In Progress' ? '45%' : '5%' }} 
                          />
                        </div>
                      </button>
                    ) : (
                      <div className="p-2.5 border border-dashed border-slate-200 rounded-lg flex items-center justify-center">
                        <span className="text-[10px] text-slate-400 font-bold italic uppercase tracking-widest">No Active Goals</span>
                      </div>
                    )}
                  </div>

                  {/* Last Session Status */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-slate-50 p-2 rounded border border-slate-100">
                      <p className="text-[8px] font-bold text-slate-400 uppercase mb-0.5">Last Rating</p>
                      <p className={cn(
                        "text-[10px] font-bold uppercase",
                        latestSession?.rating === 'Exceeds' ? "text-emerald-600" :
                        latestSession?.rating === 'Meets' ? "text-blue-600" : "text-orange-600"
                      )}>
                        {latestSession?.rating || 'N/A'}
                      </p>
                    </div>
                    <div className="bg-slate-50 p-2 rounded border border-slate-100">
                      <p className="text-[8px] font-bold text-slate-400 uppercase mb-0.5">Last Observed</p>
                      <p className="text-[10px] font-bold text-slate-700">
                        {latestSession ? new Date(latestSession.date).toLocaleDateString() : 'Never'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-slate-50/50 border-t border-slate-100 grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => onReviewTech(tech)}
                    className="py-1.5 bg-slate-900 text-white rounded text-[9px] font-bold uppercase tracking-wider hover:bg-slate-800"
                  >
                    Coach Now
                  </button>
                  <button 
                    onClick={onViewGoals}
                    className="py-1.5 bg-white border border-slate-200 text-slate-700 rounded text-[9px] font-bold uppercase tracking-wider hover:bg-slate-50"
                  >
                    Update Goals
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <>
          {/* Top Banner Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-28 shrink-0">
        <div className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col justify-center shadow-sm">
          <div className="text-[10px] font-bold text-slate-500 uppercase flex justify-between items-center">
            Monthly Frequency
            <TrendingUp className="w-3 h-3 text-blue-500" />
          </div>
          <div className="text-2xl font-bold text-blue-600">
            {sessions.length} <span className="text-xs text-slate-400 font-normal">/ 20 Sessions</span>
          </div>
          <div className="w-full h-1.5 bg-slate-100 rounded-full mt-2">
            <div 
              className="h-full bg-blue-500 rounded-full transition-all duration-500" 
              style={{ width: `${Math.min((sessions.length / 20) * 100, 100)}%` }}
            />
          </div>
        </div>

        <button 
          onClick={onViewFollowUps}
          className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col justify-center shadow-sm border-l-4 border-l-orange-400 hover:bg-slate-50 transition-colors text-left"
        >
          <div className="text-[10px] font-bold text-slate-500 uppercase">Follow-ups Due</div>
          <div className="text-2xl font-bold text-slate-800">{overdueFollowUps.length.toString().padStart(2, '0')}</div>
          <div className="text-[10px] text-orange-600 font-bold mt-1 uppercase tracking-tighter">
            {overdueFollowUps.length > 0 ? "⚠️ Action Required Immediately" : "✓ All Caught Up"}
          </div>
        </button>

        <div className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col justify-center shadow-sm border-l-4 border-l-emerald-500">
          <div className="text-[10px] font-bold text-slate-500 uppercase">Team Recognition</div>
          <div className="text-2xl font-bold text-emerald-600">
            {sessions.filter(s => s.rating === 'Exceeds').length} <span className="text-xs text-slate-400 font-normal">High Perf.</span>
          </div>
          <div className="text-[10px] text-emerald-600 font-bold mt-1 uppercase tracking-tighter">
            Positive Momentum
          </div>
        </div>

        <button 
          onClick={onViewGoals}
          className="bg-slate-900 border border-slate-800 rounded-lg p-4 flex flex-col justify-center shadow-lg hover:bg-slate-800 transition-colors text-left"
        >
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Development Goals</div>
          <div className="text-2xl font-bold text-white">{goals.filter(g => g.status === 'In Progress').length}</div>
          <div className="text-[10px] text-blue-400 font-bold mt-1 uppercase tracking-tighter">
            Strategic Growth
          </div>
        </button>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Main Chart Section */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm h-80 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest flex items-center gap-2">
                <span className="w-1.5 h-4 bg-emerald-500 rounded-full" />
                Quality Benchmarking: Rating Distribution
              </h3>
              <div className="flex gap-2">
                <span className="text-[10px] bg-slate-100 px-2 py-1 rounded font-bold text-slate-500 tracking-tighter">ALL-TIME AGGREGATE</span>
              </div>
            </div>
            <div className="flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ratingDistribution}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                  <XAxis dataKey="name" fontSize={10} fontWeight="600" tickLine={false} axisLine={false} />
                  <YAxis fontSize={10} fontWeight="600" tickLine={false} axisLine={false} />
                  <Tooltip 
                    cursor={{ fill: 'rgba(59, 130, 246, 0.05)' }} 
                    contentStyle={{ fontSize: '10px', borderRadius: '4px', border: '1px solid #E2E8F0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="count" radius={[2, 2, 0, 0]} barSize={48}>
                    {ratingDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden flex-1">
            <div className="px-5 py-3 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
              <h3 className="text-[11px] font-bold text-slate-700 uppercase tracking-widest">Recent Activity Logs</h3>
              <button className="text-[10px] font-bold text-blue-600 hover:underline">EXTENDED LOGS →</button>
            </div>
            <div className="divide-y divide-slate-100 h-64 overflow-y-auto">
              {sessions.map((session) => {
                const tech = techs.find(t => t.id === session.technicianId);
                return (
                  <div key={session.id} className="p-3 hover:bg-slate-50 transition-colors flex items-center gap-4">
                    <div className="w-8 h-8 rounded shrink-0 bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 font-bold text-[10px]">
                      {tech?.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-slate-900 truncate">{tech?.name}</p>
                      <p className="text-[10px] text-slate-500 font-medium uppercase tracking-tight">{session.type} &bull; {new Date(session.date).toLocaleDateString()}</p>
                    </div>
                    <div className={cn(
                      "px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-widest border",
                      session.rating === 'Exceeds' ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                      session.rating === 'Meets' ? "bg-blue-50 text-blue-700 border-blue-200" :
                      "bg-orange-50 text-orange-700 border-orange-200"
                    )}>
                      {session.rating}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Dense Sidebar Metrics */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="bg-slate-900 rounded-lg p-5 shadow-2xl flex flex-col h-[400px]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white text-[11px] font-bold uppercase tracking-widest flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" /> Critical Follow-Ups
              </h3>
              <button 
                onClick={onViewFollowUps}
                className="text-[9px] font-bold text-blue-400 hover:text-blue-300 uppercase tracking-tighter"
              >
                View All →
              </button>
            </div>
            <div className="space-y-3 overflow-y-auto flex-1 pr-2">
              {overdueFollowUps.length > 0 ? overdueFollowUps.map(o => (
                <div 
                  key={o.id} 
                  onClick={onViewFollowUps}
                  className="p-3 rounded bg-slate-800 border-l-2 border-orange-500 hover:bg-slate-750 transition-colors cursor-pointer group"
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-xs font-bold text-white">{techs.find(t => t.id === o.technicianId)?.name}</span>
                    <span className="text-[10px] px-1.5 py-0.5 bg-orange-500/20 text-orange-400 rounded font-bold uppercase">Overdue</span>
                  </div>
                  <p className="text-[10px] text-slate-400 leading-relaxed font-medium">Verify completion of action items from {new Date(o.date).toLocaleDateString()}. Ref: {o.interactionRef || 'N/A'}</p>
                </div>
              )) : (
                <div className="flex flex-col items-center justify-center h-full opacity-60">
                   <CheckCircle2 className="w-8 h-8 text-slate-700 mb-2" />
                   <p className="text-[10px] text-slate-500 uppercase font-bold">No Pending Follow-ups</p>
                </div>
              )}
            </div>
            
            <div className="mt-6 pt-4 border-t border-slate-800">
               <div className="bg-white/5 rounded-lg p-3">
                  <div className="text-[9px] font-bold text-slate-500 uppercase mb-3 flex justify-between">
                    Coaching Mix
                    <span className="text-blue-400">DISTRIBUTION</span>
                  </div>
                  <div className="h-28 relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={typeData}
                          innerRadius={30}
                          outerRadius={45}
                          paddingAngle={4}
                          dataKey="value"
                        >
                          {typeData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
               </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm min-h-[220px]">
             <h3 className="text-[11px] font-bold text-slate-800 uppercase tracking-widest mb-4 flex justify-between items-center">
               Opportunity Analysis
               <span className="text-[8px] bg-orange-100 text-orange-700 px-1.5 py-0.5 rounded border border-orange-200">Needs Attention</span>
             </h3>
             <div className="space-y-4">
                {topOpportunities.length > 0 ? topOpportunities.map(([area, count]) => (
                  <div key={area} className="space-y-1.5">
                    <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase tracking-tight">
                      <span className="truncate pr-2">{area}</span>
                      <span className="text-slate-800 whitespace-nowrap">{count} Instances</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-orange-500 rounded-full transition-all duration-1000 ease-out" 
                        style={{ width: `${Math.min((count / sessions.length) * 150, 100)}%` }} 
                      />
                    </div>
                  </div>
                )) : (
                  <div className="flex flex-col items-center justify-center pt-8 opacity-40">
                    <CheckCircle2 className="w-8 h-8 text-slate-300 mb-2" />
                    <p className="text-[10px] text-slate-500 uppercase font-bold">No trending issues</p>
                  </div>
                )}
             </div>
             {topOpportunities.length > 0 && (
               <p className="mt-4 text-[9px] text-slate-400 italic leading-tight">
                 * Insights generated from {sessions.length} aggregated coaching sessions.
               </p>
             )}
          </div>
        </div>
      </div>
    </>
  )}
    </div>
  );
}

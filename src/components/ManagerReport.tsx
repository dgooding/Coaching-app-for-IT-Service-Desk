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
  Legend
} from 'recharts';
import { 
  Printer, 
  ArrowLeft, 
  TrendingUp, 
  Target, 
  Award, 
  AlertCircle,
  FileText,
  Calendar
} from 'lucide-react';
import { CoachingSession, FrontlineTech, SMARTGoal } from '../types';
import { cn } from '../lib/utils';

interface ManagerReportProps {
  sessions: CoachingSession[];
  techs: FrontlineTech[];
  goals: SMARTGoal[];
  onBack: () => void;
}

export default function ManagerReport({ sessions, techs, goals, onBack }: ManagerReportProps) {
  // Data Calculation
  const totalSessions = sessions.length;
  const avgRating = sessions.length > 0 ? (
    sessions.reduce((acc, s) => {
      if (s.rating === 'Exceeds') return acc + 4;
      if (s.rating === 'Meets') return acc + 3;
      if (s.rating === 'Needs Improvement') return acc + 2;
      return acc + 1;
    }, 0) / sessions.length
  ).toFixed(1) : '0';

  const ratingDistribution = [
    { name: 'Exceeds', count: sessions.filter(s => s.rating === 'Exceeds').length, color: '#10B981' },
    { name: 'Meets', count: sessions.filter(s => s.rating === 'Meets').length, color: '#3B82F6' },
    { name: 'Needs Imp.', count: sessions.filter(s => s.rating === 'Needs Improvement').length, color: '#F59E0B' },
    { name: 'Below Std.', count: sessions.filter(s => s.rating === 'Does Not Meet').length, color: '#EF4444' },
  ];

  const improvementAreas = sessions.reduce((acc: {[key: string]: number}, session) => {
    session.improvements.forEach(area => {
      acc[area] = (acc[area] || 0) + 1;
    });
    return acc;
  }, {});

  const topOpportunities = Object.entries(improvementAreas)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([name, count]) => ({ name, count }));

  const goalStats = {
    total: goals.length,
    completed: goals.filter(g => g.status === 'Completed').length,
    inProgress: goals.filter(g => g.status === 'In Progress').length,
    notStarted: goals.filter(g => g.status === 'Not Started').length
  };

  const goalPieData = [
    { name: 'Completed', value: goalStats.completed, color: '#10B981' },
    { name: 'In Progress', value: goalStats.inProgress, color: '#3B82F6' },
    { name: 'Not Started', value: goalStats.notStarted, color: '#94A3B8' }
  ].filter(d => d.value > 0);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20 print:p-0 print:space-y-6 print:max-w-none print:w-full">
      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          @page {
            margin: 15mm;
            size: auto;
          }
          body { 
            background: white !important;
            width: 1024px !important;
            margin: 0 auto !important;
          }
          .print-break-inside-avoid { page-break-inside: avoid; }
          .print-forced-colors { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .recharts-responsive-container {
            min-height: 250px !important;
          }
          /* Hide shadows for cleaner print */
          .shadow-sm, .shadow-lg, .shadow-xl {
            box-shadow: none !important;
          }
          /* Ensure grid columns are maintained */
          .print\\:grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
          .print\\:grid-cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)) !important; }
        }
      `}} />
      
      {/* Header - Hidden in Print */}
      <div className="flex items-center justify-between print:hidden">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Managerial Insight Report</h1>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">Personnel Development & Quality Assurance</p>
          </div>
        </div>
        <button 
          onClick={handlePrint}
          className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 text-white rounded-lg text-xs font-bold uppercase tracking-widest shadow-lg hover:bg-slate-800 transition-all"
        >
          <Printer className="w-4 h-4" />
          Generate PDF / Print
        </button>
      </div>

      {/* Print-only Header */}
      <div className="hidden print:block border-b-2 border-slate-900 pb-6 mb-8">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-black text-slate-900 uppercase italic leading-none">Frontline Coaching Center</h1>
            <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mt-2">Executive Performance Summary Report</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold text-slate-400 uppercase">Report Generated On</p>
            <p className="text-sm font-bold text-slate-900">{new Date().toLocaleDateString()} at {new Date().toLocaleTimeString()}</p>
          </div>
        </div>
      </div>

      {/* Executive Summary Stats */}
      <div className="grid grid-cols-4 gap-6 print:grid-cols-4 print:gap-4 print-break-inside-avoid">
        <SummaryCard 
          icon={<FileText className="w-5 h-5 text-blue-500" />}
          label="Total Interventions"
          value={totalSessions.toString()}
          trend="Volume"
        />
        <SummaryCard 
          icon={<Award className="w-5 h-5 text-emerald-500" />}
          label="Avg Quality Rating"
          value={`${avgRating}/4.0`}
          trend="Benchmark"
        />
        <SummaryCard 
          icon={<Target className="w-5 h-5 text-blue-600" />}
          label="Development Goals"
          value={goals.length.toString()}
          trend="Strategic"
        />
        <SummaryCard 
          icon={<AlertCircle className="w-5 h-5 text-orange-500" />}
          label="Active Progress"
          value={`${((goalStats.completed / (goalStats.total || 1)) * 100).toFixed(0)}%`}
          trend="Completion"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 print:grid-cols-2 print:gap-4">
        {/* Quality Distribution */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col h-[400px] print-break-inside-avoid print:h-auto print:min-h-[300px]">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest mb-6 flex items-center gap-2 border-l-4 border-emerald-500 pl-3">
            Quality Distribution Benchmark
          </h3>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ratingDistribution} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" fontSize={10} fontWeight="700" tickLine={false} axisLine={false} />
                <YAxis fontSize={10} fontWeight="700" tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{ fill: '#F8FAFC' }}
                  contentStyle={{ borderRadius: '8px', border: '1px solid #E2E8F0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="count" radius={[4, 4, 0, 0]} barSize={60}>
                  {ratingDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-4 text-[10px] text-slate-500 font-medium italic border-t pt-4">
            Analysis based on {totalSessions} recent unique coaching assessments across all departments.
          </p>
        </div>

        {/* Opportunity Trends */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col h-[400px] print-break-inside-avoid print:h-auto print:min-h-[300px]">
           <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest mb-6 flex items-center gap-2 border-l-4 border-orange-500 pl-3">
            Top Improvement Opportunities
          </h3>
          <div className="flex-1 space-y-5 overflow-y-auto pr-2">
            {topOpportunities.map((op, i) => (
              <div key={op.name} className="space-y-2">
                <div className="flex justify-between items-center text-[11px] font-bold">
                  <span className="text-slate-700">{op.name}</span>
                  <span className="text-slate-400 bg-slate-100 px-2 py-0.5 rounded">{op.count} Instances</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden print-forced-colors">
                  <div 
                    className={cn(
                      "h-full rounded-full transition-all duration-1000 print-forced-colors",
                      i === 0 ? "bg-orange-500" : i === 1 ? "bg-orange-400" : "bg-orange-300"
                    )}
                    style={{ width: `${(op.count / totalSessions) * 100}%` }}
                  />
                </div>
              </div>
            ))}
            {topOpportunities.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center opacity-40">
                <TrendingUp className="w-10 h-10 text-slate-300 mb-3" />
                <p className="text-[11px] font-bold uppercase text-slate-400 italic">Insufficient Data Trending</p>
              </div>
            )}
          </div>
          <p className="mt-4 text-[10px] text-slate-500 font-medium italic border-t pt-4">
            Aggregated improvement points identified during coaching observations.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 print:grid-cols-1 print:gap-4">
        {/* Goal Progress Ring */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[320px] flex flex-col print-break-inside-avoid">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest mb-6">Strategic Goal Status</h3>
          <div className="flex-1 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={goalPieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {goalPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend 
                  verticalAlign="bottom" 
                  align="center" 
                  iconSize={8} 
                  wrapperStyle={{ fontSize: '10px', fontWeight: 'bold', paddingTop: '20px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Detailed Stats Column */}
        <div className="lg:col-span-2 bg-slate-900 rounded-xl p-8 text-white shadow-xl flex flex-col justify-between print-break-inside-avoid print-forced-colors">
           <div className="space-y-6">
             <h3 className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-2">Team Readiness Sentiment</h3>
             <div className="grid grid-cols-2 gap-x-12 gap-y-8">
               <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Coaching Coverage</p>
                  <p className="text-3xl font-black text-white">{Math.round((techs.length > 0 ? (new Set(sessions.map(s => s.technicianId)).size / techs.length) : 0) * 100)}%</p>
                  <p className="text-[9px] text-slate-500 italic mt-1">Percentage of team members receiving at least one intervention this month.</p>
               </div>
               <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Strategic Goal Density</p>
                  <p className="text-3xl font-black text-white">{(goals.length / (techs.length || 1)).toFixed(1)}</p>
                  <p className="text-[9px] text-slate-500 italic mt-1">Average number of active SMART goals assigned per technician head.</p>
               </div>
               <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Excellence Ratio</p>
                  <p className="text-3xl font-black text-emerald-400">{Math.round((sessions.filter(s => s.rating === 'Exceeds').length / (totalSessions || 1)) * 100)}%</p>
                  <p className="text-[9px] text-slate-500 italic mt-1">Proportion of assessments resulting in a top-tier performance rating.</p>
               </div>
               <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Retention Watch</p>
                  <p className="text-3xl font-black text-orange-400">{sessions.filter(s => s.rating === 'Does Not Meet').length}</p>
                  <p className="text-[9px] text-slate-500 italic mt-1">Number of critical failed assessments requiring immediate HR intervention.</p>
               </div>
             </div>
           </div>
           <div className="mt-8 pt-8 border-t border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                 <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                 <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">System Health: Optimal</span>
              </div>
              <p className="text-[9px] text-slate-600 font-medium">Internal Property of Frontline Coaching Center • Not for Public Distribution</p>
           </div>
        </div>
      </div>

      {/* Representative Progress List - High level */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm print-break-inside-avoid">
        <div className="p-5 border-b border-slate-100 flex justify-between items-center">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest flex items-center gap-2">
              <Award className="w-4 h-4 text-emerald-500" /> Organizational Talent Matrix
            </h3>
        </div>
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-[10px] font-bold text-slate-500 uppercase tracking-tighter">
            <tr>
              <th className="px-6 py-3">Technician</th>
              <th className="px-6 py-3">Latest Assessment</th>
              <th className="px-6 py-3">Rating</th>
              <th className="px-6 py-3">Goal Progress</th>
              <th className="px-6 py-3 text-right">Trend</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {techs.map(tech => {
               const techSessions = sessions.filter(s => s.technicianId === tech.id);
               const latest = techSessions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
               const techGoals = goals.filter(g => g.technicianId === tech.id);
               const completedGoals = techGoals.filter(g => g.status === 'Completed').length;

               return (
                 <tr key={tech.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="text-xs font-bold text-slate-900">{tech.name}</p>
                      <p className="text-[9px] text-slate-500 font-bold uppercase">{tech.role}</p>
                    </td>
                    <td className="px-6 py-4 text-xs font-medium text-slate-600">
                      {latest ? new Date(latest.date).toLocaleDateString() : 'No Sessions'}
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "text-[10px] font-bold uppercase px-2 py-0.5 rounded print-forced-colors",
                        latest?.rating === 'Exceeds' ? "bg-emerald-100 text-emerald-700" :
                        latest?.rating === 'Meets' ? "bg-blue-100 text-blue-700" :
                        latest?.rating === 'Needs Improvement' ? "bg-orange-100 text-orange-700" :
                        "bg-slate-100 text-slate-400"
                      )}>
                        {latest?.rating || 'Unrated'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1 bg-slate-100 rounded-full overflow-hidden print-forced-colors">
                           <div className="h-full bg-blue-500 print-forced-colors" style={{ width: techGoals.length > 0 ? `${(completedGoals / techGoals.length) * 100}%` : '0%' }} />
                        </div>
                        <span className="text-[10px] font-bold text-slate-500">{completedGoals}/{techGoals.length}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                       <TrendingUp className={cn(
                         "w-4 h-4 ml-auto",
                         latest?.rating === 'Exceeds' ? "text-emerald-500" : "text-slate-300"
                       )} />
                    </td>
                 </tr>
               )
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SummaryCard({ icon, label, value, trend }: { icon: React.ReactNode, label: string, value: string, trend: string }) {
  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between group hover:border-blue-200 transition-colors print-forced-colors">
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 bg-slate-50 rounded-lg">{icon}</div>
        <span className="text-[8px] font-black uppercase text-slate-400 tracking-widest">{trend}</span>
      </div>
      <div>
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter mb-0.5">{label}</p>
        <p className="text-2xl font-black text-slate-900 tracking-tight">{value}</p>
      </div>
    </div>
  );
}

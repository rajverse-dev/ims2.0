import React from 'react';
import { 
  ClipboardList, 
  TrendingUp, 
  Award, 
  Target, 
  Search, 
  Filter, 
  ChevronRight,
  MoreVertical,
  CheckCircle2,
  BookOpen,
  PieChart as PieIcon,
  ShieldCheck,
  Download
} from 'lucide-react';
import { motion } from 'framer-motion';
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip as RechartsTooltip,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';

const Marks = () => {
  const marksSummary = [
    { name: 'Assignments', score: 92, fill: '#00f2fe' },
    { name: 'Quizzes', score: 85, fill: '#4facfe' },
    { name: 'Mid-Sem', score: 88, fill: '#004e92' },
    { name: 'Lab Work', score: 95, fill: '#10b981' },
  ];

  const radarData = [
    { subject: 'DBMS', A: 90, fullMark: 100 },
    { subject: 'MLT', A: 95, fullMark: 100 },
    { subject: 'OS', A: 85, fullMark: 100 },
    { subject: 'SDP', A: 92, fullMark: 100 },
    { subject: 'ML Lab', A: 88, fullMark: 100 },
  ];

  const semesterMarks = [
    { course: 'DBMS', code: 'CS302', internal: 24, external: 68, total: 92, grade: 'O', status: 'Passed' },
    { course: 'OS', code: 'CS301', internal: 22, external: 62, total: 84, grade: 'A+', status: 'Passed' },
    { subject: 'MLT', code: 'CS304', internal: 25, external: 67, total: 92, grade: 'O', status: 'Passed' },
    { course: 'SDP', code: 'HU201', internal: 21, external: 54, total: 75, grade: 'A', status: 'Passed' },
    { course: 'ML Lab', code: 'CS304', internal: 25, external: 70, total: 95, grade: 'O', status: 'Passed' },
  ];

  return (
    <div className="space-y-10 pb-20">
      {/* 3.0 Academic Engine Header */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-8 glass-card p-10 relative overflow-hidden group">
           <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none group-hover:scale-110 transition-transform duration-700">
              <Award size={180} className="text-brand-neon" />
           </div>
           
           <div className="relative z-10">
              <div className="flex justify-between items-start mb-12">
                <div>
                  <h1 className="text-4xl font-display font-black tracking-tighter uppercase mb-2">Academic Core</h1>
                  <div className="flex items-center gap-3">
                     <div className="px-3 py-1 glass-morphism rounded-lg text-[10px] font-black text-brand-neon uppercase tracking-widest border-brand-neon/20">Audit Complete</div>
                     <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Academic Cycle: 2025-26</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                   <button className="btn-premium px-8 flex items-center gap-2">
                      <Download size={18} /> Sync Transcript
                   </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                 <div className="space-y-8">
                    {[
                      { label: 'Cumulative GPA', value: '8.92', trend: '+0.12', target: '9.00' },
                      { label: 'Credits Earned', value: '84', trend: 'Syncing', target: '180' },
                    ].map((stat, i) => (
                      <div key={i} className="space-y-4">
                         <div className="flex justify-between items-end">
                            <div>
                               <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em] mb-1">{stat.label}</p>
                               <h3 className="text-3xl font-black tracking-tighter leading-none">{stat.value}</h3>
                            </div>
                            <span className="text-[10px] font-black text-brand-neon bg-brand-neon/10 px-2 py-0.5 rounded-md shadow-glow">{stat.trend}</span>
                         </div>
                         <div className="space-y-2">
                            <div className="flex justify-between text-[9px] font-black uppercase tracking-widest text-slate-600">
                               <span>Integrity Progress</span>
                               <span>Target: {stat.target}</span>
                            </div>
                            <div className="h-1.5 w-full glass-morphism rounded-full overflow-hidden border-white/5">
                               <motion.div 
                                 initial={{ width: 0 }}
                                 animate={{ width: `${(parseFloat(stat.value)/parseFloat(stat.target)) * 100}%` }}
                                 className="h-full bg-brand-neon shadow-glow"
                               />
                            </div>
                         </div>
                      </div>
                    ))}
                 </div>

                 <div className="md:col-span-2 h-[280px] w-full glass-morphism rounded-3xl border-white/5 relative group p-6">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                        <PolarGrid stroke="rgba(255,255,255,0.05)" />
                        <PolarAngleAxis dataKey="subject" tick={{fill: '#475569', fontSize: 10, fontWeight: 900}} />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                        <Radar
                          name="Neural Performance"
                          dataKey="A"
                          stroke="#00f2fe"
                          fill="#00f2fe"
                          fillOpacity={0.1}
                        />
                      </RadarChart>
                    </ResponsiveContainer>
                    <div className="absolute top-4 right-4 group-hover:scale-110 transition-transform">
                       <TrendingUp size={24} className="text-brand-neon opacity-20" />
                    </div>
                 </div>
              </div>
           </div>
        </div>

        <div className="lg:col-span-4 glass-card p-10 flex flex-col justify-between items-center group">
           <div className="w-full">
              <h2 className="text-lg font-display font-black tracking-tight uppercase mb-8 flex justify-between items-center">
                 Grade Sync
                 <PieIcon size={20} className="text-brand-neon" />
              </h2>
              <div className="h-[220px] w-full relative mb-10">
                 <ResponsiveContainer width="100%" height="100%">
                   <PieChart>
                     <Pie
                       data={marksSummary}
                       cx="50%"
                       cy="50%"
                       innerRadius={65}
                       outerRadius={85}
                       paddingAngle={10}
                       dataKey="score"
                     >
                       {marksSummary.map((entry, index) => (
                         <Cell key={`cell-${index}`} fill={entry.fill} stroke="rgba(255,255,255,0.1)" strokeWidth={2} />
                       ))}
                     </Pie>
                     <RechartsTooltip 
                       contentStyle={{backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-glass)', borderRadius: '16px', color: 'var(--text-primary)', backdropFilter: 'blur(10px)'}}
                     />
                   </PieChart>
                 </ResponsiveContainer>
                 <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <p className="text-3xl font-black leading-none">89</p>
                    <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mt-1">Global Avg</p>
                 </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 {marksSummary.map((m) => (
                   <div key={m.name} className="p-3 glass-morphism rounded-xl border-white/5 flex items-center gap-3 group/item hover:border-brand-neon/20 transition-all">
                      <div className="w-2.5 h-2.5 rounded-full shadow-glow" style={{ backgroundColor: m.fill }}></div>
                      <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{m.name}</span>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </section>

      {/* Marks Node Ledger */}
      <section className="glass-card overflow-hidden">
        <div className="p-8 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-6">
           <div className="relative flex-1 max-w-lg group">
             <Search size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-brand-neon transition-colors" />
             <input type="text" placeholder="Query result database..." className="w-full h-14 glass-morphism border-white/10 rounded-2xl pl-14 pr-6 text-[14px] outline-none focus:border-brand-neon/50 transition-all font-bold placeholder:text-slate-600 shadow-inner" />
           </div>
           <div className="flex items-center gap-3">
              <button className="flex items-center gap-3 px-6 h-14 glass-morphism text-slate-400 rounded-2xl font-black text-[11px] uppercase tracking-widest hover:text-white transition-all border-white/5">
                 <Filter size={18} /> Sem: 04 Sync
              </button>
           </div>
        </div>

        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/[0.02]">
                <th className="px-10 py-6 text-[10px] font-black uppercase text-slate-500 tracking-[0.3em]">Institutional Course</th>
                <th className="px-6 py-6 text-[10px] font-black uppercase text-slate-500 tracking-[0.3em] text-center">IA <span className="opacity-30">(25)</span></th>
                <th className="px-6 py-6 text-[10px] font-black uppercase text-slate-500 tracking-[0.3em] text-center">EA <span className="opacity-30">(75)</span></th>
                <th className="px-6 py-6 text-[10px] font-black uppercase text-slate-500 tracking-[0.3em] text-center">Score Vector</th>
                <th className="px-6 py-6 text-[10px] font-black uppercase text-slate-500 tracking-[0.3em] text-center">Grade Hub</th>
                <th className="px-10 py-6 text-[10px] font-black uppercase text-slate-500 tracking-[0.3em] text-right">Integrity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {semesterMarks.map((item, idx) => (
                <motion.tr 
                  key={item.code}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="group hover:bg-white/[0.03] transition-colors cursor-pointer"
                >
                  <td className="px-10 py-8">
                    <div className="flex items-center gap-5">
                       <div className="w-12 h-12 rounded-2xl glass-morphism flex items-center justify-center text-slate-500 group-hover:text-brand-neon group-hover:border-brand-neon/20 transition-all border-white/10">
                          <BookOpen size={20} />
                       </div>
                       <div>
                          <p className="text-[16px] font-black tracking-tight group-hover:text-brand-neon transition-colors uppercase leading-none mb-1">{item.course || item.subject}</p>
                          <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{item.code} • Core Sync</p>
                       </div>
                    </div>
                  </td>
                  <td className="px-6 py-8 text-center font-black">{item.internal}</td>
                  <td className="px-6 py-8 text-center font-black">{item.external}</td>
                  <td className="px-6 py-8 text-center">
                    <div className="inline-flex flex-col items-center">
                       <span className="text-[18px] font-black text-white tracking-tighter leading-none mb-2">{item.total}</span>
                       <div className="w-12 h-1 glass-morphism rounded-full overflow-hidden border-white/5">
                          <div className="h-full bg-brand-neon shadow-glow" style={{ width: `${item.total}%` }}></div>
                       </div>
                    </div>
                  </td>
                  <td className="px-6 py-8 text-center">
                    <span className={`inline-flex items-center px-5 py-2 rounded-xl text-[12px] font-black uppercase tracking-widest border ${
                      item.grade === 'O' ? 'glass-morphism text-brand-neon border-brand-neon/20 shadow-glow shadow-brand-neon/10' : 'glass-morphism text-white border-white/10'
                    }`}>
                      {item.grade}
                    </span>
                  </td>
                  <td className="px-10 py-8 text-right">
                     <button className="p-3 glass-morphism text-slate-600 hover:text-brand-neon rounded-xl transition-all border-white/5">
                        <ShieldCheck size={20} />
                     </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default Marks;


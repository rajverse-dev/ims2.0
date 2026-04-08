import React from 'react';
import { 
  Users, 
  Calendar, 
  CheckCircle2, 
  XCircle, 
  TrendingUp, 
  Search,
  Filter,
  Download,
  MoreVertical,
  Clock,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { motion } from 'framer-motion';

const Attendance = () => {
  const attendanceData = [
    { subject: 'Engineering Mathematics', code: 'MA102', total: 45, present: 41, percent: 91.1, status: 'Distinction' },
    { subject: 'Operating System', code: 'CS301', total: 38, present: 32, percent: 84.2, status: 'Safe' },
    { subject: 'Machine Learning ', code: 'CS304', total: 42, present: 36, percent: 85.7, status: 'Safe' },
    { subject: 'Database Systems', code: 'CS302', total: 40, present: 29, percent: 72.5, status: 'Critical' },
    { subject: 'SDP', code: 'HU201', total: 20, present: 18, percent: 90.0, status: 'Distinction' },
    { subject: 'ML Lab', code: 'PH102', total: 12, present: 11, percent: 91.6, status: 'Distinction' },
  ];

  const heatmap = [
    [1, 3, 2, 4, 1],
    [4, 2, 3, 0, 4],
    [2, 4, 1, 3, 2]
  ];

  return (
    <div className="space-y-10 pb-20">
      {/* 3.0 Header & Global Progress */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 glass-card p-10 relative overflow-hidden group">
           <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none group-hover:scale-110 transition-transform duration-700">
              <Users size={160} className="text-brand-neon" />
           </div>
           
           <div className="relative z-10">
              <div className="flex justify-between items-start mb-10">
                <div>
                  <h1 className="text-4xl font-display font-black tracking-tighter uppercase mb-2">Neural Attendance</h1>
                  <div className="flex items-center gap-3">
                     <div className="px-3 py-1 glass-morphism rounded-lg text-[10px] font-black text-brand-neon uppercase tracking-widest border-brand-neon/20">Sync Active</div>
                     <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Session: Jan 2026 - May 2026</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                   <button className="p-3 glass-morphism text-slate-400 rounded-xl hover:text-white transition-all border-white/5"><Download size={20} /></button>
                   <button className="btn-premium px-8">Request OD Sync</button>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                 {[
                   { label: 'Aggregate', value: '84.5%', icon: TrendingUp, color: 'text-brand-neon' },
                   { label: 'Total Hours', value: '197h', icon: Clock, color: 'text-slate-400' },
                   { label: 'Present', value: '167h', icon: CheckCircle2, color: 'text-emerald-400' },
                   { label: 'Leaves', value: '03d', icon: XCircle, color: 'text-rose-400' },
                 ].map((stat, i) => (
                   <div key={i} className="space-y-2">
                      <div className={`w-10 h-10 rounded-xl glass-morphism flex items-center justify-center ${stat.color} mb-4 shadow-glow`}>
                         <stat.icon size={20} />
                      </div>
                      <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em]">{stat.label}</p>
                      <p className="text-2xl font-black tracking-tighter">{stat.value}</p>
                   </div>
                 ))}
              </div>
           </div>
        </div>

        <div className="lg:col-span-4 glass-card p-10">
           <div className="flex items-center justify-between mb-8">
              <h2 className="text-lg font-display font-black tracking-tight uppercase">Weekly Pulse</h2>
              <Calendar size={18} className="text-brand-neon" />
           </div>
           
           <div className="space-y-4">
              <div className="flex gap-2">
                 {['M', 'T', 'W', 'T', 'F'].map(d => (
                   <div key={d} className="flex-1 text-center text-[10px] font-black text-slate-500">{d}</div>
                 ))}
              </div>
              <div className="grid gap-2">
                 {heatmap.map((row, i) => (
                   <div key={i} className="flex gap-2">
                      {row.map((cell, j) => (
                        <div 
                          key={j} 
                          className={`heatmap-cell flex-1 h-8 rounded-lg heatmap-${cell} border border-white/5`}
                          title={`Activity Level: ${cell}`}
                        />
                      ))}
                   </div>
                 ))}
              </div>
           </div>

           <div className="mt-8 p-4 glass-morphism rounded-2xl border-white/5 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-400 flex items-center justify-center">
                 <AlertCircle size={20} />
              </div>
              <div className="flex-1">
                 <p className="text-[11px] font-black text-white uppercase tracking-tight">Sync Alert</p>
                 <p className="text-[10px] font-bold text-slate-400">Database DBMS below 75%</p>
              </div>
           </div>
        </div>
      </section>

      {/* Subject List Hub */}
      <section className="glass-card overflow-hidden">
        <div className="p-8 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-6">
           <div className="relative flex-1 max-w-lg group">
             <Search size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-brand-neon transition-colors" />
             <input 
              type="text" 
              placeholder="Query subject records..." 
              className="w-full h-14 glass-morphism border-white/10 rounded-2xl pl-14 pr-6 text-[14px] text-white outline-none focus:border-brand-neon/50 transition-all font-bold placeholder:text-slate-600 shadow-inner" 
             />
           </div>
           <div className="flex items-center gap-3">
              <button className="flex items-center gap-3 px-6 h-14 glass-morphism text-slate-400 rounded-2xl font-black text-[11px] uppercase tracking-widest hover:text-white transition-all border-white/5">
                 <Filter size={18} /> Sort Status
              </button>
           </div>
        </div>

        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/[0.02]">
                <th className="px-10 py-6 text-[10px] font-black uppercase text-slate-500 tracking-[0.3em]">Course Architecture</th>
                <th className="px-6 py-6 text-[10px] font-black uppercase text-slate-500 tracking-[0.3em] text-center">Hours Sync</th>
                <th className="px-6 py-6 text-[10px] font-black uppercase text-slate-500 tracking-[0.3em]">Neural Weight</th>
                <th className="px-6 py-6 text-[10px] font-black uppercase text-slate-500 tracking-[0.3em] text-center">Integrity</th>
                <th className="px-10 py-6 text-[10px] font-black uppercase text-slate-500 tracking-[0.3em] text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {attendanceData.map((item, idx) => (
                <motion.tr 
                  key={item.code}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="group hover:bg-white/[0.03] transition-all cursor-pointer"
                >
                  <td className="px-10 py-8">
                    <div className="flex items-center gap-5">
                       <div className={`w-12 h-12 rounded-2xl glass-morphism flex items-center justify-center shrink-0 border-white/10 ${item.status === 'Critical' ? 'text-rose-400 shadow-glow shadow-rose-400/20' : 'text-brand-neon shadow-glow shadow-brand-neon/20'}`}>
                          <Users size={22} />
                       </div>
                       <div>
                          <p className="text-[16px] font-black text-white tracking-tight group-hover:text-brand-neon transition-colors leading-none mb-1 uppercase">{item.subject}</p>
                          <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{item.code} • Institutional Core</p>
                       </div>
                    </div>
                  </td>
                  <td className="px-6 py-8 text-center">
                    <div className="inline-flex flex-col items-center">
                       <span className="text-[18px] font-black tracking-tighter leading-none mb-1">{item.present}<span className="text-slate-600 opacity-60">/</span>{item.total}</span>
                       <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Total Sync</span>
                    </div>
                  </td>
                  <td className="px-6 py-8">
                    <div className="w-full max-w-[160px] space-y-3">
                       <div className="flex justify-between items-center text-[11px] font-black uppercase tracking-widest">
                          <span className={`${item.percent >= 85 ? 'text-emerald-400' : item.percent < 75 ? 'text-rose-400' : 'text-amber-400'}`}>{item.percent}%</span>
                       </div>
                       <div className="h-2 w-full glass-morphism rounded-full overflow-hidden border-white/5">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${item.percent}%` }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            className={`h-full rounded-full shadow-glow shadow-current ${item.percent >= 85 ? 'bg-emerald-400' : item.percent < 75 ? 'bg-rose-400' : 'bg-brand-neon'}`}
                          />
                       </div>
                    </div>
                  </td>
                  <td className="px-6 py-8 text-center">
                    <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border ${
                      item.status === 'Distinction' ? 'glass-morphism text-emerald-400 border-emerald-400/20 shadow-glow shadow-emerald-400/10' : 
                      item.status === 'Safe' ? 'glass-morphism text-brand-neon border-brand-neon/20 shadow-glow shadow-brand-neon/10' : 
                      'glass-morphism text-rose-400 border-rose-400/20 animate-pulse shadow-glow shadow-rose-400/10'
                    }`}>
                      <ShieldCheck size={12} /> {item.status}
                    </span>
                  </td>
                  <td className="px-10 py-8 text-right">
                     <button className="p-3 text-slate-600 hover:text-white transition-all"><MoreVertical size={24} /></button>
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

export default Attendance;


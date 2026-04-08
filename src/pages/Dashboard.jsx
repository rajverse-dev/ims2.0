import React from 'react';
import { 
  Users, 
  TrendingUp, 
  Clock, 
  FileText, 
  ShieldCheck, 
  Bell, 
  Target,
  ArrowUpRight,
  TrendingDown,
  Sparkles,
  Zap,
  LayoutDashboard,
  CalendarDays,
  MoreHorizontal,
  ChevronRight,
  Activity,
  Award
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip,
} from 'recharts';

const Dashboard = () => {
  const { user } = useAuth();
  
  const chartData = [
    { name: 'Jan', val: 78 },
    { name: 'Feb', val: 82 },
    { name: 'Mar', val: 85 },
    { name: 'Apr', val: 89 },
    { name: 'May', val: 92 },
    { name: 'Jun', val: 94 },
  ];

  const stats = [
    { title: 'Neural Attendance', value: '84.5%', icon: Users, trend: '+2.4%', isUp: true, ring: 85, color: 'brand-neon' },
    { title: 'Academic CGPA', value: '8.92', icon: TrendingUp, trend: '+0.5%', isUp: true, ring: 89, color: 'brand-indigo' },
    { title: 'Career Pipeline', value: 'Top 10%', icon: Target, trend: 'Elite', isUp: true, ring: 95, color: 'brand-neon' },
    { title: 'Active Directives', value: '04', icon: Clock, trend: 'Due Today', isUp: false, ring: 30, color: 'emerald-400' },
  ];

  const activities = [
    { id: 1, type: 'Sync', title: 'Marks Synchronized', desc: 'Semester 4 final results are now live.', time: '2m ago', icon: ShieldCheck },
    { id: 2, type: 'Node', title: 'New Lab Material', desc: 'Cloud Computing Lab Manual uploaded.', time: '1h ago', icon: FileText },
    { id: 3, type: 'Core', title: 'Attendance Update', desc: 'Physics-II attendance verified.', time: '3h ago', icon: Zap },
  ];

  const ProgressRing = ({ value, color }) => {
    const radius = 35;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (value / 100) * circumference;

    return (
      <div className="relative w-22 h-22 flex items-center justify-center -rotate-90">
        <svg className="w-full h-full">
          <circle cx="44" cy="44" r={radius} stroke="currentColor" strokeWidth="6" fill="transparent" className="text-white/5" />
          <motion.circle 
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 2, ease: "easeOut" }}
            cx="44" cy="44" r={radius} stroke="currentColor" strokeWidth="6" fill="transparent" 
            strokeDasharray={circumference} 
            strokeLinecap="round"
            className="text-brand-neon shadow-glow"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center rotate-90">
          <span className="text-[12px] font-black text-white">{value}%</span>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-10 pb-20">
      {/* 3.0 Hero Welcome Node */}
      <section className="relative glass-card overflow-hidden p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-12 group">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-neon/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4 pointer-events-none group-hover:scale-110 transition-transform duration-1000" />
        
        <div className="relative z-10 space-y-6">
          <div className="flex items-center gap-4">
            <span className="px-4 py-1.5 glass-morphism rounded-xl text-[10px] font-black text-brand-neon uppercase tracking-widest border-brand-neon/20 shadow-glow shadow-brand-neon/5">
              Institutional Sync Active
            </span>
            <div className="flex items-center gap-2">
               <div className="w-2 h-2 rounded-full bg-brand-neon animate-pulse shadow-glow shadow-brand-neon/50" />
               <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Latency: 0.1ms</span>
            </div>
          </div>
          
          <h1 className="text-6xl font-display font-black tracking-tighter leading-none">
            Welcome back, <span className="gradient-text">{user?.name?.split(' ')[0] || 'Rajasekar'}</span>
          </h1>
          
          <p className="text-slate-400 font-bold text-xl max-w-2xl leading-relaxed">
            Your current academic trajectory is <span className="text-white">Optimal (92.4%)</span>. 
            Verification on <span className="text-brand-neon underline decoration-2 underline-offset-8">2 Critical Directives</span> are pending today.
          </p>

          <div className="flex flex-wrap gap-6 pt-4">
            <button className="btn-premium px-10 h-16 text-[12px] tracking-[0.3em] font-black">
              <Sparkles size={20} className="text-brand-deep" /> ANALYSIS INSIGHTS
            </button>
            <button className="px-8 h-16 glass-morphism rounded-2xl text-[11px] font-black text-white uppercase tracking-[0.2em] border-white/5 hover:border-brand-neon/30 transition-all flex items-center gap-3">
              <FileText size={20} className="text-slate-500" /> ACADEMIC LEDGER
            </button>
          </div>
        </div>
        
        <div className="relative z-10 hidden xl:block">
           <motion.div 
             whileHover={{ scale: 1.05, rotate: 2 }}
             className="w-56 h-56 glass-morphism rounded-[3rem] flex items-center justify-center p-8 border-white/10 shadow-premium group relative"
           >
              <div className="absolute inset-0 bg-brand-neon/5 rounded-[3rem] opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="text-center relative z-10">
                 <p className="text-[11px] font-black text-slate-500 uppercase tracking-[0.4em] mb-3">Node Rank</p>
                 <p className="text-7xl font-black text-white tracking-tighter shadow-glow shadow-white/5">#24</p>
                 <p className="text-[11px] font-black text-brand-neon uppercase tracking-widest mt-4 flex items-center justify-center gap-2">
                    <TrendingUp size={14} /> ↑ 3 POSITIONS
                 </p>
              </div>
           </motion.div>
        </div>
      </section>

      {/* Neural KPI Matrix */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-10 flex flex-col justify-between group overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-neon/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="flex justify-between items-start mb-10">
              <div className="w-14 h-14 glass-morphism rounded-2xl flex items-center justify-center text-brand-neon border-white/10 shadow-premium transition-all group-hover:border-brand-neon/30 group-hover:translate-y-[-4px]">
                <stat.icon size={28} />
              </div>
              <ProgressRing value={stat.ring} />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.4em] mb-2">{stat.title}</p>
              <div className="flex items-end justify-between">
                <h3 className="text-4xl font-black tracking-tighter leading-none">{stat.value}</h3>
                <div className={`flex items-center gap-2 px-3 py-1 glass-morphism rounded-xl border ${stat.isUp ? 'border-emerald-400/20 text-emerald-400 shadow-glow shadow-emerald-400/5' : 'border-rose-400/20 text-rose-400'}`}>
                   {stat.isUp ? <ArrowUpRight size={12} /> : <TrendingDown size={12} />}
                   <span className="text-[10px] font-black uppercase tracking-widest">{stat.trend}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Performance Hub */}
        <div className="lg:col-span-2 glass-card p-10">
          <div className="flex flex-col md:flex-row justify-between md:items-center gap-6 mb-12">
            <div>
              <h2 className="text-2xl font-display font-black uppercase tracking-tight">Academic Momentum</h2>
              <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.4em] mt-1">6-Month High-Fidelity Data Sync</p>
            </div>
            <div className="flex glass-morphism p-1.5 rounded-2xl border-white/5 shadow-inner">
               {['Month', 'Quarter', 'Year'].map(t => (
                 <button key={t} className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${t === 'Month' ? 'bg-brand-neon text-brand-deep shadow-glow' : 'text-slate-500 hover:text-white'}`}>{t}</button>
               ))}
            </div>
          </div>
          <div className="h-[340px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00f2fe" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00f2fe" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff0a" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#475569', fontSize: 11, fontWeight: 900}} 
                  dy={15}
                />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-glass)', borderRadius: '20px', padding: '16px', backdropFilter: 'blur(10px)'}}
                  itemStyle={{color: 'var(--brand-neon)', fontWeight: 900, textTransform: 'uppercase', fontSize: '11px'}}
                  cursor={{stroke: 'var(--border-glass)', strokeWidth: 2}}
                />
                <Area 
                  type="monotone" 
                  dataKey="val" 
                  stroke="#00f2fe" 
                  strokeWidth={4}
                  fillOpacity={1} 
                  fill="url(#colorVal)" 
                  animationDuration={2500}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sync Status / Heatmap */}
        <div className="glass-card p-10">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-2xl font-display font-black uppercase tracking-tight">Daily Pulse</h2>
            <div className="w-10 h-10 glass-morphism rounded-xl flex items-center justify-center text-brand-neon border-white/5">
               <CalendarDays size={20} />
            </div>
          </div>
          <div className="space-y-10">
            <div className="grid grid-cols-7 gap-3 mb-4">
              {['S','M','T','W','T','F','S'].map((d, i) => (
                <span key={i} className="text-[10px] font-black text-slate-800 text-center uppercase tracking-widest">{d}</span>
              ))}
              {Array.from({ length: 28 }).map((_, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.02 }}
                  className={`h-4 rounded-md transition-all duration-500 hover:scale-125 hover:shadow-glow cursor-pointer
                    ${[0, 5, 12, 18, 24].includes(i) ? 'bg-brand-neon shadow-glow shadow-brand-neon/30 opacity-100' : 
                      [1, 6, 13, 19, 25].includes(i) ? 'bg-brand-indigo opacity-60' : 
                      'bg-white/5 opacity-20 hover:bg-white/20'}`} 
                />
              ))}
            </div>
            <div className="pt-10 border-t border-white/5 space-y-6">
               <div className="flex justify-between items-center bg-white/[0.02] p-4 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-3">
                     <div className="w-2 h-2 rounded-full bg-brand-neon animate-ping" />
                     <span className="text-[11px] font-black text-white uppercase tracking-widest">Active Momentum</span>
                  </div>
                  <span className="text-[11px] font-black text-brand-neon uppercase tracking-tighter">92.4 %</span>
               </div>
               <p className="text-xs text-slate-500 font-bold leading-relaxed uppercase tracking-widest text-center px-4">
                 "Consistency is the architecture of success. High Impact detected in Labs."
               </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Institutional Chronicles */}
        <div className="glass-card p-10 overflow-hidden relative">
           <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none group-hover:scale-110 transition-transform duration-700">
              <Activity size={200} className="text-brand-neon rotate-[30deg]" />
           </div>
           <h2 className="text-2xl font-display font-black text-white uppercase tracking-tight mb-12">Institutional Feed</h2>
           <div className="space-y-8 relative z-10">
              {activities.map((act, i) => (
                <div key={act.id} className="flex gap-8 relative group cursor-pointer transition-all">
                  {i !== activities.length - 1 && (
                    <div className="absolute left-7 top-14 bottom-[-32px] w-px bg-white/5" />
                  )}
                  <div className="w-14 h-14 glass-morphism rounded-3xl flex items-center justify-center text-brand-neon border-white/10 group-hover:border-brand-neon transition-all shadow-premium group-hover:shadow-glow group-hover:shadow-brand-neon/10">
                    <act.icon size={28} />
                  </div>
                  <div className="flex-1 pb-4">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[10px] font-black text-brand-indigo uppercase tracking-[0.3em]">{act.type} SYNC</span>
                      <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{act.time}</span>
                    </div>
                    <h4 className="text-xl font-black text-white uppercase transition-colors group-hover:text-brand-neon tracking-tighter leading-none mb-2">{act.title}</h4>
                    <p className="text-[13px] text-slate-500 font-bold uppercase tracking-tight opacity-70 group-hover:opacity-100 transition-opacity">{act.desc}</p>
                  </div>
                </div>
              ))}
           </div>
        </div>

        {/* Global Node Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
           <div className="glass-card p-10 group overflow-hidden relative flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-40 h-40 bg-brand-neon/20 rounded-full blur-[60px] translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div>
                 <h3 className="text-2xl font-display font-black text-white uppercase tracking-tighter mb-2">Drives</h3>
                 <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em] mb-10">ROUTING: ACTIVE RECRUITING</p>
                 <div className="flex -space-x-4 mb-12 items-center">
                   {[1, 2, 3, 4].map(i => (
                     <div key={i} className="w-14 h-14 rounded-2xl glass-morphism p-0.5 border-white/10 hover:scale-110 transition-transform cursor-pointer relative z-10 overflow-hidden shadow-premium">
                       <img src={`https://ui-avatars.com/api/?name=C+${i}&background=random`} alt="" className="w-full h-full rounded-[1.2rem] opacity-80 hover:opacity-100 transition-opacity" />
                     </div>
                   ))}
                   <div className="w-14 h-14 rounded-2xl glass-morphism border-white/10 flex items-center justify-center text-[10px] font-black text-brand-neon relative z-10 shadow-glow shadow-brand-neon/5">+12</div>
                 </div>
              </div>
              <button className="btn-premium w-full h-16 text-[10px] tracking-[0.4em] font-black shadow-glow shadow-brand-neon/5">VERIFY ELIGIBILITY <ChevronRight size={16} /></button>
           </div>
           
           <div className="glass-card p-10 flex flex-col justify-between group overflow-hidden">
              <div className="absolute bottom-0 right-0 p-8 opacity-5 pointer-events-none group-hover:translate-y-[-10px] transition-transform duration-700">
                 <Award size={100} className="text-brand-neon -rotate-12" />
              </div>
              <div>
                <h3 className="text-2xl font-display font-black text-white uppercase tracking-tighter mb-2">Core LMS</h3>
                <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em] mb-10">SYNC: RECENT ARCHIVES</p>
                <div className="space-y-5">
                   {[
                     { name: 'Microprocessors', status: 'Graded', res: '9.2' },
                     { name: 'Data Structures', status: 'Pending', res: '--' }
                   ].map((item, i) => (
                     <div key={i} className="flex justify-between items-center glass-morphism p-4 rounded-2xl border-white/5 group/node hover:border-brand-neon/20 transition-all">
                        <div>
                           <p className="text-[12px] font-black text-white uppercase tracking-tight">{item.name}</p>
                           <p className={`text-[9px] font-black uppercase tracking-widest mt-1 ${item.status === 'Graded' ? 'text-brand-neon' : 'text-slate-600'}`}>{item.status}</p>
                        </div>
                        <span className={`text-xl font-black ${item.res !== '--' ? 'text-white' : 'text-slate-800'}`}>{item.res}</span>
                     </div>
                   ))}
                </div>
              </div>
              <button className="w-full h-16 mt-8 glass-morphism rounded-[1.25rem] text-[10px] font-black text-white uppercase tracking-[0.3em] border-white/5 hover:border-brand-neon/30 transition-all shadow-premium group-hover:shadow-glow group-hover:shadow-brand-neon/5 font-display flex items-center justify-center gap-3">
                 INITIALIZE SYNC <ArrowUpRight size={16} />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

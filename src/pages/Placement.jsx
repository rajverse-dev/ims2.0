import React from 'react';
import { 
  Briefcase, 
  MapPin, 
  Calendar, 
  DollarSign, 
  ChevronRight, 
  Search, 
  Filter,
  CheckCircle,
  Zap,
  ShieldCheck,
  TrendingUp,
  ArrowUpRight,
  Building2,
  Clock,
  Download,
  MoreVertical,
  Globe,
  Award,
  Leaf,
  Sprout
} from 'lucide-react';
import { motion } from 'framer-motion';

const Placement = () => {
  const opportunities = [
    { id: 1, company: 'Google', role: 'Software Engineer', location: 'Bangalore, India', package: '45 LPA', deadline: 'Apr 20, 2026', type: 'Full-time', status: 'eligible', brand: '#4285F4' },
    { id: 2, company: 'Microsoft', role: 'Cloud Associate', location: 'Hyderabad, India', package: '38 LPA', deadline: 'Tomorrow', type: 'Full-time', status: 'applied', brand: '#00A4EF' },
    { id: 3, company: 'Amazon', role: 'SDE Intern', location: 'Remote', package: '80k/mo', deadline: 'Apr 12, 2026', type: 'Internship', status: 'eligible', brand: '#FF9900' },
    { id: 4, company: 'TCS', role: 'Ninja Developer', location: 'Chennai, India', package: '7.5 LPA', deadline: 'Apr 30, 2026', type: 'Full-time', status: 'eligible', brand: '#1B365D' },
    { id: 5, company: 'Tesla Solargrid', role: 'Renewable Systems Engineer', location: 'Palo Alto, US', package: '$140k', deadline: 'May 05, 2026', type: 'Full-time', status: 'eligible', brand: '#10b981', isGreen: true },
    { id: 6, company: 'Vestas', role: 'Sustainability Specialist', location: 'Aarhus, DK', package: '$110k', deadline: 'Apr 25, 2026', type: 'Full-time', status: 'eligible', brand: '#059669', isGreen: true },
  ];

  return (
    <div className="space-y-10 pb-20">
      {/* 3.0 Career Engine Header */}
      <section className="glass-card p-10 flex flex-col lg:flex-row justify-between items-center gap-10 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none group-hover:scale-110 transition-transform duration-700">
           <Briefcase size={180} className="text-brand-neon" />
        </div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
           <div className="w-16 h-16 glass-morphism rounded-3xl flex items-center justify-center text-brand-neon shadow-glow border-white/10">
              <Briefcase size={32} />
           </div>
           <div>
              <h1 className="text-4xl font-display font-black tracking-tighter uppercase mb-2">Career Hub</h1>
              <div className="flex items-center gap-4">
                 <div className="px-3 py-1 glass-morphism rounded-lg text-[10px] font-black text-brand-neon uppercase tracking-[0.2em] border-brand-neon/20">Active Recruiting</div>
                 <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Global Opportunities: 142 Active</span>
              </div>
           </div>
        </div>

        <div className="relative z-10 flex items-center gap-4 w-full lg:w-auto">
           <div className="relative flex-1 group">
             <Search size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-brand-neon transition-colors" />
             <input type="text" placeholder="Search roles..." className="w-full h-14 glass-morphism border-white/10 rounded-2xl pl-14 pr-6 text-[14px] text-slate-200 outline-none focus:border-brand-neon/50 transition-all font-bold placeholder:text-slate-600 shadow-inner" />
           </div>
           <button className="p-4 glass-morphism text-slate-500 hover:text-slate-200 rounded-2xl border-white/5 transition-all outline-none">
              <Filter size={20} />
           </button>
           <button className="btn-premium w-14 h-14 flex items-center justify-center">
              <Download size={22} />
           </button>
        </div>
      </section>

      {/* Corporate Pulse Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
         <div className="glass-card p-8 group relative overflow-hidden bg-brand-neon/5 border-brand-neon/20 shadow-glow shadow-brand-neon/5">
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none group-hover:rotate-12 transition-transform duration-700">
               <Zap size={100} className="text-brand-neon" />
            </div>
            <div className="relative z-10">
               <p className="text-[10px] font-black uppercase text-brand-neon tracking-[0.3em] mb-2">Total Openings</p>
               <h2 className="text-5xl font-black tracking-tighter mb-4">14<span className="text-xl opacity-30 ml-2">Active</span></h2>
               <div className="flex items-center gap-2 px-3 py-1 glass-morphism rounded-lg w-fit border-brand-neon/10">
                  <TrendingUp size={12} className="text-emerald-400" />
                  <span className="text-[10px] font-black text-slate-200 uppercase tracking-widest">+2 New drives today</span>
               </div>
            </div>
         </div>

         <div className="glass-card p-8 group relative overflow-hidden">
            <div className="relative z-10">
               <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.3em] mb-2">Application Flow</p>
               <h2 className="text-5xl font-black tracking-tighter mb-4">08<span className="text-xl opacity-30 ml-2">Sent</span></h2>
               <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest flex items-center gap-2">
                  <Clock size={12} className="text-brand-neon" /> Node last updated 12h ago
               </p>
            </div>
            <div className="absolute top-4 right-4 w-12 h-12 glass-morphism rounded-2xl flex items-center justify-center text-slate-500 group-hover:text-brand-neon group-hover:border-brand-neon/20 transition-all border-white/5">
               <Globe size={20} />
            </div>
         </div>

          <div className="glass-card p-8 group relative overflow-hidden bg-emerald-500/5 border-emerald-500/20 shadow-glow shadow-emerald-400/5">
            <div className="relative z-10">
               <p className="text-[10px] font-black uppercase text-emerald-400 tracking-[0.3em] mb-2">Eco-Nexus Hub</p>
               <h2 className="text-5xl font-black tracking-tighter mb-4">02<span className="text-xl opacity-30 ml-2">Secure</span></h2>
               <div className="flex items-center gap-2 px-3 py-1 glass-morphism rounded-lg w-fit border-emerald-500/10">
                  <Award size={12} className="text-brand-neon" />
                  <span className="text-[10px] font-black text-slate-200 uppercase tracking-widest">Integrity Verified</span>
               </div>
            </div>
            <div className="absolute top-4 right-4 w-12 h-12 glass-morphism rounded-2xl flex items-center justify-center text-emerald-400 border-emerald-500/10 group-hover:bg-emerald-400 group-hover:text-white transition-all shadow-glow shadow-emerald-400/20">
               <ShieldCheck size={20} />
            </div>
          </div>

          <div className="glass-card p-8 group relative overflow-hidden bg-emerald-500/10 border-emerald-500/20 group hover:border-emerald-400/30 transition-all">
             <div className="relative z-10">
                <p className="text-[10px] font-black uppercase text-emerald-400 tracking-[0.3em] mb-2">Sustainability Index</p>
                <div className="flex items-center gap-2 mb-4">
                   <h2 className="text-5xl font-black tracking-tighter">12%</h2>
                   <Sprout size={24} className="text-emerald-400 animate-bounce" />
                </div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Growth in Eco-Technology Clusters</p>
             </div>
             <div className="absolute -bottom-4 -right-4 p-8 opacity-10 group-hover:opacity-20 transition-opacity rotate-12">
                <Leaf size={120} className="text-emerald-400" />
             </div>
          </div>
       </div>

      {/* Opportunity Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {opportunities.map((opp, idx) => (
          <motion.div
            key={opp.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-card group relative p-10 overflow-hidden border-white/5 hover:border-brand-neon/20 transition-all"
          >
            <div className="absolute top-0 left-0 w-1.5 h-full opacity-60 group-hover:opacity-100 transition-opacity" style={{ backgroundColor: opp.brand }} />
            
            <div className="flex justify-between items-start mb-10">
               <div className="flex gap-6">
                  <div className="w-16 h-16 rounded-3xl glass-morphism flex items-center justify-center border-white/10 shadow-premium font-black text-2xl relative overflow-hidden group-hover:shadow-glow group-hover:shadow-brand-neon/10 transition-all" style={{ color: opp.brand }}>
                    <div className="absolute inset-0 opacity-5" style={{ backgroundColor: opp.brand }} />
                    {opp.company.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-black uppercase tracking-tight group-hover:text-brand-neon transition-colors truncate">{opp.company}</h3>
                    <p className="text-[11px] font-black text-slate-500 uppercase tracking-[0.2em]">{opp.role} • Node Cluster</p>
                  </div>
               </div>
                <div className="flex items-center gap-3">
                   {opp.isGreen && (
                     <div className="px-3 py-1 glass-morphism rounded-lg text-[9px] font-black text-emerald-400 border-emerald-400/20 uppercase tracking-widest flex items-center gap-2 shadow-glow shadow-emerald-400/5">
                        <Leaf size={10} /> Eco-Node
                     </div>
                   )}
                   <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-[0.3em] border ${
                     opp.status === 'eligible' ? 'glass-morphism text-emerald-400 border-emerald-400/20 shadow-glow shadow-emerald-400/5' : 'glass-morphism text-brand-neon border-brand-neon/20'}`}>
                    {opp.status} Hub
                  </span>
                </div>
              </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-12">
               <div className="space-y-1">
                  <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Geography</p>
                  <p className="text-xs font-black uppercase tracking-tighter truncate flex items-center gap-2"><MapPin size={12} className="text-brand-neon" /> {opp.location.split(',')[0]}</p>
               </div>
               <div className="space-y-1">
                  <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Yield Vector</p>
                  <p className="text-xs font-black text-emerald-400 tracking-tighter uppercase">{opp.package}</p>
               </div>
               <div className="space-y-1">
                  <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Sync Due</p>
                  <p className="text-xs font-black text-rose-400 tracking-tighter uppercase">{opp.deadline}</p>
               </div>
               <div className="space-y-1">
                  <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Agreement</p>
                  <p className="text-xs font-black uppercase tracking-tighter truncate">{opp.type}</p>
               </div>
            </div>

            <div className="flex gap-4">
               {opp.status === 'applied' ? (
                 <button className="flex-1 h-14 glass-morphism border-white/5 text-slate-500 rounded-2xl font-black text-[11px] uppercase tracking-widest flex items-center justify-center gap-3 cursor-not-allowed group-hover:text-brand-neon transition-colors">
                   <Clock size={18} className="animate-spin-slow" /> Processing Architecture
                 </button>
               ) : (
                 <button className="flex-1 h-14 btn-premium font-black text-[11px] uppercase tracking-[0.2em] flex items-center justify-center gap-3 group/btn">
                   Initiate Sync <ArrowUpRight size={18} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                 </button>
               )}
               <button className="w-14 h-14 glass-morphism text-slate-600 rounded-2xl hover:text-white transition-all border-white/5 flex items-center justify-center shadow-premium group-hover:border-brand-neon/20">
                 <MoreVertical size={20} />
               </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Placement;

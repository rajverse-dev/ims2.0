import React, { useState } from 'react';
import { 
  Trophy, 
  MapPin, 
  Calendar, 
  Users, 
  ChevronRight, 
  Search, 
  Filter,
  Zap,
  Rocket,
  Globe,
  Award,
  ExternalLink,
  Target,
  Tornado
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Events = () => {
  const [activeTab, setActiveTab] = useState('upcoming');
  
  const events = [
    { 
      id: 1, 
      title: 'RIT Global Hack 3.0', 
      org: 'Institutional Node', 
      date: 'Apr 24, 2026', 
      time: '48H Session',
      venue: 'Innovation Hub G-Block', 
      prize: '₹2,50,000', 
      type: 'Hackathon',
      scale: 'Campus Node',
      difficulty: 'Expert',
      status: 'Open',
      tags: ['AI/ML', 'Blockchain'],
      color: '#00f2fe'
    },
    { 
      id: 2, 
      title: 'TechFest National 2026', 
      org: 'IIT Bombay Cluster', 
      date: 'May 02, 2026', 
      time: 'Full Day',
      venue: 'Powai, Mumbai', 
      prize: '₹5,00,000+', 
      type: 'Technical Fest',
      scale: 'Inter-College',
      difficulty: 'Elite',
      status: 'Open',
      tags: ['Competitions', 'Talks'],
      color: '#f43f5e'
    },
    { 
      id: 3, 
      title: 'AWS Cloud Strike', 
      org: 'Amazon Dev Hub', 
      date: 'Next Week', 
      time: '6:00 PM IST',
      venue: 'Remote VR Link', 
      prize: 'AWS Credits + Mac Pro', 
      type: 'Workshop',
      scale: 'Global Hub',
      difficulty: 'Intermediate',
      status: 'Registered',
      tags: ['Cloud Native', 'DevOps'],
      color: '#FF9900'
    },
    { 
      id: 4, 
      title: 'Code-Wars V2', 
      org: 'Google Dev Student Club', 
      date: 'Apr 18, 2026', 
      time: '3 Hours',
      venue: 'Main Seminar Node', 
      prize: 'Pixel 8 + Goodies', 
      type: 'Coding Contest',
      scale: 'Internal Cluster',
      difficulty: 'Advanced',
      status: 'Open',
      tags: ['DSA', 'Competitive'],
      color: '#10b981'
    }
  ];

  const stats = [
    { label: 'Upcoming Hubs', val: '14', icon: Tornado, color: 'text-brand-neon' },
    { label: 'Registered Nodes', val: '03', icon: Target, color: 'text-emerald-400' },
    { label: 'Event XP Earned', val: '1.2k', icon: Zap, color: 'text-brand-indigo' }
  ];

  return (
    <div className="space-y-10 pb-20">
      {/* 3.0 Events Command Center Header */}
      <section className="glass-card p-10 flex flex-col lg:flex-row justify-between items-center gap-10 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none group-hover:scale-110 transition-transform duration-700">
           <Trophy size={180} className="text-brand-neon" />
        </div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
           <div className="w-16 h-16 glass-morphism rounded-3xl flex items-center justify-center text-brand-neon shadow-glow border-white/10">
              <Trophy size={32} />
           </div>
           <div>
              <h1 className="text-4xl font-display font-black tracking-tighter uppercase mb-2">Events Hub</h1>
              <div className="flex items-center gap-4">
                 <div className="px-3 py-1 glass-morphism rounded-lg text-[10px] font-black text-brand-neon uppercase tracking-[0.2em] border-brand-neon/20">Operational</div>
                 <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Global Competition Index Active</span>
              </div>
           </div>
        </div>

        <div className="relative z-10 flex items-center gap-4 w-full lg:w-auto">
           <div className="relative flex-1 group min-w-[240px]">
             <Search size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-brand-neon transition-colors" />
             <input type="text" placeholder="Search events / hackathons..." className="w-full h-14 glass-morphism border-white/10 rounded-2xl pl-14 pr-6 text-[14px] text-slate-200 outline-none focus:border-brand-neon/50 transition-all font-bold placeholder:text-slate-600 shadow-inner" />
           </div>
           <button className="p-4 glass-morphism text-slate-500 hover:text-slate-200 rounded-2xl border-white/5 transition-all outline-none">
              <Filter size={20} />
           </button>
        </div>
      </section>

      {/* Participation Intelligence Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {stats.map((stat, i) => (
          <div key={i} className="glass-card p-8 group relative overflow-hidden">
            <div className={`absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity`}>
               <stat.icon size={100} className={stat.color} />
            </div>
            <div className="relative z-10">
               <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.3em] mb-2">{stat.label}</p>
               <h2 className="text-5xl font-black tracking-tighter mb-4 flex items-baseline gap-3">
                 {stat.val}
                 <span className="text-xs uppercase font-black tracking-wider text-slate-600">Sync Active</span>
               </h2>
               <div className={`flex items-center gap-2 px-3 py-1 glass-morphism rounded-lg w-fit border-white/5`}>
                  <Rocket size={12} className={stat.color} />
                  <span className="text-[10px] font-black text-slate-200 uppercase tracking-widest">+2 Since Last Sync</span>
               </div>
            </div>
          </div>
        ))}
      </div>

      {/* Event Timeline Matrices */}
      <div className="space-y-6">
        <div className="flex items-center gap-6 mb-10 overflow-x-auto no-scrollbar pb-2">
           {['All events', 'hackathons', 'inter-college', 'registered'].map((tab) => (
             <button
               key={tab}
               onClick={() => setActiveTab(tab)}
               className={`px-8 py-3 rounded-xl text-[11px] font-black uppercase tracking-[0.2em] transition-all whitespace-nowrap border-2
                 ${activeTab === tab ? 'bg-brand-neon text-brand-deep border-brand-neon shadow-glow shadow-brand-neon/20' : 'glass-morphism text-slate-500 border-white/5 hover:border-brand-neon/30'}`}
             >
               {tab}
             </button>
           ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {events.map((event, idx) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card group relative p-10 overflow-hidden border-white/5 hover:border-brand-neon/20 transition-all cursor-pointer"
            >
              {/* Dynamic Status Indicator */}
              <div className="absolute top-0 left-0 w-1.5 h-full opacity-60 group-hover:opacity-100 transition-opacity" style={{ backgroundColor: event.color }} />
              
              <div className="flex justify-between items-start mb-10">
                 <div className="flex gap-6">
                    <div className="w-16 h-16 rounded-3xl glass-morphism flex items-center justify-center border-white/10 shadow-premium font-black text-2xl relative overflow-hidden group-hover:shadow-glow transition-all" style={{ color: event.color }}>
                      <div className="absolute inset-0 opacity-10" style={{ backgroundColor: event.color }} />
                      {event.type.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-2xl font-display font-black uppercase tracking-tight group-hover:text-brand-neon transition-colors truncate">{event.title}</h3>
                        {event.scale === 'Inter-College' && <ExternalLink size={16} className="text-brand-indigo" />}
                      </div>
                      <p className="text-[11px] font-black text-slate-500 uppercase tracking-[0.2em]">{event.org} • {event.scale}</p>
                    </div>
                 </div>
                 <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-[0.3em] border ${
                   event.status === 'Open' ? 'glass-morphism text-emerald-400 border-emerald-400/20 shadow-glow shadow-emerald-400/5' : 'glass-morphism text-brand-neon border-brand-neon/20 opacity-50'}`}>
                  {event.status} Hub
                </span>
              </div>

              {/* Event Metadata Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-12">
                 <div className="space-y-1">
                    <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Temporal Node</p>
                    <p className="text-xs font-black uppercase tracking-tighter truncate flex items-center gap-2"><Calendar size={12} className="text-brand-neon" /> {event.date}</p>
                 </div>
                 <div className="space-y-1">
                    <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Yield Potential</p>
                    <p className="text-xs font-black text-emerald-400 tracking-tighter uppercase">{event.prize}</p>
                 </div>
                 <div className="space-y-1">
                    <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Venue Sync</p>
                    <p className="text-xs font-black text-brand-indigo tracking-tighter uppercase truncate"><MapPin size={12} /> {event.venue}</p>
                 </div>
                 <div className="space-y-1">
                    <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Complexity Index</p>
                    <p className={`text-xs font-black uppercase tracking-tighter truncate ${event.difficulty === 'Elite' ? 'text-rose-400' : 'text-emerald-400'}`}>{event.difficulty}</p>
                 </div>
              </div>

              {/* Tags & Action Sync */}
              <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
                 <div className="flex gap-3 overflow-hidden">
                    {event.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 rounded-lg glass-morphism text-[9px] font-black text-slate-500 uppercase tracking-widest border-white/5">
                        #{tag}
                      </span>
                    ))}
                 </div>
                 <div className="flex gap-4 w-full sm:w-auto">
                    <button className="flex-1 sm:px-8 h-14 btn-premium font-black text-[11px] uppercase tracking-[0.2em] flex items-center justify-center gap-3 group/btn whitespace-nowrap">
                      Register Sync <ChevronRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Events;

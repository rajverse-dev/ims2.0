import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  MapPin, 
  Clock, 
  User, 
  ChevronLeft, 
  ChevronRight,
  Download,
  AlertCircle,
  Zap,
  Target
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Timetable = () => {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const times = ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM'];

  const schedule = [
    { day: 'Monday', time: '09:00 AM', subject: 'DBMS', room: 'LH-302', prof: 'Dr. Smith', type: 'Lecture' },
    { day: 'Monday', time: '11:00 AM', subject: 'MLT Lab', room: 'Lab 4', prof: 'Prof. Miller', type: 'Lab' },
    { day: 'Tuesday', time: '10:00 AM', subject: 'OS', room: 'LH-101', prof: 'Dr. Johnson', type: 'Lecture' },
    { day: 'Wednesday', time: '09:00 AM', subject: 'SDP', room: 'LH-302', prof: 'Dr. Davis', type: 'Lecture' },
    { day: 'Thursday', time: '11:00 AM', subject: 'ML Lab', room: 'Seminar Hall', prof: 'Ms. White', type: 'Workshop' },
    { day: 'Friday', time: '01:00 PM', subject: 'DBMS Lab', room: 'Auditorium', prof: 'Dr. Smith', type: 'Seminar' },
  ];

  // Mock "Active Class" detection
  const [activeSession, setActiveSession] = useState({ day: 'Monday', time: '09:00 AM' });

  return (
    <div className="space-y-10 pb-20">
      {/* 3.0 Header & Control Hub */}
      <section className="glass-card p-8 flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 p-12 opacity-5 pointer-events-none">
           <Calendar size={140} className="text-brand-neon -rotate-12" />
        </div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
           <div className="w-16 h-16 glass-morphism rounded-3xl flex items-center justify-center text-brand-neon shadow-glow border-white/10">
              <Calendar size={32} />
           </div>
           <div>
              <h1 className="text-4xl font-display font-black tracking-tighter uppercase mb-2">Academic Schedule</h1>
              <div className="flex items-center gap-3">
                 <div className="px-2.5 py-0.5 glass-morphism rounded-full text-[9px] font-black text-brand-neon uppercase tracking-widest border-brand-neon/20">Live Sync</div>
                 <span className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em]">Semester 06 • Section Beta</span>
              </div>
           </div>
        </div>

        <div className="relative z-10 flex items-center gap-4 bg-white/5 p-2 rounded-2xl border border-white/5 shadow-inner">
           <button className="p-3 glass-morphism text-slate-500 hover:text-white rounded-xl transition-all border-white/5"><ChevronLeft size={20} /></button>
           <div className="px-6 py-2 glass-morphism rounded-xl text-[11px] font-black text-white uppercase tracking-widest border-white/10 min-w-[140px] text-center">
              Current Week
           </div>
           <button className="p-3 glass-morphism text-slate-500 hover:text-white rounded-xl transition-all border-white/5"><ChevronRight size={20} /></button>
           <button className="ml-4 btn-premium w-12 h-12 !p-0 flex items-center justify-center">
              <Download size={20} />
           </button>
        </div>
      </section>

      {/* Live Session Alert Node */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6 border-brand-neon/20 bg-brand-neon/5 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative"
      >
         <div className="absolute top-0 right-0 h-full w-1 bg-brand-neon shadow-glow" />
         <div className="flex items-center gap-6">
            <div className="w-12 h-12 rounded-2xl glass-morphism flex items-center justify-center text-brand-neon border-brand-neon/20 animate-pulse-glow">
               <Zap size={24} />
            </div>
            <div>
               <p className="text-[10px] font-black text-brand-neon uppercase tracking-[0.3em] mb-1">Session In Progress</p>
               <h3 className="text-xl font-display font-black text-white tracking-tight uppercase leading-none">Complex Analysis</h3>
            </div>
         </div>
         <div className="flex items-center gap-8 px-8 border-x border-white/5">
            <div className="text-center">
               <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest mb-1">Location</p>
               <p className="text-sm font-bold text-white uppercase tracking-tight flex items-center gap-2"><MapPin size={14} className="text-brand-neon" /> LH-302</p>
            </div>
            <div className="text-center">
               <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest mb-1">Time Remaining</p>
               <p className="text-sm font-bold text-white uppercase tracking-tight flex items-center gap-2"><Clock size={14} className="text-brand-neon" /> 42 Mins</p>
            </div>
         </div>
         <button className="px-6 py-3 glass-morphism text-brand-neon border-brand-neon/20 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-brand-neon hover:text-brand-deep transition-all shadow-glow shadow-brand-neon/10">
            View Material
         </button>
      </motion.div>

      {/* Grid Architecture */}
      <section className="glass-card overflow-hidden">
        <div className="overflow-x-auto no-scrollbar">
          <div className="min-w-[1100px]">
            {/* Day Headers Architecture */}
            <div className="grid grid-cols-6 bg-white/[0.02] border-b border-white/5">
              <div className="p-8 border-r border-white/5 text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] text-center flex flex-col items-center justify-center bg-white/[0.01]">
                 <Target size={18} className="mb-2 opacity-30" />
                 Time / Day
              </div>
              {days.map((day) => (
                <div key={day} className="p-8 text-[11px] font-black text-white uppercase tracking-[0.2em] text-center border-r border-white/5 last:border-r-0 relative group">
                   {day}
                   {activeSession.day === day && <div className="absolute bottom-0 left-4 right-4 h-1 bg-brand-neon shadow-glow rounded-t-full" />}
                </div>
              ))}
            </div>

            {/* Time Nodes */}
            {times.map((time, tIdx) => (
              <div key={time} className="grid grid-cols-6 border-b border-white/5 last:border-b-0 group/row">
                <div className="p-8 border-r border-white/5 text-[14px] font-black text-white text-center tracking-tighter bg-white/[0.01] flex flex-col items-center justify-center group-hover/row:bg-white/[0.03] transition-colors">
                  {time.split(' ')[0]}
                  <span className="text-[10px] text-slate-600 font-bold block mt-1 tracking-widest uppercase">{time.split(' ')[1]}</span>
                </div>
                {days.map((day) => {
                  const entry = schedule.find(s => s.day === day && s.time === time);
                  const isActive = activeSession.day === day && activeSession.time === time;
                  
                  return (
                    <div key={day} className="p-4 border-r border-white/5 last:border-r-0 min-h-[160px] relative transition-all group/cell">
                      {entry ? (
                        <motion.div
                          whileHover={{ y: -4, scale: 1.02 }}
                          className={`h-full p-5 rounded-2xl glass-morphism border shadow-premium flex flex-col justify-between transition-all cursor-pointer relative overflow-hidden group/item
                            ${isActive ? 'border-brand-neon/40 bg-brand-neon/10' : 'border-white/5 hover:border-brand-neon/30 hover:shadow-glow hover:shadow-brand-neon/5'}
                            ${entry.type === 'Lab' ? 'border-brand-indigo/30' : ''}`}
                        >
                          {isActive && (
                             <div className="absolute top-0 right-0 p-1 bg-brand-neon text-brand-deep rounded-bl-xl shadow-glow">
                                <Zap size={12} strokeWidth={3} />
                             </div>
                          )}
                          
                          <div>
                            <div className="flex items-center justify-between mb-3">
                               <span className={`text-[9px] font-black uppercase tracking-[0.2em] px-2 py-0.5 rounded-md border ${
                                 entry.type === 'Lab' ? 'text-brand-neon border-brand-neon/20' : 
                                 entry.type === 'Lecture' ? 'text-slate-400 border-white/10' : 
                                 'text-amber-400 border-amber-400/20'
                               }`}>{entry.type}</span>
                            </div>
                            <h4 className="text-[15px] font-black text-white leading-tight uppercase tracking-tight group-hover/item:text-brand-neon transition-colors line-clamp-2">{entry.subject}</h4>
                          </div>

                          <div className="space-y-3 pt-4 opacity-60 group-hover/item:opacity-100 transition-opacity">
                            <div className="flex items-center gap-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                              <MapPin size={12} className="text-brand-neon shrink-0" /> <span className="truncate">{entry.room}</span>
                            </div>
                            <div className="flex items-center gap-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                              <User size={12} className="text-brand-neon shrink-0" /> <span className="truncate">{entry.prof}</span>
                            </div>
                          </div>
                        </motion.div>
                      ) : (
                        <div className="h-full border border-dashed border-white/5 rounded-2xl opacity-20 hover:opacity-40 transition-opacity" />
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* System Insight Node */}
      <div className="flex flex-col md:flex-row gap-6">
         <div className="flex-1 glass-card p-8 flex items-center gap-6">
            <div className="w-14 h-14 glass-morphism rounded-3xl flex items-center justify-center text-slate-500">
               <AlertCircle size={28} />
            </div>
            <div>
               <h4 className="text-sm font-black text-white uppercase tracking-widest mb-1">Next Sync Event</h4>
               <p className="text-[12px] font-bold text-slate-400 uppercase tracking-widest">Digital Systems Laboratory in 1h 15m</p>
            </div>
         </div>
         <div className="flex-1 glass-card p-8 flex items-center justify-between">
            <div>
               <h4 className="text-sm font-black text-white uppercase tracking-widest mb-1">Daily Integrity</h4>
               <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-glow" />
                  <p className="text-[12px] font-bold text-slate-400 uppercase tracking-widest">4 / 6 Classes Synchronized</p>
               </div>
            </div>
            <div className="w-20 h-2 bg-white/5 rounded-full overflow-hidden border border-white/5">
                <div className="h-full bg-brand-neon w-[66%]" />
            </div>
         </div>
      </div>
    </div>
  );
};

export default Timetable;


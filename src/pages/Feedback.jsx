import React, { useState } from 'react';
import { 
  MessageSquare, 
  LifeBuoy, 
  Send, 
  CheckCircle, 
  Clock, 
  Shield, 
  AlertCircle,
  FileText,
  ChevronRight,
  ShieldCheck,
  Search,
  Sparkles,
  Zap,
  Filter,
  MoreVertical,
  Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const Feedback = () => {
  const [activeTab, setActiveTab] = useState('submit');
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    category: 'Academic',
    subject: '',
    description: '',
    anonymous: false
  });

  const categories = ['Academic', 'Hostel', 'Infrastructure', 'Placement', 'LMS', 'Other'];

  const pastFeedback = [
    { id: 1, subject: 'Wifi connectivity in Block B', category: 'Infrastructure', status: 'resolved', date: 'Mar 25, 2026' },
    { id: 2, subject: 'Incorrect Attendance for Mar 12', category: 'Academic', status: 'pending', date: 'Mar 15, 2026' },
    { id: 3, subject: 'Course material for CS304 missing', category: 'LMS', status: 'in-progress', date: 'Apr 02, 2026' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    toast.loading('Analyzing report integrity...');
    setTimeout(() => {
      toast.dismiss();
      toast.success('Ticket #22045-09 Synchronized!');
      setSubmitted(false);
      setActiveTab('history');
    }, 2500);
  };

  return (
    <div className="space-y-10 pb-20">
      {/* 3.0 Advocacy Hub Header */}
      <section className="glass-card p-10 flex flex-col md:flex-row justify-between items-center gap-10 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
           <MessageSquare size={160} className="text-brand-neon -rotate-12" />
        </div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
           <div className="w-16 h-16 glass-morphism rounded-3xl flex items-center justify-center text-brand-neon shadow-glow border-white/10">
              <MessageSquare size={32} />
           </div>
           <div>
              <h1 className="text-4xl font-display font-black tracking-tighter uppercase mb-2">Advocacy Center</h1>
              <div className="flex items-center gap-3">
                 <div className="px-3 py-1 glass-morphism rounded-lg text-[10px] font-black text-brand-neon uppercase tracking-[0.2em] border-brand-neon/20">Active Monitoring</div>
                 <span className="text-slate-500 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                    <Sparkles size={14} className="text-brand-neon animate-pulse" /> Support Resolving Nodes: 24/7
                 </span>
              </div>
           </div>
        </div>

        <div className="relative z-10 glass-morphism p-2 rounded-2xl border border-white/5 shadow-inner flex">
           {['submit', 'history'].map((tab) => (
             <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-10 h-14 rounded-xl font-display font-black text-[11px] uppercase tracking-[0.3em] transition-all relative overflow-hidden group
                ${activeTab === tab ? 'text-brand-deep' : 'text-slate-500 hover:text-slate-300'}`}
             >
               {activeTab === tab && (
                 <motion.div 
                   layoutId="activeFeedbackTab" 
                   className="absolute inset-0 bg-brand-neon shadow-glow" 
                   transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                 />
               )}
               <span className="relative z-10">{tab === 'submit' ? 'New Report' : 'My Cases'}</span>
             </button>
           ))}
        </div>
      </section>

      <div className="w-full">
        <AnimatePresence mode="wait">
          {activeTab === 'submit' ? (
            <motion.div 
              key="submit-form"
              initial={{ opacity: 0, scale: 0.98, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -30 }}
              className="glass-card overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left side info architecture */}
                <div className="lg:col-span-4 bg-brand-neon/5 p-12 border-r border-white/5 relative overflow-hidden">
                   <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                     <Shield size={240} className="text-brand-neon rotate-12" />
                   </div>
                   <div className="relative z-10 space-y-12">
                      <div>
                         <h3 className="text-2xl font-display font-black uppercase tracking-tight mb-4 leading-tight">Privacy Protocol</h3>
                         <p className="text-slate-400 text-[14px] font-bold leading-relaxed mb-10 opacity-80 uppercase tracking-wide">
                           Institutional transparency node. Every submission is analyzed by the administration cluster to optimize your campus experience.
                         </p>
                      </div>
                      
                      <div className="space-y-6">
                        {[
                          { icon: ShieldCheck, label: 'Confidential', color: 'text-brand-neon' },
                          { icon: Clock, label: '72h Resolution', color: 'text-slate-400' },
                          { icon: Activity, label: 'Real-time Tracking', color: 'text-brand-neon' },
                        ].map((stat, i) => (
                           <div key={i} className="flex items-center gap-5 group">
                             <div className="w-12 h-12 glass-morphism rounded-2xl flex items-center justify-center border-white/10 group-hover:border-brand-neon/30 transition-all">
                               <stat.icon size={22} className={stat.color} />
                             </div>
                             <span className="text-[10px] font-black uppercase tracking-[0.2em]">{stat.label}</span>
                           </div>
                        ))}
                      </div>

                      <div className="p-8 glass-morphism rounded-[2rem] border-white/5 shadow-premium mt-12 bg-white/[0.02]">
                         <p className="text-[10px] font-black uppercase text-brand-neon tracking-[0.3em] mb-3">Institutional Direct</p>
                         <p className="text-[16px] font-black tracking-tighter">+91 999 888 7776</p>
                         <p className="text-[9px] font-bold text-slate-600 uppercase tracking-widest mt-2">Emergency Response Node</p>
                      </div>
                   </div>
                </div>

                {/* Main Form Nodes */}
                <div className="lg:col-span-8 p-12 lg:p-20 relative">
                  {submitted ? (
                    <motion.div 
                      className="h-[500px] flex flex-col items-center justify-center text-center space-y-10"
                      initial={{ scale: 0.8 }} animate={{ scale: 1 }}
                    >
                      <div className="w-24 h-24 glass-morphism text-brand-neon rounded-4xl items-center justify-center animate-bounce shadow-glow flex border-brand-neon/20">
                        <CheckCircle size={52} />
                      </div>
                      <div>
                         <h2 className="text-4xl font-display font-black uppercase tracking-tighter mb-2">Report Sealed!</h2>
                         <p className="text-slate-500 font-bold max-w-xs uppercase text-xs tracking-[0.3em] leading-loose">
                           Redirecting to secure case distribution hub...
                         </p>
                      </div>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-12">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                        <div className="space-y-4">
                          <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 flex items-center gap-3 px-1">
                            Neural Category <AlertCircle size={14} className="text-brand-neon" />
                          </label>
                          <div className="relative group">
                             <select 
                               value={formData.category}
                               onChange={(e) => setFormData({...formData, category: e.target.value})}
                               className="w-full h-16 glass-morphism border-white/5 rounded-2xl px-6 font-black text-[12px] uppercase tracking-widest outline-none focus:border-brand-neon/30 transition-all appearance-none cursor-pointer"
                             >
                               {categories.map(c => <option key={c} value={c} className="bg-slate-900">{c}</option>)}
                             </select>
                             <ChevronRight className="absolute right-5 top-1/2 -translate-y-1/2 rotate-90 text-slate-600 pointer-events-none" size={20} />
                          </div>
                        </div>

                        <div className="space-y-4">
                          <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 flex items-center gap-3 px-1">
                            Anonymity Node <Shield size={14} className="text-brand-neon" />
                          </label>
                          <div 
                            onClick={() => setFormData({...formData, anonymous: !formData.anonymous})}
                            className={`flex items-center justify-between h-16 px-6 glass-morphism rounded-2xl border transition-all cursor-pointer select-none group
                              ${formData.anonymous ? 'border-emerald-500/30' : 'border-white/5'}`}
                          >
                             <span className={`text-[11px] font-black uppercase tracking-[0.2em] transition-colors ${formData.anonymous ? 'text-emerald-400' : 'text-slate-600'}`}>Seal Identity</span>
                             <div className={`w-12 h-6 rounded-full relative transition-colors duration-500 ${formData.anonymous ? 'bg-emerald-500/20' : 'bg-white/5'}`}>
                                <div className={`absolute top-1.5 w-3 h-3 rounded-full transition-all duration-500 ${formData.anonymous ? 'left-7 bg-emerald-400 shadow-glow' : 'left-2 bg-slate-600'}`} />
                             </div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 px-1">Report Subject</label>
                        <input 
                          type="text" 
                          required
                          value={formData.subject}
                          onChange={(e) => setFormData({...formData, subject: e.target.value})}
                          placeholder="EX: CORE REPOSITORY LATENCY IN BLOCK-G"
                          className="w-full h-16 glass-morphism border-white/5 rounded-2xl px-6 font-black text-[13px] uppercase placeholder:text-slate-700 outline-none focus:border-brand-neon/30 transition-all"
                        />
                      </div>

                      <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 px-1">Transmission Detail</label>
                        <textarea 
                          required
                          rows="6"
                          value={formData.description}
                          onChange={(e) => setFormData({...formData, description: e.target.value})}
                          placeholder="PROVIDE DETAILED ACCOUNT OF THE ANOMALY..."
                          className="w-full p-8 glass-morphism border-white/5 rounded-3xl font-bold text-[14px] placeholder:text-slate-700 outline-none focus:border-brand-neon/30 transition-all resize-none leading-relaxed"
                        ></textarea>
                      </div>

                      <button 
                        type="submit"
                        className="w-full h-20 btn-premium !text-brand-deep font-black text-[12px] uppercase tracking-[0.4em] shadow-glow shadow-brand-neon/5 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-6 group"
                      >
                        Transmit Report <Send size={24} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="history-list"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="space-y-8"
            >
              <div className="glass-card p-4 flex flex-col md:flex-row items-center gap-6">
                 <div className="relative flex-1 group w-full">
                    <Search size={20} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-brand-neon transition-colors" />
                    <input type="text" placeholder="QUERY CASE ARCHIVES..." className="w-full h-14 glass-morphism border-white/5 rounded-2xl pl-16 pr-6 text-[12px] font-black uppercase tracking-widest placeholder:text-slate-700 outline-none" />
                 </div>
                 <button className="h-14 px-8 glass-morphism text-slate-500 hover:text-white rounded-2xl transition-all text-[10px] font-black uppercase tracking-[0.3em] border-white/5 flex items-center gap-3">
                    <Filter size={20} /> Integrity Sort
                 </button>
              </div>

              <div className="grid grid-cols-1 gap-6">
                {pastFeedback.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="glass-card p-10 flex flex-col md:flex-row items-center gap-10 hover:border-brand-neon/20 group relative overflow-hidden"
                  >
                     <div className="absolute top-0 right-0 p-8 opacity-5 invisible group-hover:visible transition-all duration-700">
                        <Zap size={140} className="text-brand-neon rotate-12" />
                     </div>

                    <div className={`w-20 h-20 rounded-3xl flex items-center justify-center shrink-0 shadow-premium border-white/5 relative ${
                      item.status === 'resolved' ? 'text-emerald-400' : 
                      item.status === 'pending' ? 'text-amber-400 animate-pulse' : 
                      'text-brand-neon'
                    }`}>
                      <div className="absolute inset-0 glass-morphism rounded-3xl opacity-50" />
                      {item.status === 'resolved' ? <CheckCircle size={36} className="relative z-10" /> : 
                       item.status === 'pending' ? <Clock size={36} className="relative z-10" /> : 
                       <Activity size={36} className="relative z-10" />}
                    </div>

                    <div className="flex-1 text-center md:text-left">
                      <div className="flex flex-col md:flex-row items-center gap-4 mb-4">
                        <h4 className="text-2xl font-display font-black uppercase tracking-tight group-hover:text-brand-neon transition-colors">{item.subject}</h4>
                        <span className="text-[9px] font-black uppercase tracking-[0.3em] glass-morphism text-slate-500 px-4 py-1.5 rounded-xl border border-white/5 group-hover:border-brand-neon/20 transition-all">
                          {item.category} HUB
                        </span>
                      </div>
                      <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.4em]">Node Record: {item.date}</p>
                    </div>

                    <div className={`flex items-center gap-10 px-8 border-l border-white/5`}>
                      <div className="text-right hidden sm:block">
                         <p className={`text-[12px] font-black uppercase tracking-[0.4em] mb-2 ${
                            item.status === 'resolved' ? 'text-emerald-400' : 
                            item.status === 'pending' ? 'text-amber-400' : 
                            'text-brand-neon'
                         }`}>
                           {item.status}
                         </p>
                         <p className="text-[9px] font-black text-slate-600 uppercase tracking-[0.2em]">Transmission Integrity</p>
                      </div>
                      <button className="w-14 h-14 glass-morphism text-slate-600 rounded-2xl hover:text-brand-neon hover:border-brand-neon/30 transition-all group-hover:scale-110 flex items-center justify-center shadow-premium border-white/10">
                        <ChevronRight size={28} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Feedback;


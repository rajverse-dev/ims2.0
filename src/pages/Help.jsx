import React from 'react';
import { 
  HelpCircle, 
  MessageCircle, 
  Book, 
  Shield, 
  Cpu, 
  Search,
  ChevronRight,
  ExternalLink,
  LifeBuoy,
  FileText,
  Mail
} from 'lucide-react';
import { motion } from 'framer-motion';

const Help = () => {
  const faqs = [
    { q: "How do I sync my attendance?", a: "Attendance synchronization occurs automatically every 4 hours. Ensure your institutional node is active." },
    { q: "Where can I find placement criteria?", a: "Academic and skill-based criteria are listed in the 'Placement Portal' under the Eligibility tab." },
    { q: "How to report a system technicality?", a: "Use the 'Feedback Hub' for critical reports. Our system will prioritize your request." },
    { q: "Can I download my marks statement?", a: "Yes, navigate to 'Marks Hub' and select 'Academic Ledger' to initiate a secure download." }
  ];

  return (
    <div className="space-y-10 pb-20">
      {/* Help Header */}
      <section className="relative glass-card overflow-hidden p-12 flex flex-col items-center text-center gap-6 group">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-neon/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/4 pointer-events-none group-hover:scale-125 transition-transform duration-1000" />
        
        <div className="w-20 h-20 glass-morphism rounded-3xl flex items-center justify-center text-brand-neon border-white/10 shadow-premium group-hover:rotate-12 transition-transform">
           <LifeBuoy size={40} />
        </div>
        
        <div className="relative z-10 space-y-4">
          <h1 className="text-5xl font-display font-black tracking-tighter leading-none uppercase">Cognitive Support</h1>
          <p className="text-slate-500 font-bold text-lg uppercase tracking-widest max-w-2xl mx-auto">
            Retrieve institutional knowledge and system documentation from the RIT-IMS 3.0 support nexus.
          </p>
        </div>

        <div className="max-w-md w-full relative z-10">
           <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input 
                type="text" 
                placeholder="Search the archive..." 
                className="w-full glass-morphism border-white/10 rounded-2xl px-12 py-4 text-[14px] focus:border-brand-neon transition-all outline-none font-bold text-white placeholder:text-slate-600"
              />
           </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <div className="glass-card p-10">
            <h2 className="text-2xl font-display font-black uppercase tracking-tight mb-8">Frequent Synchronizations (FAQ)</h2>
            <div className="space-y-6">
               {faqs.map((faq, i) => (
                 <div key={i} className="glass-morphism p-6 rounded-2xl border-white/5 group hover:border-brand-neon/30 transition-all cursor-pointer">
                    <div className="flex justify-between items-center mb-4">
                       <h3 className="text-lg font-black uppercase tracking-tight leading-none group-hover:text-brand-neon transition-colors">{faq.q}</h3>
                       <ChevronRight size={18} className="text-slate-600 group-hover:translate-x-1 transition-transform" />
                    </div>
                    <p className="text-[13px] text-slate-500 font-bold leading-relaxed">{faq.a}</p>
                 </div>
               ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="glass-card p-8 flex flex-col items-center text-center group active:scale-95 transition-transform cursor-pointer">
                <div className="p-4 glass-morphism rounded-2xl text-brand-neon mb-6 border-white/10 group-hover:shadow-glow transition-all">
                   <Book size={32} />
                </div>
                <h3 className="text-xl font-black uppercase mb-2">Protocol Manual</h3>
                <p className="text-[11px] font-black text-slate-600 tracking-widest uppercase mb-6">SOP Documentation</p>
                <button className="flex items-center gap-2 text-[10px] font-black text-brand-neon uppercase tracking-[0.3em]">
                   Open Ledger <ExternalLink size={12} />
                </button>
             </div>
             
             <div className="glass-card p-8 flex flex-col items-center text-center group active:scale-95 transition-transform cursor-pointer">
                <div className="p-4 glass-morphism rounded-2xl text-brand-indigo mb-6 border-white/10 group-hover:shadow-glow transition-all">
                   <FileText size={32} />
                </div>
                <h3 className="text-xl font-black uppercase mb-2">System Status</h3>
                <p className="text-[11px] font-black text-slate-600 tracking-widest uppercase mb-6">Live Node Health</p>
                <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em]">
                   Sync Health <Activity size={12} className="text-emerald-400" />
                </button>
             </div>
          </div>
        </div>

        <div className="space-y-10">
           <div className="glass-card p-10 flex flex-col items-center text-center">
              <div className="w-16 h-16 glass-morphism rounded-2xl flex items-center justify-center text-brand-neon mb-6 shadow-glow border-white/10 animate-float">
                 <Cpu size={32} />
              </div>
              <h3 className="text-xl font-display font-black uppercase tracking-tighter mb-4">Neural Assistant</h3>
              <p className="text-[12px] font-bold text-slate-500 uppercase tracking-widest mb-10 leading-relaxed">
                 Need real-time synchronization? Initiate a chat with our core node.
              </p>
              <button className="btn-premium w-full h-14 text-[10px] font-black uppercase tracking-[0.3em]">
                 INITIALIZE CHAT
              </button>
           </div>

           <div className="glass-card p-10">
              <h2 className="text-xl font-display font-black uppercase tracking-tight mb-8">Direct Channels</h2>
              <div className="space-y-6">
                 {[
                   { label: 'Technical Query', val: 'sys-ops@rit.edu.in', icon: Mail },
                   { label: 'Admin Support', val: 'dean-office@rit.edu.in', icon: Shield },
                   { label: 'Live Chat', val: 'Active 24/7', icon: MessageCircle },
                 ].map((item, i) => (
                   <div key={i} className="flex items-center gap-4 group cursor-pointer hover:bg-white/5 p-3 rounded-2xl transition-all">
                      <div className="p-3 glass-morphism rounded-xl text-brand-indigo group-hover:text-brand-neon transition-colors">
                         <item.icon size={18} />
                      </div>
                      <div>
                         <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest leading-none mb-1">{item.label}</p>
                         <p className="text-[12px] font-black uppercase tracking-tighter">{item.val}</p>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Help;

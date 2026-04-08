import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageCircle, 
  X, 
  Send, 
  Bot, 
  Sparkles,
  Zap,
  Clock,
  Minus,
  BrainCircuit,
  Command,
  ArrowRight,
  ShieldCheck,
  Cpu
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);
  const [chat, setChat] = useState([
    { role: 'bot', content: 'Protocol initiated. Welcome to RIT-IMS 3.0 Cognitive Hub. I am your Neural Assistant. How can I optimize your academic workflow today?' }
  ]);

  const suggestions = [
    "What's my current attendance?",
    "Show my placement eligibility",
    "Find Semester 4 syllabus",
    "Calculate my target CGPA"
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chat]);

  const handleSend = (e, text = null) => {
    if (e) e.preventDefault();
    const finalMsg = text || message;
    if (!finalMsg.trim()) return;

    const newChat = [...chat, { role: 'user', content: finalMsg }];
    setChat(newChat);
    setMessage('');
    setIsTyping(true);

    // AI logic simulation
    setTimeout(() => {
      setIsTyping(false);
      setChat([...newChat, { 
        role: 'bot', 
        content: `Analyzing records... Your query regarding "${finalMsg}" has been processed. In the production environment, I will retrieve live insights from our RIT Neural Engine.` 
      }]);
    }, 1500);
  };

  return (
    <div className="fixed bottom-10 right-10 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.9, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: 40, scale: 0.9, filter: 'blur(10px)' }}
            className="mb-8 w-[400px] sm:w-[440px] h-[640px] glass-card border-white/10 flex flex-col overflow-hidden shadow-premium"
          >
            {/* AI Header */}
            <div className="p-8 bg-white/5 border-b border-white/5 flex justify-between items-center relative overflow-hidden shrink-0">
               <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none group-hover:scale-125 transition-transform duration-1000">
                  <BrainCircuit size={140} className="text-brand-neon rotate-12" />
               </div>
               
               <div className="flex items-center gap-5 relative z-10">
                <div className="w-14 h-14 glass-morphism rounded-2xl flex items-center justify-center text-brand-neon shadow-glow border-white/20 relative group">
                  <Cpu size={28} className="group-hover:rotate-180 transition-transform duration-1000" />
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 glass-morphism rounded-full flex items-center justify-center border-white/20">
                     <div className="w-3 h-3 bg-brand-neon rounded-full animate-pulse shadow-glow" />
                  </div>
                </div>
                <div>
                  <h3 className="font-display font-black text-xl tracking-tighter leading-none mb-1 uppercase">Neural Core</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Institutional AI Node</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 relative z-10">
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-3 glass-morphism text-slate-500 hover:text-white rounded-xl transition-all border-white/10 hover:border-white/30"
                >
                  <Minus size={18} />
                </button>
              </div>
            </div>

            {/* Knowledge Flux (Chat Body) */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-8 no-scrollbar bg-white/[0.02] scroll-smooth">
              {chat.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: msg.role === 'bot' ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex ${msg.role === 'bot' ? 'justify-start' : 'justify-end'}`}
                >
                   {msg.role === 'bot' && (
                     <div className="w-8 h-8 rounded-lg glass-morphism flex items-center justify-center text-brand-neon border-white/10 shrink-0 mr-3 mt-1">
                        <Bot size={14} />
                     </div>
                   )}
                  <div className={`max-w-[85%] p-5 rounded-2xl text-[14px] font-medium leading-relaxed transition-all shadow-premium ${
                    msg.role === 'bot' 
                      ? 'glass-morphism text-secondary border-white/5 rounded-tl-none' 
                      : 'bg-brand-neon text-brand-deep font-black rounded-tr-none shadow-glow shadow-brand-neon/20'
                  }`}>
                    {msg.content}
                    {msg.role === 'bot' && (
                       <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between text-[10px] font-black text-slate-600 uppercase tracking-widest">
                          <span className="flex items-center gap-1.5"><ShieldCheck size={10} /> Verified Sync</span>
                          <Clock size={10} />
                       </div>
                    )}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start items-center gap-3">
                   <div className="w-8 h-8 rounded-lg glass-morphism flex items-center justify-center text-brand-neon border-white/10">
                      <Bot size={14} />
                   </div>
                   <div className="glass-morphism px-4 py-3 rounded-2xl rounded-tl-none border-white/5 flex gap-1.5 items-center">
                      <div className="w-1.5 h-1.5 bg-brand-neon rounded-full animate-bounce shadow-glow" style={{ animationDelay: '0ms' }} />
                      <div className="w-1.5 h-1.5 bg-brand-neon rounded-full animate-bounce shadow-glow" style={{ animationDelay: '200ms' }} />
                      <div className="w-1.5 h-1.5 bg-brand-neon rounded-full animate-bounce shadow-glow" style={{ animationDelay: '400ms' }} />
                   </div>
                </motion.div>
              )}
            </div>

            {/* Input & Commands */}
            <div className="p-8 border-t border-white/5 bg-white/[0.03] space-y-6 shrink-0">
              <div className="flex flex-wrap gap-2">
                 {suggestions.map(s => (
                   <button 
                     key={s} 
                     onClick={() => handleSend(null, s)}
                     className="px-3 py-1.5 glass-morphism rounded-xl text-[10px] font-black text-slate-500 hover:text-white hover:border-brand-neon/50 uppercase tracking-widest transition-all"
                   >
                     {s}
                   </button>
                 ))}
              </div>
              
              <form onSubmit={handleSend} className="relative group focus-within:scale-[1.02] transition-all">
                <input
                  type="text"
                  placeholder="Execute query..."
                  className="w-full glass-morphism border-white/10 rounded-2xl px-6 py-5 pr-16 text-[14px] focus:border-brand-neon transition-all outline-none font-bold placeholder:text-slate-600"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
                <button 
                  type="submit"
                  className="absolute right-2 top-2 bottom-2 px-5 bg-brand-neon text-brand-deep rounded-xl hover:scale-105 active:scale-95 transition-all shadow-glow shadow-brand-neon/20 flex items-center justify-center group/btn"
                >
                  <Send size={18} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                </button>
              </form>
              <div className="flex items-center justify-between text-[10px] font-black text-slate-600 uppercase tracking-[0.2em]">
                 <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-emerald-500 shadow-glow" /> System Latency: 0.2ms</span>
                 <span className="flex items-center gap-1">Neural 2.0 <Sparkles size={10} className="text-brand-neon" /></span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        animate={isOpen ? { scale: 0.9, rotate: 180 } : { scale: 1, rotate: 0 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-20 h-20 glass-morphism text-brand-neon rounded-3xl flex items-center justify-center shadow-premium hover:shadow-glow hover:border-brand-neon/50 transition-all border-white/10 group relative"
      >
        <div className="absolute inset-0 bg-brand-neon/5 rounded-3xl animate-pulse" />
        {isOpen ? <X size={28} strokeWidth={2.5} /> : (
          <div className="relative">
             <MessageCircle size={32} className="group-hover:scale-110 transition-transform shadow-glow" />
             <Sparkles size={14} className="absolute -top-3 -right-3 text-brand-neon animate-pulse" />
          </div>
        )}
      </motion.button>
    </div>
  );
};

export default Chatbot;


import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Command, X, Book, Users, Calendar, Briefcase, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const GlobalSearch = ({ isOpen, setIsOpen }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const results = [
    { name: 'Dashboard', icon: Book, path: '/', category: 'Navigation' },
    { name: 'Attendance Records', icon: Users, path: '/attendance', category: 'Academic' },
    { name: 'Weekly Timetable', icon: Calendar, path: '/timetable', category: 'Academic' },
    { name: 'Placement Portal', icon: Briefcase, path: '/placement', category: 'Career' },
    { name: 'Marks & Results', icon: FileText, path: '/marks', category: 'Academic' },
  ].filter(item => item.name.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen(prev => !prev);
      }
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-[60]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="fixed top-[15%] left-1/2 -translate-x-1/2 w-full max-w-2xl z-[70] p-4"
          >
            <div className="glass-card shadow-premium border-white/10 overflow-hidden">
              <div className="p-6 border-b border-white/5 flex items-center gap-4">
                <Search size={24} className="text-brand-neon" />
                <input
                  autoFocus
                  type="text"
                  placeholder="Search commands, pages, or records..."
                  className="bg-transparent border-none outline-none text-xl placeholder:text-slate-500 w-full font-medium"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <div className="flex items-center gap-2 px-2 py-1 glass-morphism rounded-lg border-white/10">
                  <Command size={14} className="text-slate-400" />
                  <span className="text-[10px] font-black text-slate-400">K</span>
                </div>
              </div>

              <div className="max-h-[400px] overflow-y-auto p-2 no-scrollbar">
                {results.length > 0 ? (
                  <div className="space-y-4 p-4">
                    {['Navigation', 'Academic', 'Career'].map(cat => {
                      const catResults = results.filter(r => r.category === cat);
                      if (catResults.length === 0) return null;
                      return (
                        <div key={cat} className="space-y-2">
                          <h3 className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em] px-2">{cat}</h3>
                          {catResults.map(item => (
                            <button
                              key={item.name}
                              onClick={() => {
                                navigate(item.path);
                                setIsOpen(false);
                              }}
                              className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-white/5 transition-all group"
                            >
                              <div className="flex items-center gap-4">
                                <div className="w-10 h-10 glass-morphism rounded-xl flex items-center justify-center text-slate-400 group-hover:text-brand-neon group-hover:border-brand-neon/50 transition-all">
                                  <item.icon size={20} />
                                </div>
                                <span className="text-lg font-bold group-hover:text-brand-neon transition-colors">{item.name}</span>
                              </div>
                              <ArrowUpRight size={18} className="text-slate-600 opacity-0 group-hover:opacity-100 transition-all" />
                            </button>
                          ))}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="p-20 text-center">
                    <div className="w-16 h-16 glass-morphism rounded-2xl flex items-center justify-center mx-auto mb-4 text-slate-600">
                      <Search size={32} />
                    </div>
                    <p className="text-slate-400 font-bold">No results found for "{query}"</p>
                  </div>
                )}
              </div>

              <div className="p-4 bg-white/5 border-t border-white/5 flex justify-between items-center">
                 <div className="flex gap-4">
                     <div className="flex items-center gap-2">
                        <kbd className="px-1.5 py-0.5 glass-morphism border border-white/10 rounded text-[10px] font-black text-slate-400">ESC</kbd>
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">to close</span>
                     </div>
                 </div>
                 <p className="text-[10px] font-black text-brand-neon uppercase tracking-widest">RIT Intelligence Hub</p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const ArrowUpRight = ({ size, className }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2.5" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <line x1="7" y1="17" x2="17" y2="7"></line>
    <polyline points="7 7 17 7 17 17"></polyline>
  </svg>
);

export default GlobalSearch;

import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  UserCheck, 
  Calendar, 
  ClipboardList, 
  BookOpen, 
  Briefcase, 
  MessageSquare, 
  User, 
  LogOut,
  ChevronLeft,
  ChevronRight,
  BrainCircuit,
  Settings,
  HelpCircle,
  Sparkles,
  ShieldCheck,
  Search,
  Trophy
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

const Sidebar = ({ isOpen, setIsOpen, openSearch }) => {
  const { user, logout } = useAuth();

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { name: 'Attendance Records', icon: UserCheck, path: '/attendance' },
    { name: 'Academic Schedule', icon: Calendar, path: '/timetable' },
    { name: 'Marks Hub', icon: ClipboardList, path: '/marks' },
    { name: 'Learning Space', icon: BookOpen, path: '/lms' },
    { name: 'Placement Portal', icon: Briefcase, path: '/placement' },
    { name: 'Feedback Hub', icon: MessageSquare, path: '/feedback' },
    { name: 'Events Hub', icon: Trophy, path: '/events' },
  ];

  return (
    <motion.aside
      initial={false}
      animate={{ 
        width: isOpen ? '280px' : '90px',
      }}
      className="fixed left-4 top-4 bottom-4 glass-card z-50 flex flex-col border-white/5 transition-all duration-500 ease-out hidden md:flex"
    >
      {/* Brand Header */}
      <div className="p-6 h-24 flex items-center gap-4 shrink-0 overflow-hidden">
        <div className="w-12 h-12 glass-morphism rounded-2xl flex items-center justify-center text-brand-neon shadow-glow border-white/10 shrink-0">
          <BrainCircuit size={28} />
        </div>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="flex flex-col"
            >
              <span className="font-display font-black text-lg text-white uppercase tracking-tighter leading-none">RIT IMS</span>
              <span className="text-[10px] font-black text-brand-neon uppercase tracking-[0.3em]">Version 3.0</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Global Search Trigger */}
      <div className="px-4 mb-6">
        <button 
          onClick={openSearch}
          className={`w-full flex items-center gap-3 px-4 py-3 glass-morphism rounded-xl border-white/5 hover:border-brand-neon/30 hover:bg-white/5 transition-all text-slate-500 group ${!isOpen && 'justify-center px-0'}`}
        >
          <Search size={18} className="group-hover:text-brand-neon transition-colors" />
          {isOpen && (
            <div className="flex justify-between items-center w-full">
              <span className="text-[11px] font-black uppercase tracking-widest group-hover:text-white">Search Hub</span>
              <div className="flex items-center gap-1 opacity-40">
                <span className="text-[10px]">⌘</span>
                <span className="text-[10px]">K</span>
              </div>
            </div>
          )}
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 px-4 space-y-1.5 overflow-y-auto no-scrollbar scroll-smooth">
        <p className={`text-[10px] font-black text-slate-600 uppercase tracking-[0.4em] mb-4 px-2 ${!isOpen && 'text-center'}`}>
          {isOpen ? 'Academic Core' : '•'}
        </p>
        
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) => `
              flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-300 group relative
              ${isActive 
                ? 'bg-gradient-to-r from-brand-neon/20 to-transparent text-white border-l-2 border-brand-neon shadow-glow shadow-brand-neon/5' 
                : 'text-slate-500 hover:text-white hover:bg-white/5 border-l-2 border-transparent'}
              ${!isOpen && 'justify-center px-0'}
            `}
          >
            {({ isActive }) => (
              <>
                <div className={`shrink-0 transition-transform duration-300 ${isActive ? 'rotate-0 scale-110' : 'group-hover:scale-110'}`}>
                  <item.icon size={20} className={isActive ? 'text-brand-neon' : ''} />
                </div>
                {isOpen && (
                  <motion.span 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-[13px] font-black uppercase tracking-widest whitespace-nowrap"
                  >
                    {item.name}
                  </motion.span>
                )}
                {isActive && (
                  <motion.div 
                    layoutId="active-pill"
                    className="absolute right-3 w-1.5 h-1.5 rounded-full bg-brand-neon shadow-glow" 
                  />
                )}
                {!isOpen && (
                  <div className="absolute left-full ml-6 px-3 py-2 bg-background-dark border border-white/10 text-white text-[10px] font-black uppercase tracking-widest rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-all whitespace-nowrap z-50 translate-x-[-10px] group-hover:translate-x-0">
                    {item.name}
                  </div>
                )}
              </>
            )}
          </NavLink>
        ))}

        <div className="pt-8 space-y-1.5">
          <p className={`text-[10px] font-black text-slate-600 uppercase tracking-[0.4em] mb-4 px-2 ${!isOpen && 'text-center'}`}>
            {isOpen ? 'Support' : '•'}
          </p>
          {[
            { name: 'System Support', icon: HelpCircle, path: '/help' },
            { name: 'Core Settings', icon: Settings, path: '/profile' }
          ].map(item => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) => `
                flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all text-slate-500 hover:text-white hover:bg-white/5 group relative
                ${!isOpen && 'justify-center px-0'}
              `}
            >
              <item.icon size={20} className="shrink-0 group-hover:scale-110 transition-transform" />
              {isOpen && <span className="text-[13px] font-black uppercase tracking-widest truncate">{item.name}</span>}
              {!isOpen && (
                <div className="absolute left-full ml-6 px-3 py-2 bg-background-dark border border-white/10 text-white text-[10px] font-black uppercase tracking-widest rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-all whitespace-nowrap z-50">
                  {item.name}
                </div>
              )}
            </NavLink>
          ))}
        </div>
      </div>

      {/* Footer Profile */}
      <div className="p-4 shrink-0 mt-auto">
        <div className={`flex items-center gap-3 p-3 glass-morphism rounded-2xl border-white/5 group h-16 ${!isOpen && 'justify-center'}`}>
           <div className="w-10 h-10 rounded-xl bg-brand-deep border border-brand-neon/30 flex items-center justify-center shrink-0 overflow-hidden relative">
              <img src={user?.avatar} alt="" className="w-full h-full object-cover" />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-brand-deep rounded-full ring-2 ring-emerald-500/20" />
           </div>
           {isOpen && (
             <div className="flex-1 min-w-0">
                <p className="text-[11px] font-black text-white uppercase tracking-wider truncate">{user?.name || 'Administrator'}</p>
                <p className="text-[10px] font-bold text-slate-500 uppercase truncate">{user?.role || 'Staff'}</p>
             </div>
           )}
           {isOpen && (
             <button 
               onClick={logout}
               className="p-2 text-slate-500 hover:text-red-400 transition-colors"
             >
                <LogOut size={18} />
             </button>
           )}
        </div>
        
        {/* Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-12 glass-morphism rounded-r-xl border-l-0 border-white/10 flex items-center justify-center text-slate-500 hover:text-brand-neon transition-all hover:bg-white/5 active:scale-95"
        >
          {isOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
        </button>
      </div>
    </motion.aside>
  );
};

export default Sidebar;


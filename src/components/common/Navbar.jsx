import React, { useState } from 'react';
import { 
  Bell, 
  Search, 
  User, 
  Settings, 
  LogOut, 
  ChevronDown,
  Menu,
  Sparkles,
  Clock,
  CheckCircle2,
  AlertCircle,
  Command,
  LayoutDashboard,
  Sun,
  Moon
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = ({ toggleMobileSidebar, openSearch }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    { id: 1, title: 'Marks Synchronized', body: 'Semester 4 final results are now live.', time: '2m ago', type: 'success', icon: CheckCircle2 },
    { id: 2, title: 'Attendance Alert', body: 'Physics II attendance is below 75%.', time: '1h ago', type: 'warning', icon: AlertCircle },
    { id: 3, title: 'Placement Drive', body: 'Microsoft invitation received.', time: '5h ago', type: 'info', icon: Bell },
  ];

  return (
    <nav className="fixed top-0 right-0 left-0 z-40 h-24 px-6 md:px-10 flex items-center justify-between pointer-events-none">
      <div className="h-20 w-full max-w-7xl mx-auto flex items-center justify-between gap-6 glass-morphism rounded-[24px] border-white/10 px-6 shadow-premium pointer-events-auto mt-4">
        {/* Left: Mobile Menu & Breadcrumbs */}
        <div className="flex items-center gap-6">
          <button 
            onClick={toggleMobileSidebar}
            className="md:hidden p-3 text-slate-400 hover:text-white rounded-xl transition-all border border-white/5 bg-white/5"
          >
            <Menu size={20} />
          </button>
          
          <div className="hidden md:flex items-center gap-3">
             <div className="w-1.5 h-1.5 rounded-full bg-brand-neon shadow-glow" />
             <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Institutional Node</span>
             <span className="text-slate-700">/</span>
             <span className="text-[10px] font-black text-white uppercase tracking-widest whitespace-nowrap">Dashboard Alpha</span>
          </div>
        </div>

        {/* Center: Quick Search Trigger */}
        <div className="flex-1 max-w-md hidden lg:block">
           <button 
             onClick={openSearch}
             className="w-full flex items-center justify-between px-6 py-3 glass-morphism rounded-2xl border-white/5 hover:border-brand-neon/30 text-slate-500 hover:text-slate-300 transition-all group"
           >
              <div className="flex items-center gap-3">
                 <Search size={18} />
                 <span className="text-[12px] font-bold uppercase tracking-widest">Global Intelligence Command...</span>
              </div>
              <div className="flex items-center gap-1.5 px-1.5 py-0.5 rounded border border-white/10 bg-white/5">
                 <Command size={10} className="text-slate-500" />
                 <span className="text-[10px] font-black text-slate-500">K</span>
              </div>
           </button>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-4">
          {/* Theme Toggle */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleTheme}
            className="p-3 rounded-xl glass-morphism text-brand-neon border border-white/10 hover:border-brand-neon/50 transition-all flex items-center justify-center shadow-premium"
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </motion.button>

          {/* Notifications */}
          <div className="relative">
            <button 
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowProfileDropdown(false);
              }}
              className={`p-3 rounded-xl transition-all relative border ${showNotifications ? 'bg-brand-neon text-brand-deep border-brand-neon shadow-glow' : 'glass-morphism text-slate-500 border-white/10 hover:border-white/30'}`}
            >
              <Bell size={18} />
              <span className={`absolute top-2.5 right-2.5 w-2 h-2 rounded-full border-2 border-background-dark ${showNotifications ? 'bg-brand-deep' : 'bg-brand-neon'}`}></span>
            </button>

            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 15, scale: 0.95 }}
                  className="absolute right-0 mt-6 w-96 glass-card shadow-premium border-white/10 overflow-hidden"
                >
                  <div className="p-5 border-b border-white/5 flex justify-between items-center bg-white/5">
                    <h3 className="text-sm font-black text-white uppercase tracking-widest">Synchronized Updates</h3>
                    <span className="text-[10px] font-black text-brand-neon uppercase tracking-widest py-1 px-3 glass-morphism rounded-full border border-brand-neon/20">3 Unread</span>
                  </div>
                  <div className="max-h-[400px] overflow-y-auto no-scrollbar py-2">
                    {notifications.map((n) => (
                      <div key={n.id} className="px-6 py-4 hover:bg-white/5 transition-colors cursor-pointer group">
                        <div className="flex gap-5">
                           <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border border-white/5 glass-morphism ${n.type === 'warning' ? 'text-red-400' : n.type === 'success' ? 'text-brand-neon' : 'text-brand-indigo'}`}>
                              <n.icon size={22} />
                           </div>
                           <div className="flex-1 space-y-1">
                              <h4 className="font-black text-[14px] text-white group-hover:text-brand-neon transition-colors uppercase leading-none">{n.title}</h4>
                              <p className="text-[12px] text-slate-500 leading-snug line-clamp-2">{n.body}</p>
                              <div className="flex items-center gap-2 pt-2">
                                 <Clock size={10} className="text-slate-600" />
                                 <span className="text-[10px] text-slate-600 font-black uppercase tracking-wider">{n.time}</span>
                              </div>
                           </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="w-full p-5 text-[10px] font-black text-slate-600 uppercase tracking-[0.3em] hover:bg-brand-neon/10 hover:text-brand-neon transition-colors border-t border-white/5">
                    Clear Chronology
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Profile Access */}
          <div className="relative">
            <button 
              onClick={() => {
                setShowProfileDropdown(!showProfileDropdown);
                setShowNotifications(false);
              }}
              className="flex items-center gap-3 p-1 rounded-2xl glass-morphism border-white/10 hover:border-brand-neon/30 hover:bg-white/5 transition-all group"
            >
              <div className="w-10 h-10 rounded-xl overflow-hidden border border-white/10 shadow-glow shadow-black/50 relative">
                <img 
                  src={user?.avatar || 'https://ui-avatars.com/api/?name=Guest'} 
                  alt="User" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/60 to-transparent" />
              </div>
              <ChevronDown size={14} className={`text-slate-500 transition-transform duration-500 mr-2 ${showProfileDropdown ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {showProfileDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 15, scale: 0.95 }}
                  className="absolute right-0 mt-6 w-72 glass-card shadow-premium border-white/10 p-2"
                >
                  <div className="p-4 border-b border-white/5 mb-2 flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-brand-deep border border-brand-neon/30 flex items-center justify-center overflow-hidden">
                       <img src={user?.avatar} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-white uppercase tracking-tighter leading-none mb-1 truncate max-w-[140px]">{user?.name}</h4>
                      <p className="text-[10px] text-brand-neon font-black uppercase tracking-[0.2em]">{user?.role}</p>
                    </div>
                  </div>
                  
                  {[
                    { name: 'Core Profile', icon: User, path: '/profile' },
                    { name: 'Global Nodes', icon: LayoutDashboard, path: '/' },
                    { name: 'System Settings', icon: Settings, path: '/profile' }
                  ].map(item => (
                    <button key={item.name} className="w-full p-4 flex items-center gap-4 text-slate-400 hover:bg-white/5 hover:text-white transition-all rounded-2xl font-black text-[11px] uppercase tracking-widest group">
                      <item.icon size={18} className="group-hover:text-brand-neon group-hover:scale-110 transition-all" /> {item.name}
                    </button>
                  ))}
                  
                  <div className="h-px bg-white/5 my-2 mx-4"></div>
                  <button 
                    onClick={logout}
                    className="w-full p-4 flex items-center gap-4 text-red-400 hover:bg-red-500/10 transition-all rounded-2xl font-black text-[11px] uppercase tracking-[0.3em] group"
                  >
                    <LogOut size={18} className="group-hover:translate-x-1 transition-transform" /> Exit Session
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;


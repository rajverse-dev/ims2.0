import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import GlobalSearch from './GlobalSearch';
import { useAuth } from '../../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldAlert, LogOut, LayoutDashboard, User, ClipboardList, BookOpen, Briefcase, MessageSquare, Settings, Bell, Calendar, Home } from 'lucide-react';
import Chatbot from '../chatbot/Chatbot';

const Layout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div className="min-h-screen font-sans selection:bg-brand-neon/30 selection:text-white overflow-x-hidden transition-colors duration-500">
      <div className="noise-overlay" />
      
      <Sidebar 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
        openSearch={() => setIsSearchOpen(true)}
      />
      
      <GlobalSearch isOpen={isSearchOpen} setIsOpen={setIsSearchOpen} />

      {/* Mobile Top Bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 glass-morphism z-40 px-4 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-2">
           <div className="w-8 h-8 glass-morphism rounded-lg flex items-center justify-center text-brand-neon border-white/10">
              <ShieldAlert size={18} />
           </div>
           <span className="font-display font-black text-sm text-white uppercase tracking-tighter">RIT-IMS 3.0</span>
        </div>
        <button 
          onClick={logout}
          className="p-2 text-red-400"
        >
          <LogOut size={18} />
        </button>
      </div>

      <div className={`transition-all duration-500 min-h-screen flex flex-col ${isSidebarOpen ? 'md:pl-[280px]' : 'md:pl-[90px]'}`}>
        <Navbar 
          toggleMobileSidebar={() => setIsMobileSidebarOpen(true)} 
          openSearch={() => setIsSearchOpen(true)}
        />
        
        <main className="flex-1 mt-32 p-4 md:p-10 lg:p-12 w-full max-w-7xl mx-auto overflow-x-hidden relative z-10">
          <Outlet />
        </main>

        {/* Mobile Bottom Navigation */}
        <div className="md:hidden fixed bottom-6 left-6 right-6 h-16 glass-morphism rounded-2xl z-40 border-white/10 px-6 flex items-center justify-between shadow-premium">
           {[
             { icon: Home, path: '/' },
             { icon: Calendar, path: '/timetable' },
             { icon: Bell, path: '/help' },
             { icon: User, path: '/profile' },
           ].map((item, i) => (
             <button 
               key={i}
               onClick={() => navigate(item.path)}
               className={`p-2 transition-all ${location.pathname === item.path ? 'text-brand-neon scale-110 shadow-glow shadow-brand-neon/20' : 'text-slate-500'}`}
             >
               <item.icon size={22} />
             </button>
           ))}
        </div>
      </div>

      <Chatbot />
    </div>
  );
};

export default Layout;


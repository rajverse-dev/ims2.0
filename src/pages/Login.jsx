import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { 
  Lock, 
  User, 
  ShieldCheck, 
  ArrowRight, 
  Sparkles,
  BrainCircuit,
  GraduationCap,
  Shield,
  CheckCircle,
  Command,
  LayoutDashboard
} from 'lucide-react';
import toast from 'react-hot-toast';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (username && password) {
      setIsLoading(true);
      setTimeout(() => {
        const userData = {
          name: username,
          role: role,
          email: `${username.toLowerCase()}@rit.edu.in`,
          avatar: `https://ui-avatars.com/api/?name=${username}&background=random`
        };
        login(userData);
        toast.success(`Access Synchronized. Welcome, ${username}!`);
        navigate('/');
      }, 1500);
    } else {
      toast.error('Please facilitate your credentials');
    }
  };

  const roles = [
    { id: 'student', label: 'Student', icon: GraduationCap },
    { id: 'faculty', label: 'Faculty', icon: User },
    { id: 'admin', label: 'Admin', icon: Shield },
  ];

  return (
    <div className="min-h-screen w-full bg-background-dark flex relative overflow-hidden font-sans">
      <div className="noise-overlay" />
      
      {/* Left Side: Immersive Brand Zone */}
      <div className="hidden lg:flex lg:w-3/5 relative gradient-bg overflow-hidden items-center justify-center p-20">
        {/* Animated Background Elements */}
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/4 -left-1/4 w-[800px] h-[800px] bg-brand-neon/10 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-1/4 -right-1/4 w-[600px] h-[600px] bg-brand-indigo/30 rounded-full blur-[100px]" 
        />

        <div className="relative z-10 w-full max-w-2xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex items-center gap-4 mb-20"
          >
            <div className="w-14 h-14 glass-morphism rounded-2xl flex items-center justify-center text-brand-neon shadow-glow">
              <BrainCircuit size={32} />
            </div>
            <h2 className="text-3xl font-display font-black text-white tracking-tighter uppercase">
              RIT-IMS <span className="text-brand-neon">3.0</span>
            </h2>
          </motion.div>

          <div className="space-y-8">
            <motion.h1 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="text-7xl font-display font-black text-white leading-[0.9] tracking-tighter"
            >
              The Modern <br /> 
              <span className="gradient-text">Academic Standard</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-xl text-slate-300 font-medium max-w-lg leading-relaxed"
            >
              Experience a sophisticated environment built for high-performance learning. 
              Precision-engineered for the next generation.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex gap-12 pt-10"
            >
              {[
                { label: 'Uptime', val: '99.9%' },
                { label: 'Security', val: 'AES-256' },
                { label: 'Speed', val: '<100ms' }
              ].map((stat, i) => (
                <div key={i}>
                  <p className="text-3xl font-black text-white tracking-tighter">{stat.val}</p>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-neon">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Floating Visual Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 right-20 w-40 h-40 glass-morphism rounded-3xl rotate-12 flex items-center justify-center text-brand-neon/40 border-white/5"
          >
            <GraduationCap size={80} />
          </motion.div>
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-1/4 left-10 w-32 h-32 glass-morphism rounded-[2.5rem] -rotate-12 flex items-center justify-center text-brand-indigo/40 border-white/5"
          >
            <ShieldCheck size={60} />
          </motion.div>
        </div>
      </div>

      {/* Right Side: Login Core */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 lg:p-20 relative">
        <div className="w-full max-w-md relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-display font-black text-white tracking-tighter uppercase mb-2">Portal Sync</h2>
            <p className="text-slate-500 font-bold text-xs uppercase tracking-[0.3em] flex items-center justify-center gap-2">
              <Lock size={12} className="text-brand-neon" /> Multi-factor authentication
            </p>
          </motion.div>

          {/* Role Switcher */}
          <div className="glass-card p-1.5 mb-8 relative flex items-center">
             <div 
               className="absolute bg-brand-neon shadow-glow h-[calc(100%-12px)] rounded-xl transition-all duration-500 ease-out z-0"
               style={{ 
                 width: 'calc(33.33% - 4px)', 
                 left: `calc(${roles.findIndex(r => r.id === role) * 33.33}% + 6px)` 
               }}
             />
             {roles.map((r) => (
               <button
                 key={r.id}
                 onClick={() => setRole(r.id)}
                 className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-[11px] font-black uppercase tracking-widest relative z-10 transition-colors duration-300 ${role === r.id ? 'text-brand-deep' : 'text-slate-400 hover:text-slate-200'}`}
               >
                 <r.icon size={14} />
                 {r.label}
               </button>
             ))}
          </div>

          {/* Login Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-10"
          >
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] px-1">Identity Access</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" size={18} />
                  <input
                    type="text"
                    required
                    placeholder="Enter PRN / Email"
                    className="input-premium pl-12"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] px-1">Security Key</label>
                <div className="relative">
                  <Command className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" size={18} />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    className="input-premium pl-12"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between px-1">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className="w-6 h-6 rounded-lg border-2 border-white/10 flex items-center justify-center transition-all group-hover:border-brand-neon/50 bg-white/5 backdrop-blur-sm">
                    <input type="checkbox" className="peer hidden" />
                    <CheckCircle className="w-4 h-4 text-brand-neon opacity-0 peer-checked:opacity-100 transition-opacity" />
                  </div>
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest group-hover:text-slate-300">Remember session</span>
                </label>
                <a href="#" className="text-[10px] font-black text-brand-neon uppercase tracking-widest hover:brightness-125">Lost access?</a>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isLoading}
                className="btn-premium w-full mt-4"
              >
                {isLoading ? (
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.1 }}
                        className="w-1.5 h-1.5 bg-brand-deep rounded-full"
                      />
                    ))}
                  </div>
                ) : (
                  <>
                    Initialize Connection <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-12 text-center"
          >
            <p className="text-[10px] font-black text-slate-600 tracking-[0.5em] uppercase mb-4">RIT Secure Nodes</p>
            <div className="flex justify-center gap-8">
              <Shield size={16} className="text-slate-700 hover:text-brand-neon transition-colors cursor-pointer" />
              <LayoutDashboard size={16} className="text-slate-700 hover:text-brand-neon transition-colors cursor-pointer" />
              <Sparkles size={16} className="text-slate-700 hover:text-brand-neon transition-colors cursor-pointer" />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Login;


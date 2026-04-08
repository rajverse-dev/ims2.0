import React from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  ShieldCheck, 
  LogOut, 
  Edit3, 
  Camera,
  Activity,
  Award,
  Zap,
  Cpu,
  BrainCircuit,
  Settings,
  Lock,
  Bell,
  Fingerprint
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Profile = () => {
  const { user, logout } = useAuth();

  const academicInfo = [
    { label: 'Register Number', value: '712821104045', icon: Fingerprint },
    { label: 'Program', value: 'B.E. Computer Science', icon: Award },
    { label: 'Semester', value: '06', icon: Activity },
    { label: 'Section', value: 'A', icon: MapPin },
  ];

  const securityNodes = [
    { title: 'Multi-Factor Auth', status: 'Enabled', icon: ShieldCheck, color: 'text-brand-neon' },
    { title: 'Neural Encryption', status: 'Dynamic', icon: Lock, color: 'text-brand-indigo' },
    { title: 'Protocol Logs', status: 'Active', icon: Activity, color: 'text-emerald-400' },
  ];

  return (
    <div className="space-y-10 pb-20">
      {/* Profile Header Node */}
      <section className="relative glass-card overflow-hidden p-12 flex flex-col lg:flex-row items-center gap-12 group">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-neon/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/4 pointer-events-none transition-transform duration-1000 group-hover:scale-110" />
        
        <div className="relative group/avatar">
           <div className="w-48 h-48 rounded-[3rem] glass-morphism p-1.5 border-white/5 shadow-premium overflow-hidden relative">
              <img 
                src={user?.avatar || 'https://ui-avatars.com/api/?name=User&background=random'} 
                alt="Profile" 
                className="w-full h-full object-cover rounded-[2.8rem] group-hover/avatar:scale-110 transition-transform duration-700" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/80 via-transparent to-transparent opacity-0 group-hover/avatar:opacity-100 transition-opacity flex items-end justify-center p-6">
                 <button className="w-full py-3 glass-morphism rounded-xl text-[10px] font-black text-white uppercase tracking-widest border-white/10 flex items-center justify-center gap-2">
                    <Camera size={14} /> Update Sync
                 </button>
              </div>
           </div>
           <div className="absolute -bottom-2 -right-2 w-12 h-12 glass-morphism rounded-2xl flex items-center justify-center text-brand-neon border-white/10 shadow-glow">
              <Zap size={22} className="animate-pulse" />
           </div>
        </div>

        <div className="flex-1 space-y-6 text-center lg:text-left relative z-10">
          <div>
            <div className="flex flex-wrap justify-center lg:justify-start items-center gap-4 mb-4">
              <span className="px-4 py-1 glass-morphism rounded-full text-[10px] font-black text-brand-neon uppercase tracking-widest border-brand-neon/20 shadow-glow shadow-brand-neon/5">
                Authorized Node
              </span>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Connection Stable
              </span>
            </div>
            <h1 className="text-6xl font-display font-black tracking-tighter leading-none mb-3">
              {user?.name || 'Administrator'}
            </h1>
            <p className="text-slate-400 font-bold text-xl uppercase tracking-wider">{user?.role || 'Academic User'}</p>
          </div>

          <div className="flex flex-wrap justify-center lg:justify-start gap-4">
            <button className="btn-premium px-8 h-14 text-[10px] font-black tracking-[0.3em]">
               <Edit3 size={18} className="text-brand-deep" /> EDIT PROTOCOLS
            </button>
            <button 
              onClick={logout}
              className="px-8 h-14 glass-morphism rounded-2xl text-[10px] font-black text-rose-400 uppercase tracking-[0.3em] border-rose-400/10 hover:bg-rose-500/10 transition-all flex items-center gap-3"
            >
               <LogOut size={18} /> TERMINATE SESSION
            </button>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Core Metadata */}
        <div className="lg:col-span-2 space-y-10">
          <div className="glass-card p-10">
            <h2 className="text-2xl font-display font-black uppercase tracking-tight mb-8">Academic Metadata</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {academicInfo.map((info, i) => (
                <div key={i} className="glass-morphism p-6 rounded-2xl border-white/5 group hover:border-brand-neon/30 transition-all">
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 glass-morphism rounded-xl flex items-center justify-center text-brand-neon border-white/5 transition-transform group-hover:scale-110">
                      <info.icon size={24} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-1">{info.label}</p>
                      <p className="text-lg font-black uppercase tracking-tight">{info.value}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-10">
            <h2 className="text-2xl font-display font-black uppercase tracking-tight mb-8">Contact Nodes</h2>
            <div className="space-y-6">
               <div className="flex items-center gap-6 p-6 glass-morphism rounded-2xl border-white/5 group transition-all hover:bg-white/5">
                  <div className="p-4 glass-morphism rounded-xl text-brand-indigo border-white/5 group-hover:text-brand-neon transition-colors">
                     <Mail size={22} />
                  </div>
                  <div>
                     <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Digital Address</p>
                     <p className="text-lg font-black">{user?.email || 'admin@rit.edu.in'}</p>
                  </div>
               </div>
               <div className="flex items-center gap-6 p-6 glass-morphism rounded-2xl border-white/5 group transition-all hover:bg-white/5">
                  <div className="p-4 glass-morphism rounded-xl text-brand-indigo border-white/5 group-hover:text-brand-neon transition-colors">
                     <Phone size={22} />
                  </div>
                  <div>
                     <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Frequency Line</p>
                     <p className="text-lg font-black">+91 98765 43210</p>
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* Security & System Status */}
        <div className="space-y-10">
           <div className="glass-card p-10 overflow-hidden relative">
              <div className="absolute inset-0 bg-brand-neon/5 pointer-events-none opacity-20" />
              <h2 className="text-2xl font-display font-black uppercase tracking-tight mb-8">Security Nexus</h2>
              <div className="space-y-6 relative z-10">
                 {securityNodes.map((node, i) => (
                   <div key={i} className="flex items-center justify-between p-5 glass-morphism rounded-2xl border-white/5">
                      <div className="flex items-center gap-4">
                         <div className={`p-2 glass-morphism rounded-lg ${node.color} border-white/5`}>
                            <node.icon size={18} />
                         </div>
                         <p className="text-[16px] font-black tracking-tighter mb-1">{node.title}</p>
                      </div>
                      <span className={`text-[10px] font-black uppercase tracking-widest ${node.color === 'text-emerald-400' ? 'text-emerald-400' : 'text-brand-neon'}`}>{node.status}</span>
                   </div>
                 ))}
                 <button className="w-full h-14 mt-4 glass-morphism rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] border-white/5 hover:border-brand-neon/30 transition-all flex items-center justify-center gap-3">
                    <Fingerprint size={18} /> RENEW CREDENTIALS
                 </button>
              </div>
           </div>

           <div className="glass-card p-10 flex flex-col justify-center items-center text-center group">
              <div className="w-24 h-24 glass-morphism rounded-[2rem] flex items-center justify-center text-brand-neon mb-8 border-white/10 group-hover:rotate-180 transition-transform duration-1000 shadow-glow">
                 <Cpu size={48} />
              </div>
              <h3 className="text-xl font-display font-black text-white uppercase tracking-tighter mb-2">Neural Link Active</h3>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] max-w-[200px]">
                 Your profile is synchronized with the institutional core.
              </p>
              <div className="mt-10 flex gap-4">
                 {[Settings, Bell, ShieldCheck].map((Icon, i) => (
                   <button key={i} className="w-12 h-12 glass-morphism rounded-xl border-white/5 flex items-center justify-center text-slate-500 hover:text-brand-neon hover:border-brand-neon/30 transition-all">
                      <Icon size={20} />
                   </button>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

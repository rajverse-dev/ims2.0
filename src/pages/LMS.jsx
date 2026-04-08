import React, { useState, useCallback } from 'react';
import { 
  BookOpen, 
  FileText, 
  Download, 
  Upload, 
  Search, 
  Filter,
  CheckCircle,
  Clock,
  Play,
  FileBox,
  ChevronRight,
  Inbox,
  Sparkles,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDropzone } from 'react-dropzone';
import toast from 'react-hot-toast';

const LMS = () => {
  const [activeTab, setActiveTab] = useState('resources');
  const [uploadedFiles, setUploadedFiles] = useState([]);

  const onDrop = useCallback(acceptedFiles => {
    setUploadedFiles(prev => [...prev, ...acceptedFiles]);
    toast.success(`${acceptedFiles.length} Synchronized. Verification in progress...`);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  const courses = [
    { name: 'DBMS', code: 'MA102', prof: 'Dr. Smith', resources: 12, assignments: 3, progress: 65, icon: <BookOpen className="text-brand-neon" /> },
    { name: 'MLT', code: 'CS304', prof: 'Prof. Miller', resources: 8, assignments: 5, progress: 82, icon: <Inbox className="text-brand-neon" /> },
    { name: 'OS', code: 'CS301', prof: 'Dr. Johnson', resources: 15, assignments: 2, progress: 45, icon: <FileBox className="text-brand-neon" /> },
  ];

  const assignments = [
    { title: 'DBMS Assignment 3', course: 'DBMS', deadline: 'Today, 11:59 PM', status: 'pending', priority: 'high' },
    { title: 'MLT Assignment 2', course: 'MLT', deadline: 'Tomorrow, 02:00 PM', status: 'submitted', priority: 'medium' },
    { title: 'OS Assignment 3', course: 'OS', deadline: 'Apr 10, 05:00 PM', status: 'pending', priority: 'low' },
  ];

  return (
    <div className="space-y-10 pb-20">
      {/* 3.0 Resource Hub Header */}
      <section className="glass-card p-10 flex flex-col md:flex-row justify-between items-center gap-10 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
           <BookOpen size={160} className="text-brand-neon rotate-12" />
        </div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
           <div className="w-16 h-16 glass-morphism rounded-3xl flex items-center justify-center text-brand-neon shadow-glow border-white/10">
              <BookOpen size={32} />
           </div>
           <div>
              <h1 className="text-4xl font-display font-black tracking-tighter uppercase mb-2">Academic Core</h1>
              <div className="flex items-center gap-4">
                 <div className="px-3 py-1 glass-morphism rounded-lg text-[10px] font-black text-brand-neon uppercase tracking-[0.2em] border-brand-neon/20">Institutional Sync</div>
                 <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Global Resource Node: 4.2 TB</span>
              </div>
           </div>
        </div>

        <div className="relative z-10 glass-morphism p-2 rounded-2xl border border-white/5 shadow-inner flex">
           {['resources', 'assignments'].map((tab) => (
             <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-10 h-14 rounded-xl font-display font-black text-[11px] uppercase tracking-[0.3em] transition-all relative overflow-hidden group
                ${activeTab === tab ? 'text-brand-deep' : 'text-slate-500 hover:text-slate-300'}`}
             >
               {activeTab === tab && (
                 <motion.div 
                   layoutId="activeTab" 
                   className="absolute inset-0 bg-brand-neon shadow-glow" 
                   transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                 />
               )}
               <span className="relative z-10">{tab}</span>
             </button>
           ))}
        </div>
      </section>

      <div className="w-full">
        <AnimatePresence mode="wait">
          {activeTab === 'resources' ? (
            <motion.div 
              key="res-grid"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
            >
              {courses.map((course, idx) => (
                <motion.div
                  key={course.code}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="glass-card group relative overflow-hidden"
                >
                  <div className="p-10">
                    <div className="flex justify-between items-start mb-10">
                       <div className="w-16 h-16 glass-morphism rounded-2xl flex items-center justify-center text-brand-neon shadow-glow border-white/10 group-hover:border-brand-neon/30 transition-all">
                        {course.icon}
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest glass-morphism px-3 py-1.5 rounded-lg text-slate-500 border-white/5">{course.code}</span>
                    </div>
                    <h3 className="text-2xl font-display font-black tracking-tight group-hover:text-brand-neon transition-colors uppercase leading-tight mb-2">{course.name}</h3>
                    <p className="text-[11px] font-black text-slate-600 mb-10 uppercase tracking-[0.3em]">{course.prof} • Senior Node</p>
                    
                    <div className="space-y-4 mb-10">
                      <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-500">
                         <span>Course Synchronization</span>
                         <span className="text-brand-neon">{course.progress}%</span>
                      </div>
                      <div className="h-2 w-full glass-morphism rounded-full overflow-hidden border-white/5">
                         <motion.div 
                          className="h-full bg-brand-neon shadow-glow" 
                          initial={{ width: 0 }}
                          animate={{ width: `${course.progress}%` }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                         />
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <button className="flex-1 h-14 btn-premium text-[11px] uppercase tracking-widest flex items-center justify-center gap-3">
                         Access Files <Play size={16} fill="currentColor" />
                      </button>
                      <button className="w-14 h-14 glass-morphism text-slate-500 rounded-2xl hover:text-brand-neon hover:border-brand-neon/30 border-white/5 shadow-premium transition-all flex items-center justify-center">
                        <Download size={22} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              key="ass-view"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10"
            >
              <div className="lg:col-span-8 space-y-8">
                 <div className="flex items-center justify-between px-2">
                    <h2 className="text-2xl font-display font-black text-white tracking-tighter uppercase flex items-center gap-4">
                       Active Directives <Sparkles size={20} className="text-brand-neon animate-pulse" />
                    </h2>
                 </div>
                 {assignments.map((ass, idx) => (
                   <motion.div
                     key={idx}
                     whileHover={{ x: 8 }}
                     className="glass-card p-8 flex flex-col sm:flex-row items-center justify-between gap-8 group transition-all relative overflow-hidden"
                   >
                     <div className="absolute top-0 left-0 h-full w-1 bg-brand-neon/20 group-hover:bg-brand-neon shadow-glow transition-all" />
                     <div className="flex items-center gap-8 w-full sm:w-auto">
                        <div className={`w-16 h-16 rounded-2xl glass-morphism flex items-center justify-center shadow-premium border-white/10
                         ${ass.status === 'submitted' ? 'text-emerald-400' : 'text-rose-400 animate-pulse-glow shadow-glow shadow-rose-400/10'}`}>
                         {ass.status === 'submitted' ? <CheckCircle size={32} /> : <Clock size={32} />}
                       </div>
                       <div className="min-w-0">
                         <h4 className="text-xl font-display font-black tracking-tight group-hover:text-brand-neon transition-colors uppercase leading-none mb-2 truncate">{ass.title}</h4>
                         <p className="text-[11px] font-black text-slate-600 uppercase tracking-widest truncate">{ass.course} • <span className={`${ass.priority === 'high' ? 'text-rose-500 underline decoration-2' : 'text-slate-500'}`}>Node Due: {ass.deadline}</span></p>
                       </div>
                     </div>

                     <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end shrink-0">
                        <div className={`px-5 py-2 rounded-xl text-[9px] font-black uppercase tracking-[0.3em] shadow-inner border
                         ${ass.priority === 'high' ? 'glass-morphism text-rose-500 border-rose-500/20 shadow-glow shadow-rose-500/10' : 
                           ass.priority === 'medium' ? 'glass-morphism text-amber-500 border-amber-500/20' : 
                           'glass-morphism text-emerald-500 border-emerald-500/20'}`}>
                         {ass.priority} Sync Priority
                       </div>
                       <button className="w-12 h-12 glass-morphism text-slate-600 rounded-xl hover:text-white transition-all border-white/5 flex items-center justify-center">
                          <ChevronRight size={24} />
                       </button>
                     </div>
                   </motion.div>
                 ))}
              </div>

              <div className="lg:col-span-4">
                 <div className="glass-card p-3 overflow-hidden h-full">
                    <div 
                     {...getRootProps()} 
                     className={`cursor-pointer w-full h-full min-h-[440px] border-2 border-dashed rounded-[2rem] transition-all flex flex-col items-center justify-center p-10 text-center
                     ${isDragActive ? 'border-brand-neon bg-brand-neon/5 shadow-glow' : 'border-white/5 bg-white/[0.01] hover:bg-white/[0.03] hover:border-brand-neon/30'}`}
                    >
                      <input {...getInputProps()} />
                      <div className="w-20 h-20 glass-morphism rounded-3xl flex items-center justify-center text-brand-neon shadow-glow mb-8 animate-float">
                         <Upload size={36} />
                      </div>
                      <h3 className="text-2xl font-display font-black text-white leading-tight uppercase mb-3">Initialize Upload</h3>
                      <p className="text-[11px] font-black text-slate-600 uppercase tracking-widest leading-loose">
                         PDF, DOCX, ZIP Sync • MAX 50MB <br /> Or click to browse records
                      </p>

                      <AnimatePresence>
                        {uploadedFiles.length > 0 && (
                          <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-10 space-y-3 w-full"
                          >
                            {uploadedFiles.map((f, i) => (
                              <div key={i} className="px-5 py-3 glass-morphism rounded-2xl border-white/5 flex items-center justify-between group/file">
                                 <div className="flex items-center gap-3 min-w-0">
                                    <FileText size={16} className="text-brand-neon" />
                                    <span className="text-[11px] font-black text-slate-400 truncate max-w-[140px] uppercase tracking-tighter">{f.name}</span>
                                 </div>
                                 <CheckCircle size={16} className="text-brand-neon shadow-glow" />
                              </div>
                            ))}
                            <button 
                             onClick={(e) => {
                               e.stopPropagation();
                               toast.loading('Analyzing node integrity...');
                               setTimeout(() => {
                                 toast.dismiss();
                                 toast.success('Sync Finalized!');
                                 setUploadedFiles([]);
                               }, 2000);
                             }}
                             className="w-full mt-6 h-14 btn-premium !text-brand-deep !shadow-glow"
                            >
                               Confirm Synchronization
                            </button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                 </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default LMS;

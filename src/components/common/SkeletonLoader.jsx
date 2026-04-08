import React from 'react';
import { motion } from 'framer-motion';

const Skeleton = ({ className, variant = 'rect' }) => {
  const baseClass = "skeleton bg-slate-100 relative overflow-hidden";
  const variantClasses = {
    circle: 'rounded-full',
    rect: 'rounded-xl',
    text: 'rounded h-4 w-full',
  };

  return (
    <div className={`${baseClass} ${variantClasses[variant] || variantClasses.rect} ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-shimmer" />
    </div>
  );
};

export const DashboardSkeleton = () => (
  <div className="space-y-8 animate-pulse">
    <div className="flex justify-between items-center bg-white p-8 rounded-2xl border border-slate-200">
       <div className="space-y-4">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-48" />
       </div>
       <Skeleton className="h-12 w-40" />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
       {[1,2,3,4].map(i => <Skeleton key={i} className="h-32" />)}
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
       <Skeleton className="lg:col-span-2 h-[400px]" />
       <Skeleton className="h-[400px]" />
    </div>
  </div>
);

export const TableSkeleton = () => (
  <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
     <div className="p-6 border-b border-slate-50 flex justify-between gap-4">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-10 w-32" />
     </div>
     <div className="p-6 space-y-4">
        {[1,2,3,4,5].map(i => (
          <div key={i} className="flex gap-4">
             <Skeleton className="h-12 w-12 circle" />
             <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-3 w-1/4" />
             </div>
             <Skeleton className="h-8 w-24" />
          </div>
        ))}
     </div>
  </div>
);

export default Skeleton;

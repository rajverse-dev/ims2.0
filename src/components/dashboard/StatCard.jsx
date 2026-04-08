import React from 'react';
import { motion } from 'framer-motion';

const StatCard = ({ title, value, icon, trend, color }) => {
  const colorMap = {
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    green: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    amber: 'bg-amber-50 text-amber-600 border-amber-100',
    purple: 'bg-purple-50 text-purple-600 border-purple-100',
    rose: 'bg-rose-50 text-rose-600 border-rose-100',
  };

  const iconColorMap = {
    blue: 'bg-blue-600 text-white',
    green: 'bg-emerald-600 text-white',
    amber: 'bg-amber-600 text-white',
    purple: 'bg-purple-600 text-white',
    rose: 'bg-rose-600 text-white',
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className={`p-6 rounded-2xl border bg-white shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-full`}
    >
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-xl shadow-lg shadow-gray-200/50 ${iconColorMap[color || 'blue']}`}>
          {icon}
        </div>
        {trend && (
          <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[12px] font-bold ${trend > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
            {trend > 0 ? '+' : ''}{trend}%
          </div>
        )}
      </div>
      <div>
        <p className="text-gray-500 text-sm font-bold uppercase tracking-wider mb-1">{title}</p>
        <h3 className="text-3xl font-black text-gray-800 tracking-tight">{value}</h3>
      </div>
    </motion.div>
  );
};

export default StatCard;

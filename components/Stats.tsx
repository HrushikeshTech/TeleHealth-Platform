"use client";
import { motion } from 'framer-motion';
import { Users, Activity, MessageSquare, Clock } from 'lucide-react';

const stats = [
  { value: "10K+", label: "Doctors", icon: <Users size={16} /> },
  { value: "99.9%", label: "Uptime", icon: <Activity size={16} /> },
  { value: "50K+", label: "Cases", icon: <MessageSquare size={16} /> },
  { value: "24/7", label: "Support", icon: <Clock size={16} /> }
];

export default function Stats() {
  return (
    <section className="px-6 py-4 bg-white flex justify-center"> 
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{ backgroundColor: 'oklch(93.8% 0.127 124.321)' }}
        className="w-full max-w-5xl rounded-2xl py-5 px-16 shadow-lg shadow-orange-200/40"
      >
        <div className="flex flex-row justify-between items-center">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="flex items-center gap-4 group cursor-pointer transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex w-9 h-9 bg-white/40 rounded-lg items-center justify-center text-slate-900 backdrop-blur-md 
                              group-hover:bg-white group-hover:scale-110 group-hover:shadow-md transition-all duration-300">
                {stat.icon}
              </div>
              
              <div className="flex flex-col items-start">
                <div className="text-xl md:text-2xl font-black text-slate-900 leading-none group-hover:text-black transition-colors">
                  {stat.value}
                </div>
                <div className="text-slate-800/70 text-[10px] uppercase tracking-wider font-bold mt-1 group-hover:text-slate-900 transition-colors">
                  {stat.label}
                </div>
              </div>

              {index !== stats.length - 1 && (
                <div className="h-6 w-[1.5px] bg-slate-900/10 ml-10 hidden lg:block" />
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
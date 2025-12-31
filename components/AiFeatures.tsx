"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Bot, BellRing, Sparkles, Zap } from 'lucide-react';

const features = [
  {
    icon: BrainCircuit,
    title: "Symptom Analysis",
    desc: "Our neural network processes your symptoms to provide instant triage guidance.",
    label: "98% Accuracy"
  },
  {
    icon: Bot,
    title: "AI Medical Scribe",
    desc: "Automatically generates case summaries for doctors to speed up consultations.",
    label: "Time Saver"
  },
  {
    icon: BellRing,
    title: "Smart Interaction Alerts",
    desc: "Real-time scanning of your history to prevent dangerous drug-to-drug interactions.",
    label: "Safety First"
  }
];

export default function AiFeatures() {
  return (
    <section className="px-6 pb-20 bg-white flex justify-center">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-7xl bg-slate-50 border border-slate-200 rounded-[3rem] p-10 md:p-20 shadow-sm relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-200/40 blur-[120px] rounded-full -z-10" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-100/50 blur-[100px] rounded-full -z-10" />

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <div className="flex items-center gap-2 mb-6 text-purple-600 font-bold uppercase tracking-widest text-sm">
              <Sparkles size={18} fill="currentColor" />
              <span>Next-Gen Intelligence</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 leading-tight">
              Advanced AI That <br />
              <span className="text-purple-600">Thinks With You.</span>
            </h2>

            <div className="space-y-8">
              {features.map((f, i) => {
                const Icon = f.icon;
                return (
                  <motion.div 
                    key={i}
                    whileHover={{ x: 10 }}
                    className="flex gap-6 group cursor-pointer"
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-all duration-300">
                      <Icon size={24} />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h4 className="font-bold text-slate-900 text-lg">{f.title}</h4>
                        <span className="text-[10px] font-bold bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full uppercase">
                          {f.label}
                        </span>
                      </div>
                      <p className="text-slate-500 text-sm leading-relaxed max-w-sm">
                        {f.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="relative">
            <motion.div 
              whileHover={{ rotateY: -5, rotateX: 5 }}
              className="relative z-10 bg-white border border-slate-200 rounded-[2.5rem] p-8 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-8">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Live Diagnostics</div>
              </div>

              <div className="space-y-6">
                <div className="h-4 bg-slate-100 rounded-full w-3/4 animate-pulse" />
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-24 bg-purple-50 rounded-2xl border border-purple-100 flex flex-col items-center justify-center gap-2">
                     <Zap className="text-purple-600" size={20} />
                     <span className="text-[10px] font-bold text-purple-700">Analyzing...</span>
                  </div>
                  <div className="h-24 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col items-center justify-center gap-2">
                     <div className="text-xl font-bold text-slate-800">98.2%</div>
                     <span className="text-[10px] font-bold text-slate-400">Match Rate</span>
                  </div>
                </div>
                <div className="h-32 bg-slate-900 rounded-2xl p-4 flex items-end">
                   <div className="w-full flex justify-between gap-1 items-end">
                      {[40, 70, 45, 90, 65, 80, 50].map((h, i) => (
                        <motion.div 
                          key={i}
                          animate={{ height: [`${h}%`, `${h+10}%`, `${h}%`] }}
                          transition={{ repeat: Infinity, duration: 2, delay: i * 0.2 }}
                          className="w-full bg-purple-500 rounded-t-sm"
                        />
                      ))}
                   </div>
                </div>
              </div>
            </motion.div>
            <div className="absolute -bottom-6 -right-6 w-full h-full border border-purple-200 rounded-[2.5rem] -z-10" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
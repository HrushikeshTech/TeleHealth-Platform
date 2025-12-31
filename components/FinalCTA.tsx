"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section className="py-32 px-6 relative overflow-hidden bg-white">
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-50/50 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-50/30 blur-[120px] rounded-full -z-10" />

      <div className="max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-white border border-purple-100 rounded-[3.5rem] p-12 md:p-20 shadow-[0_32px_64px_-16px_rgba(147,51,234,0.08)] text-center overflow-hidden"
        >
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#9333ea_1.5px,transparent_1.5px)] [background-size:30px_30px]" />

          <div className="relative z-10">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 bg-purple-50 px-4 py-2 rounded-full text-purple-600 text-[11px] font-black uppercase tracking-[0.15em] mb-8"
            >
              <Sparkles size={14} />
              <span>Future of Healthcare</span>
            </motion.div>

            {/* Heading */}
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 leading-tight tracking-tight">
              Start your <span className="text-purple-600">AI-Powered</span> <br />
              health journey today.
            </h2>

            {/* Subtext */}
            <p className="text-slate-500 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-medium leading-relaxed">
              Experience the ease of 24/7 medical consultations. No waiting rooms, 
              no travel time—just world-class care at your fingertips.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <motion.button 
                whileHover={{ scale: 1.05, boxShadow: "0 20px 30px rgba(147, 51, 234, 0.15)" }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto bg-purple-600 text-white px-10 py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all"
              >
                Try for Free <ArrowRight size={20} />
              </motion.button>

              <button className="w-full sm:w-auto px-10 py-5 rounded-2xl font-bold text-slate-600 border-2 border-slate-100 hover:bg-slate-50 hover:border-slate-200 transition-all">
                View Pricing
              </button>
            </div>

            {/* Trust Markers */}
            <div className="mt-16 flex flex-wrap justify-center gap-x-10 gap-y-4">
              <div className="flex items-center gap-2 text-slate-400">
                <ShieldCheck className="text-purple-400" size={18} />
                <span className="text-xs font-bold uppercase tracking-widest">ISO Certified</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <CheckCircle2 className="text-purple-400" size={18} />
                <span className="text-xs font-bold uppercase tracking-widest">No Credit Card Required</span>
              </div>
            </div>
          </div>

          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-100/40 blur-[40px] rounded-full translate-x-16 -translate-y-16" />
        </motion.div>
      </div>
    </section>
  );
}
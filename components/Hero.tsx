"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle, Star, ShieldCheck, Activity, Heart, Play } from 'lucide-react';

export default function Hero() {
  const [currentImage, setCurrentImage] = useState(0);

  const heroImages = [
    "doctor.png",
    "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1000",  
    "image2.jpg",
  ];

  
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 3000); 
    return () => clearInterval(timer);
  }, [heroImages.length]);

  return (
    <section className="relative w-full bg-white pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-50/70 blur-[130px] rounded-full -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        
        
        <div className="relative z-10 text-center lg:text-left">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-purple-50 border border-purple-100 px-4 py-2 rounded-full text-purple-700 text-[10px] font-black uppercase tracking-widest mb-8"
          >
            <Star size={12} fill="currentColor" />
            <span>Top-Rated Telehealth 2025</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl xl:text-7xl font-black leading-[1.1] text-slate-900 mb-6"
          >
            Your Health, <br />
            <span className="text-purple-600">Reimagined with AI.</span>
          </motion.h1>

          <p className="text-lg text-slate-500 mb-10 max-w-xl lg:max-w-md mx-auto lg:ml-0 leading-relaxed font-medium">
            Skip the waiting room. Connect with world-class doctors in minutes 
            through our secure, AI-powered platform.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-purple-500 text-white px-8 py-4 rounded-2xl font-bold text-base shadow-xl shadow-purple-200 flex items-center justify-center gap-2"
            >
              Try for Free <ArrowRight size={18} />
            </motion.button>
            
            <button className="group bg-white border-2 border-slate-100 text-slate-700 px-8 py-4 rounded-2xl font-bold text-base hover:bg-slate-50 hover:border-slate-200 transition-all flex items-center justify-center gap-2">
              <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-all">
                <Play size={14} fill="currentColor" />
              </div>
              Watch Demo
            </button>
          </div>

          <div className="flex flex-wrap gap-6 justify-center lg:justify-start items-center">
            <div className="flex items-center gap-2 text-slate-400 font-bold text-xs uppercase tracking-wider">
              <ShieldCheck className="text-emerald-500" size={18} /> HIPAA Compliant
            </div>
            <div className="flex items-center gap-2 text-slate-400 font-bold text-xs uppercase tracking-wider">
              <CheckCircle className="text-emerald-500" size={18} /> 24/7 Available
            </div>
          </div>
        </div>

        
        <div className="relative flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[520px] aspect-[4/4.5] rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-white z-10 bg-slate-50">
            
            <AnimatePresence mode="wait">
              <motion.img
                key={currentImage}
                src={heroImages[currentImage]}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className="absolute inset-0 w-full h-full object-cover"
                alt="Healthcare Professional"
              />
            </AnimatePresence>

            {/* Floating Live Vitals */}
            <motion.div 
               animate={{ y: [0, -10, 0] }}
               transition={{ duration: 3, repeat: Infinity }}
               className="absolute top-8 right-8 bg-white/95 backdrop-blur-md px-5 py-4 rounded-2xl shadow-xl z-20 border border-white/50"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center">
                   <Heart size={20} className="text-red-500 animate-pulse" fill="currentColor" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-black uppercase leading-none mb-1 text-left">Live Vitals</p>
                  <p className="text-base font-black text-slate-900 leading-none">72 BPM</p>
                </div>
              </div>
            </motion.div>

           
            <motion.div 
               animate={{ x: [0, 10, 0] }}
               transition={{ duration: 4, repeat: Infinity }}
               className="absolute bottom-10 -left-6 bg-white px-5 py-4 rounded-2xl shadow-xl z-20 border border-slate-100 flex items-center gap-4"
            >
              <div className="w-12 h-12 bg-purple-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-purple-200">
                <Activity size={24} />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-black uppercase leading-none mb-1 text-left">AI Diagnosis</p>
                <p className="text-base font-black text-slate-900 leading-none">Scanning...</p>
              </div>
            </motion.div>
          </div>

          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[108%] h-[108%] border-2 border-purple-100 rounded-[4rem] -z-10 rotate-6 hidden lg:block" />
        </div>

      </div>
    </section>
  );
}
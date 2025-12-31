"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Menu, X, ChevronDown, Search } from 'lucide-react';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "About", href: "#" },
    { name: "Services", href: "#", hasDropdown: true }, // Added Dropdown hint
    { name: "Contact Us", href: "#" },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 
      ${scrolled ? 'py-4 bg-white/80 backdrop-blur-md shadow-sm border-b border-slate-100' : 'py-8 bg-transparent'}`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        <div className="flex items-center gap-3 flex-shrink-0">
          <div className="bg-purple-600 p-2 rounded-xl shadow-lg shadow-purple-200">
            <Activity className="text-white" size={24} />
          </div>
          <span className="text-xl font-black tracking-tight text-slate-900">
            Telehealth <span className="text-purple-600">Platform</span>
          </span>
        </div>

        <div className="hidden lg:flex items-center gap-12">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="flex items-center gap-1 text-[15px] font-bold text-slate-600 hover:text-purple-600 transition-all relative group"
            >
              {link.name}
              {link.hasDropdown && <ChevronDown size={14} className="mt-0.5 group-hover:rotate-180 transition-transform" />}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-purple-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4 lg:gap-8">
          
          <button className="hidden xl:flex text-slate-400 hover:text-purple-600 transition-colors">
            <Search size={20} />
          </button>

          <div className="hidden xl:flex items-center gap-2.5 px-4 py-2 bg-emerald-50 rounded-full border border-emerald-100">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[11px] font-black text-emerald-700 uppercase tracking-widest">
              12 Online
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden sm:block text-slate-900 px-2 font-bold text-[15px] hover:text-purple-600 transition-colors">
              Login
            </button>
            
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-purple-600 text-white px-7 py-3 rounded-2xl font-bold text-[15px] shadow-lg shadow-purple-200 hover:bg-purple-700 transition-all"
            >
              Try for Free
            </motion.button>
          </div>
          
          <button 
            className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="lg:hidden absolute top-24 left-6 right-6 bg-white rounded-[2.5rem] p-10 shadow-2xl border border-slate-100 flex flex-col gap-8 z-[60]"
          >
            <div className="flex flex-col gap-6 text-center">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-2xl font-black text-slate-900 hover:text-purple-600 transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="h-[1px] bg-slate-100 w-full" />

            <div className="flex flex-col gap-4">
               <button className="w-full text-slate-900 py-4 font-bold text-lg rounded-2xl border-2 border-slate-100 hover:bg-slate-50">
                 Login
               </button>
               <button className="w-full bg-purple-600 text-white py-5 rounded-2xl font-black text-xl shadow-xl shadow-purple-200">
                 Try for Free
               </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
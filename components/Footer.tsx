"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowUpRight,
  Activity
} from 'lucide-react';

export default function Footer() {
  const footerLinks = [
    {
      title: "Platform",
      links: ["Symptom Checker", "Video Consult", "Lab Tests", "AI Insights"]
    },
    {
      title: "Company",
      links: ["About Us", "Our Doctors", "Careers", "Contact"]
    },
    {
      title: "Legal",
      links: ["Privacy Policy", "Terms of Service", "Cookie Policy", "HIPAA"]
    }
  ];

  return (
    <footer className="bg-gradient-to-b from-white to-purple-50/50 pt-24 pb-12 px-6 border-t border-slate-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-20">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-3 text-slate-900 mb-8">
              <div className="bg-purple-600 p-2 rounded-xl shadow-lg shadow-purple-200">
                <Activity className="text-white" size={20} />
              </div>
              <span className="text-2xl font-black tracking-tight">
                Telehealth <span className="text-purple-600">Platform</span>
              </span>
            </div>
            <p className="mb-8 max-w-sm leading-relaxed text-slate-500 font-medium mx-auto lg:ml-0">
              Revolutionizing healthcare accessibility through advanced AI integration. 
              Connecting you with certified medical experts 24/7.
            </p>
            <div className="flex justify-center lg:justify-start gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <motion.a 
                  key={i}
                  whileHover={{ y: -5, backgroundColor: '#9333ea', color: '#ffffff' }}
                  href="#"
                  className="w-11 h-11 rounded-2xl bg-white flex items-center justify-center text-slate-400 border border-slate-100 shadow-sm transition-all"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {footerLinks.map((group, i) => (
            <div key={i} className="text-center lg:text-left">
              <h4 className="font-bold text-slate-900 mb-8 text-xs uppercase tracking-[0.2em]">
                {group.title}
              </h4>
              <ul className="space-y-4">
                {group.links.map((link, j) => (
                  <li key={j}>
                    <a href="#" className="group flex items-center justify-center lg:justify-start gap-1 text-slate-500 hover:text-purple-600 font-semibold text-sm transition-colors">
                      {link}
                      <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-all -translate-y-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-10 border-y border-purple-100/50 mb-12">
          <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
            <div className="w-12 h-12 rounded-2xl bg-purple-600 flex items-center justify-center text-white shadow-lg shadow-purple-200">
              <Mail size={20} />
            </div>
            <div>
              <p className="text-[10px] text-purple-600 uppercase font-black tracking-widest">Email Us</p>
              <p className="text-slate-900 font-bold">support@telehealth.ai</p>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
            <div className="w-12 h-12 rounded-2xl bg-purple-600 flex items-center justify-center text-white shadow-lg shadow-purple-200">
              <Phone size={20} />
            </div>
            <div>
              <p className="text-[10px] text-purple-600 uppercase font-black tracking-widest">Call Anytime</p>
              <p className="text-slate-900 font-bold">+1 (800) 123-4567</p>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
            <div className="w-12 h-12 rounded-2xl bg-purple-600 flex items-center justify-center text-white shadow-lg shadow-purple-200">
              <MapPin size={20} />
            </div>
            <div>
              <p className="text-[10px] text-purple-600 uppercase font-black tracking-widest">Headquarters</p>
              <p className="text-slate-900 font-bold">Silicon Valley, CA</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-6 mt-8">
          
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm font-bold text-black">
            <p className="cursor-default">
              © 2025 Telehealth AI Platform.
            </p>

            <a 
              href="#" 
              className="transition-all duration-300 hover:text-purple-600 hover:translate-y-[-1px]"
            >
              Security
            </a>

            <a 
              href="#" 
              className="transition-all duration-300 hover:text-purple-600 hover:translate-y-[-1px]"
            >
              Status
            </a>
          </div>
          
          <div className="flex items-center gap-2 px-4 py-1.5 bg-emerald-50 rounded-full border border-emerald-100">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
            <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">
              System Active
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
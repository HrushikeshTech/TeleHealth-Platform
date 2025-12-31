"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Video, 
  ClipboardList, 
  Database, 
  Calendar, 
  Pill, 
  ShieldCheck,
  LucideIcon 
} from 'lucide-react';

interface Service {
  icon: LucideIcon; // This expects the Component itself
  title: string;
  desc: string;
}

const services: Service[] = [
  { 
    icon: Video, 
    title: "Video Consultations", 
    desc: "Secure HD face-to-face meetings with specialized doctors." 
  },
  { 
    icon: ClipboardList, 
    title: "Digital Prescriptions", 
    desc: "Instant e-signed medical documents sent to your pharmacy." 
  },
  { 
    icon: Database, 
    title: "Medical Records", 
    desc: "Encrypted history accessible anywhere, anytime securely." 
  },
  { 
    icon: Calendar, 
    title: "Easy Booking", 
    desc: "Schedule appointments with experts in just a few clicks." 
  },
  { 
    icon: Pill, 
    title: "Drug Interaction", 
    desc: "AI safety alerts to prevent potential medication conflicts." 
  },
  { 
    icon: ShieldCheck, 
    title: "Privacy First", 
    desc: "HIPAA-compliant, military-grade data encryption." 
  },
];

export default function Services() {
  return (
    <section className="px-6 py-20 bg-white flex justify-center">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-7xl bg-[#f3f4f6] border border-slate-300 rounded-[3rem] p-10 md:p-20 shadow-sm"
      >
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
            Our Core Services
          </h2>
          <div className="w-16 h-1.5 bg-purple-600 mx-auto rounded-full mb-6"></div>
          <p className="text-slate-600 max-w-xl mx-auto text-lg">
            We combine human expertise with AI precision to provide the best digital care.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => {
            const Icon = service.icon; 
            
            return (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="p-8 rounded-[2rem] bg-white border border-slate-200 shadow-sm transition-all duration-300 
                           hover:shadow-2xl hover:shadow-purple-200/50 hover:border-purple-400 group cursor-pointer"
              >
                <div className="w-14 h-14 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center mb-6 
                                group-hover:bg-purple-600 group-hover:text-white transition-all duration-500">
                  <Icon size={26} /> 
                </div>
                
                <h3 className="text-xl font-bold mb-3 text-slate-900 group-hover:text-purple-600 transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-slate-500 text-sm leading-relaxed mb-6">
                  {service.desc}
                </p>

                <div className="flex items-center gap-2 text-purple-600 font-bold text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-300">
                  Explore Feature <span>→</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
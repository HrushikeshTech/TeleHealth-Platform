"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, Search, CreditCard, Activity } from 'lucide-react';

const steps = [
  {
    icon: UserPlus,
    title: "Register",
    desc: "Quick sign-up with phone verification in under 2 minutes.",
    color: "bg-blue-50 text-blue-600"
  },
  {
    icon: Search,
    title: "Find a Doctor",
    desc: "Browse by specialty, location, language, and ratings.",
    color: "bg-purple-50 text-purple-600"
  },
  {
    icon: CreditCard,
    title: "Book & Pay",
    desc: "Select a time slot and complete secure payment.",
    color: "bg-indigo-50 text-indigo-600"
  },
  {
    icon: Activity,
    title: "Consult",
    desc: "Join video call and receive your digital prescription.",
    color: "bg-emerald-50 text-emerald-600"
  }
];

export default function HowItWorks() {
  return (
    <section className="px-6 py-20 bg-white flex justify-center">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-7xl bg-slate-50 border border-slate-200 rounded-[3rem] p-10 md:p-20 shadow-sm overflow-hidden relative"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-100/50 blur-[100px] rounded-full -z-10" />

        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
            How It Works
          </h2>
          <p className="text-slate-600 max-w-xl mx-auto text-lg leading-relaxed">
            Your journey to better health in four simple steps.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 relative">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={i} className="relative group text-center flex flex-col items-center">
                <div className="absolute -top-6 text-8xl font-black text-slate-200/40 select-none group-hover:text-purple-200/50 transition-colors">
                  0{i + 1}
                </div>

                <div className={`w-20 h-20 rounded-3xl ${step.color} flex items-center justify-center mb-8 relative z-10 
                                shadow-sm group-hover:shadow-xl group-hover:-translate-y-2 transition-all duration-300`}>
                  <Icon size={32} />
                </div>

                <h3 className="text-xl font-bold mb-3 text-slate-900 relative z-10">
                  {step.title}
                </h3>
                
                <p className="text-slate-500 text-sm leading-relaxed px-4 relative z-10">
                  {step.desc}
                </p>

                {i !== steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 -right-6 w-12 border-t-2 border-dashed border-slate-300 z-0" />
                )}
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
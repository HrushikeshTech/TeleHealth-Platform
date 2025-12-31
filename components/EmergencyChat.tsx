"use client";
import React, { useState } from 'react';
import { Bot, X, Send, AlertTriangle } from 'lucide-react';

export default function EmergencyChat() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {!isOpen ? (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-purple-600 hover:bg-purple-700 text-white p-4 rounded-full shadow-xl transition-all flex items-center gap-2 group"
        >
          <Bot className="group-hover:rotate-12 transition-transform" />
          <span className="font-bold pr-2">Emergency Help?</span>
        </button>
      ) : (
        <div className="bg-white w-80 md:w-96 rounded-2xl border border-purple-100 shadow-2xl flex flex-col h-[500px]">
          {/* Header */}
          <div className="p-4 bg-purple-600 text-white flex justify-between items-center rounded-t-2xl">
            <div className="flex items-center gap-2">
              <AlertTriangle size={18} />
              <span className="font-bold">AI Emergency Guide</span>
            </div>
            <X 
              className="cursor-pointer hover:bg-white/20 rounded-md transition-colors" 
              onClick={() => setIsOpen(false)} 
            />
          </div>

          {/* Chat Body */}
          <div className="flex-1 p-4 overflow-y-auto bg-slate-50 space-y-4">
            <div className="bg-red-50 border border-red-100 p-3 rounded-lg text-red-700 text-xs">
              <strong>Disclaimer:</strong> If this is a life-threatening emergency, please call local emergency services immediately.
            </div>
            <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-tl-none shadow-sm text-slate-700 text-sm">
              Hello. Describe your symptoms and I will provide immediate first-aid guidance.
            </div>
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-slate-100 flex gap-2">
            <input 
              className="flex-1 bg-slate-100 border-none rounded-full px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-purple-500 text-slate-900"
              placeholder="Type symptoms here..."
            />
            <button className="bg-purple-600 text-white p-2 rounded-full hover:bg-purple-700 transition-colors">
              <Send size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
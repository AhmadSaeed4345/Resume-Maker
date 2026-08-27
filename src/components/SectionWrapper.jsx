import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function SectionWrapper({ title, icon: Icon, children, defaultOpen = false }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-xl overflow-hidden transition-all duration-300 hover:border-purple-500/30 hover:shadow-[0_0_20px_rgba(168,85,247,0.05)] mb-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-5 py-4 flex items-center justify-between text-left focus:outline-none focus:ring-1 focus:ring-purple-500/50"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400">
            <Icon size={18} />
          </div>
          <span className="font-semibold text-slate-200 tracking-wide">{title}</span>
        </div>
        <div className="text-slate-400 hover:text-slate-200 transition-colors">
          {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </div>
      </button>

      {isOpen && (
        <div className="px-5 pb-5 border-t border-slate-800/60 pt-4 bg-slate-900/20">
          {children}
        </div>
      )}
    </div>
  );
}

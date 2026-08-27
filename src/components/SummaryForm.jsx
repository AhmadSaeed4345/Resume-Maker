import React from 'react';

export default function SummaryForm({ summary, onChange }) {
  return (
    <div className="flex flex-col">
      <div className="flex justify-between items-center mb-1">
        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
          Professional Summary
        </label>
        <span className="text-[10px] text-slate-500 font-mono">
          {summary?.length || 0} characters
        </span>
      </div>
      <textarea
        value={summary || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Briefly describe your career background, key achievements, and professional interests..."
        rows={4}
        className="w-full bg-slate-950/60 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all text-sm resize-y min-h-[100px]"
      />
    </div>
  );
}

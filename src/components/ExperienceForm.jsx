import React from 'react';
import { Plus, Trash2, Calendar, Briefcase, MapPin } from 'lucide-react';

export default function ExperienceForm({ experiences, onAdd, onUpdate, onDelete }) {
  return (
    <div className="space-y-4">
      {experiences.map((exp, index) => (
        <div 
          key={exp.id} 
          className="p-4 bg-slate-950/40 border border-slate-800/80 rounded-xl relative group hover:border-purple-500/20 transition-all duration-200"
        >
          <div className="absolute top-4 right-4 opacity-40 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => onDelete(exp.id)}
              className="p-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 rounded-lg transition-colors"
              title="Delete Experience"
            >
              <Trash2 size={15} />
            </button>
          </div>

          <div className="text-xs font-mono text-purple-400/80 mb-3">
            Entry #{index + 1}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label className="text-[10px] font-semibold text-slate-400 mb-1 uppercase tracking-wider">
                Job Title / Role
              </label>
              <input
                type="text"
                value={exp.role || ''}
                onChange={(e) => onUpdate(exp.id, 'role', e.target.value)}
                placeholder="Lead Software Engineer"
                className="bg-slate-950/60 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 text-sm transition-all"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-[10px] font-semibold text-slate-400 mb-1 uppercase tracking-wider">
                Company Name
              </label>
              <input
                type="text"
                value={exp.company || ''}
                onChange={(e) => onUpdate(exp.id, 'company', e.target.value)}
                placeholder="TechVanguard Solutions"
                className="bg-slate-950/60 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 text-sm transition-all"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-[10px] font-semibold text-slate-400 mb-1 uppercase tracking-wider">
                Location
              </label>
              <input
                type="text"
                value={exp.location || ''}
                onChange={(e) => onUpdate(exp.id, 'location', e.target.value)}
                placeholder="San Francisco, CA"
                className="bg-slate-950/60 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 text-sm transition-all"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="flex flex-col">
                <label className="text-[10px] font-semibold text-slate-400 mb-1 uppercase tracking-wider">
                  Start Date
                </label>
                <input
                  type="text"
                  value={exp.startDate || ''}
                  onChange={(e) => onUpdate(exp.id, 'startDate', e.target.value)}
                  placeholder="2023-03 or Mar 2023"
                  className="bg-slate-950/60 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 text-sm transition-all"
                />
              </div>
              <div className="flex flex-col">
                <label className="text-[10px] font-semibold text-slate-400 mb-1 uppercase tracking-wider">
                  End Date
                </label>
                <input
                  type="text"
                  value={exp.endDate || ''}
                  onChange={(e) => onUpdate(exp.id, 'endDate', e.target.value)}
                  placeholder="Present or Feb 2024"
                  className="bg-slate-950/60 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 text-sm transition-all"
                />
              </div>
            </div>

            <div className="flex flex-col md:col-span-2">
              <label className="text-[10px] font-semibold text-slate-400 mb-1 uppercase tracking-wider">
                Description / Key Responsibilities
              </label>
              <textarea
                value={exp.description || ''}
                onChange={(e) => onUpdate(exp.id, 'description', e.target.value)}
                placeholder="• Led a team of 6 engineers to re-architect a legacy enterprise platform...&#10;• Implemented CI/CD pipelines reducing deployment times..."
                rows={3}
                className="bg-slate-950/60 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 text-sm transition-all resize-y min-h-[80px]"
              />
            </div>
          </div>
        </div>
      ))}

      {experiences.length === 0 && (
        <div className="text-center py-6 border border-dashed border-slate-800 rounded-xl bg-slate-950/10">
          <p className="text-xs text-slate-500">No work experiences added yet.</p>
        </div>
      )}

      <button
        onClick={onAdd}
        className="w-full py-2.5 bg-slate-900 border border-slate-800 hover:border-purple-500/30 hover:bg-purple-500/5 text-purple-400 rounded-xl flex items-center justify-center gap-2 text-xs font-semibold tracking-wider uppercase transition-all duration-200"
      >
        <Plus size={14} />
        Add Experience
      </button>
    </div>
  );
}

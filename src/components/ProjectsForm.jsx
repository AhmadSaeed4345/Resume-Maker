import React from 'react';
import { Plus, Trash2 } from 'lucide-react';

export default function ProjectsForm({ projects, onAdd, onUpdate, onDelete }) {
  return (
    <div className="space-y-4">
      {projects.map((proj, index) => (
        <div 
          key={proj.id} 
          className="p-4 bg-slate-950/40 border border-slate-800/80 rounded-xl relative group hover:border-purple-500/20 transition-all duration-200"
        >
          <div className="absolute top-4 right-4 opacity-40 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => onDelete(proj.id)}
              className="p-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 rounded-lg transition-colors"
              title="Delete Project"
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
                Project Title
              </label>
              <input
                type="text"
                value={proj.title || ''}
                onChange={(e) => onUpdate(proj.id, 'title', e.target.value)}
                placeholder="DevForge Cloud IDE"
                className="bg-slate-950/60 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 text-sm transition-all"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-[10px] font-semibold text-slate-400 mb-1 uppercase tracking-wider">
                Technologies Used
              </label>
              <input
                type="text"
                value={proj.technologies || ''}
                onChange={(e) => onUpdate(proj.id, 'technologies', e.target.value)}
                placeholder="React, TypeScript, WebAssembly, Tailwind"
                className="bg-slate-950/60 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 text-sm transition-all"
              />
            </div>

            <div className="flex flex-col md:col-span-2">
              <label className="text-[10px] font-semibold text-slate-400 mb-1 uppercase tracking-wider">
                Project Link / URL
              </label>
              <input
                type="text"
                value={proj.link || ''}
                onChange={(e) => onUpdate(proj.id, 'link', e.target.value)}
                placeholder="https://github.com/alexrivera/devforge"
                className="bg-slate-950/60 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 text-sm transition-all"
              />
            </div>

            <div className="flex flex-col md:col-span-2">
              <label className="text-[10px] font-semibold text-slate-400 mb-1 uppercase tracking-wider">
                Description / Key Achievements
              </label>
              <textarea
                value={proj.description || ''}
                onChange={(e) => onUpdate(proj.id, 'description', e.target.value)}
                placeholder="• A collaborative in-browser code editor supporting real-time syntax checking...&#10;• Sandbox execution and full Git integrations."
                rows={2.5}
                className="bg-slate-950/60 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 text-sm transition-all resize-y min-h-[60px]"
              />
            </div>
          </div>
        </div>
      ))}

      {projects.length === 0 && (
        <div className="text-center py-6 border border-dashed border-slate-800 rounded-xl bg-slate-950/10">
          <p className="text-xs text-slate-500">No projects added yet.</p>
        </div>
      )}

      <button
        onClick={onAdd}
        className="w-full py-2.5 bg-slate-900 border border-slate-800 hover:border-purple-500/30 hover:bg-purple-500/5 text-purple-400 rounded-xl flex items-center justify-center gap-2 text-xs font-semibold tracking-wider uppercase transition-all duration-200"
      >
        <Plus size={14} />
        Add Project
      </button>
    </div>
  );
}

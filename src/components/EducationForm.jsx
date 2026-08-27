import React from 'react';
import { Plus, Trash2 } from 'lucide-react';

export default function EducationForm({ education, onAdd, onUpdate, onDelete }) {
  return (
    <div className="space-y-4">
      {education.map((edu, index) => (
        <div 
          key={edu.id} 
          className="p-4 bg-slate-950/40 border border-slate-800/80 rounded-xl relative group hover:border-purple-500/20 transition-all duration-200"
        >
          <div className="absolute top-4 right-4 opacity-40 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => onDelete(edu.id)}
              className="p-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 rounded-lg transition-colors"
              title="Delete Education"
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
                Degree / Certification
              </label>
              <input
                type="text"
                value={edu.degree || ''}
                onChange={(e) => onUpdate(edu.id, 'degree', e.target.value)}
                placeholder="B.S. in Computer Science"
                className="bg-slate-950/60 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 text-sm transition-all"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-[10px] font-semibold text-slate-400 mb-1 uppercase tracking-wider">
                School / University
              </label>
              <input
                type="text"
                value={edu.school || ''}
                onChange={(e) => onUpdate(edu.id, 'school', e.target.value)}
                placeholder="Stanford University"
                className="bg-slate-950/60 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 text-sm transition-all"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-[10px] font-semibold text-slate-400 mb-1 uppercase tracking-wider">
                Location
              </label>
              <input
                type="text"
                value={edu.location || ''}
                onChange={(e) => onUpdate(edu.id, 'location', e.target.value)}
                placeholder="Stanford, CA"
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
                  value={edu.startDate || ''}
                  onChange={(e) => onUpdate(edu.id, 'startDate', e.target.value)}
                  placeholder="2016-09"
                  className="bg-slate-950/60 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 text-sm transition-all"
                />
              </div>
              <div className="flex flex-col">
                <label className="text-[10px] font-semibold text-slate-400 mb-1 uppercase tracking-wider">
                  End Date / Expected
                </label>
                <input
                  type="text"
                  value={edu.endDate || ''}
                  onChange={(e) => onUpdate(edu.id, 'endDate', e.target.value)}
                  placeholder="2020-06"
                  className="bg-slate-950/60 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 text-sm transition-all"
                />
              </div>
            </div>

            <div className="flex flex-col md:col-span-2">
              <label className="text-[10px] font-semibold text-slate-400 mb-1 uppercase tracking-wider">
                Details / GPA / Accomplishments
              </label>
              <textarea
                value={edu.description || ''}
                onChange={(e) => onUpdate(edu.id, 'description', e.target.value)}
                placeholder="• Graduated with Honors (GPA: 3.8/4.0)&#10;• Specialization in Software Engineering and Human-Computer Interaction"
                rows={2}
                className="bg-slate-950/60 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 text-sm transition-all resize-y min-h-[60px]"
              />
            </div>
          </div>
        </div>
      ))}

      {education.length === 0 && (
        <div className="text-center py-6 border border-dashed border-slate-800 rounded-xl bg-slate-950/10">
          <p className="text-xs text-slate-500">No education entries added yet.</p>
        </div>
      )}

      <button
        onClick={onAdd}
        className="w-full py-2.5 bg-slate-900 border border-slate-800 hover:border-purple-500/30 hover:bg-purple-500/5 text-purple-400 rounded-xl flex items-center justify-center gap-2 text-xs font-semibold tracking-wider uppercase transition-all duration-200"
      >
        <Plus size={14} />
        Add Education
      </button>
    </div>
  );
}

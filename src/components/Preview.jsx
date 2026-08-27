import React from 'react';
import { Mail, Phone, Globe, MapPin } from 'lucide-react';

const GithubIcon = ({ size = 11, className = '' }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 11, className = '' }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Preview({ state, template, setTemplate, accentColor, setAccentColor }) {
  const { personalInfo, summary, experiences, education, projects, skills } = state;

  const templates = [
    { id: 'modern', name: 'Modern' },
    { id: 'classic', name: 'Classic' },
    { id: 'minimalist', name: 'Minimalist' }
  ];

  const colors = [
    { id: 'purple', class: 'bg-purple-600', hex: '#9333ea', text: 'text-purple-600', border: 'border-purple-600' },
    { id: 'blue', class: 'bg-blue-600', hex: '#2563eb', text: 'text-blue-600', border: 'border-blue-600' },
    { id: 'emerald', class: 'bg-emerald-600', hex: '#059669', text: 'text-emerald-600', border: 'border-emerald-600' },
    { id: 'slate', class: 'bg-slate-800', hex: '#1e293b', text: 'text-slate-800', border: 'border-slate-800' }
  ];

  const currentColor = colors.find(c => c.id === accentColor) || colors[0];

  // Helper to parse skill strings into tags
  const renderSkillTags = (itemsString) => {
    if (!itemsString) return null;
    return itemsString.split(',').map((item, idx) => (
      <span 
        key={idx} 
        className="px-2.5 py-0.5 bg-slate-100 text-slate-700 text-[10px] font-medium rounded-full border border-slate-200/60"
      >
        {item.trim()}
      </span>
    ));
  };

  // Helper to handle multiline description strings
  const formatMultiline = (text) => {
    if (!text) return null;
    return text.split('\n').map((line, idx) => (
      <p key={idx} className="text-xs text-slate-600 leading-relaxed mb-0.5">
        {line}
      </p>
    ));
  };

  return (
    <div className="h-full flex flex-col bg-slate-900/40">
      {/* Control bar for templates and accent colors */}
      <div className="px-6 py-4 bg-slate-950 border-b border-slate-800/80 flex flex-wrap gap-4 items-center justify-between no-print shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Template:</span>
          <div className="flex bg-slate-900 p-0.5 rounded-lg border border-slate-800">
            {templates.map(t => (
              <button
                key={t.id}
                onClick={() => setTemplate(t.id)}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                  template === t.id 
                    ? 'bg-purple-600 text-white shadow-md' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {t.name}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Accent:</span>
          <div className="flex gap-2">
            {colors.map(c => (
              <button
                key={c.id}
                onClick={() => setAccentColor(c.id)}
                className={`w-6 h-6 rounded-full ${c.class} transition-all duration-200 flex items-center justify-center relative ${
                  accentColor === c.id 
                    ? 'ring-2 ring-purple-500 ring-offset-2 ring-offset-slate-950 scale-110' 
                    : 'hover:scale-105 opacity-80 hover:opacity-100'
                }`}
                title={`${c.id.charAt(0).toUpperCase() + c.id.slice(1)} accent`}
              >
                {accentColor === c.id && (
                  <span className="absolute w-1.5 h-1.5 bg-white rounded-full"></span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* A4 Page Viewport */}
      <div className="flex-1 overflow-y-auto px-4 py-8 flex justify-center bg-slate-950/20 no-scrollbar">
        <div 
          id="resume-pdf-content"
          className={`w-[794px] min-h-[1123px] bg-white text-slate-800 p-12 shadow-2xl relative flex flex-col shrink-0 text-left transition-all duration-300 ${
            template === 'classic' ? 'font-serif' : 'font-sans'
          }`}
          style={{ height: 'max-content' }}
        >
          {/* ======================================================== */}
          {/* TEMPLATE: MODERN */}
          {/* ======================================================== */}
          {template === 'modern' && (
            <div className="flex flex-col h-full space-y-6">
              {/* Header */}
              <div className="flex justify-between items-start border-b-2 pb-5" style={{ borderColor: currentColor.hex }}>
                <div>
                  <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 leading-tight">
                    {personalInfo.fullName || 'Alex Rivera'}
                  </h1>
                  <p className="text-sm font-semibold tracking-wide mt-1 uppercase" style={{ color: currentColor.hex }}>
                    {personalInfo.title || 'Senior Full Stack Engineer'}
                  </p>
                </div>
                
                {/* Contact grid */}
                <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[11px] text-slate-500 max-w-[340px]">
                  {personalInfo.email && (
                    <div className="flex items-center gap-1.5">
                      <Mail size={11} className={currentColor.text} />
                      <span className="truncate">{personalInfo.email}</span>
                    </div>
                  )}
                  {personalInfo.phone && (
                    <div className="flex items-center gap-1.5">
                      <Phone size={11} className={currentColor.text} />
                      <span>{personalInfo.phone}</span>
                    </div>
                  )}
                  {personalInfo.location && (
                    <div className="flex items-center gap-1.5">
                      <MapPin size={11} className={currentColor.text} />
                      <span>{personalInfo.location}</span>
                    </div>
                  )}
                  {personalInfo.website && (
                    <div className="flex items-center gap-1.5">
                      <Globe size={11} className={currentColor.text} />
                      <span className="truncate">{personalInfo.website}</span>
                    </div>
                  )}
                  {personalInfo.github && (
                    <div className="flex items-center gap-1.5">
                      <GithubIcon size={11} className={currentColor.text} />
                      <span className="truncate">{personalInfo.github}</span>
                    </div>
                  )}
                  {personalInfo.linkedin && (
                    <div className="flex items-center gap-1.5">
                      <LinkedinIcon size={11} className={currentColor.text} />
                      <span className="truncate">{personalInfo.linkedin}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Summary */}
              {summary && (
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: currentColor.hex }}>
                    Professional Summary
                  </h2>
                  <p className="text-xs text-slate-600 leading-relaxed">{summary}</p>
                </div>
              )}

              {/* Experience */}
              {experiences.length > 0 && (
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider mb-3 border-b pb-1" style={{ color: currentColor.hex, borderColor: `${currentColor.hex}20` }}>
                    Work Experience
                  </h2>
                  <div className="space-y-4">
                    {experiences.map((exp) => (
                      <div key={exp.id}>
                        <div className="flex justify-between items-baseline">
                          <h3 className="text-xs font-bold text-slate-900">{exp.role}</h3>
                          <span className="text-[10px] text-slate-500 font-medium">
                            {exp.startDate} – {exp.endDate}
                          </span>
                        </div>
                        <div className="flex justify-between items-baseline text-[11px] text-slate-500 mb-1">
                          <span className="font-semibold text-slate-700">{exp.company}</span>
                          <span>{exp.location}</span>
                        </div>
                        <div className="pl-2 border-l border-slate-200">
                          {formatMultiline(exp.description)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Education */}
              {education.length > 0 && (
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider mb-3 border-b pb-1" style={{ color: currentColor.hex, borderColor: `${currentColor.hex}20` }}>
                    Education
                  </h2>
                  <div className="space-y-3">
                    {education.map((edu) => (
                      <div key={edu.id}>
                        <div className="flex justify-between items-baseline">
                          <h3 className="text-xs font-bold text-slate-900">{edu.degree}</h3>
                          <span className="text-[10px] text-slate-500 font-medium">
                            {edu.startDate} – {edu.endDate}
                          </span>
                        </div>
                        <div className="flex justify-between items-baseline text-[11px] text-slate-500 mb-1">
                          <span className="font-semibold text-slate-700">{edu.school}</span>
                          <span>{edu.location}</span>
                        </div>
                        <div className="pl-2 border-l border-slate-200">
                          {formatMultiline(edu.description)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Projects */}
              {projects.length > 0 && (
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider mb-3 border-b pb-1" style={{ color: currentColor.hex, borderColor: `${currentColor.hex}20` }}>
                    Key Projects
                  </h2>
                  <div className="space-y-3">
                    {projects.map((proj) => (
                      <div key={proj.id}>
                        <div className="flex justify-between items-baseline">
                          <h3 className="text-xs font-bold text-slate-900">
                            {proj.title}
                            {proj.link && (
                              <span className="text-[10px] font-normal text-slate-400 ml-2 font-mono">
                                ({proj.link})
                              </span>
                            )}
                          </h3>
                        </div>
                        {proj.technologies && (
                          <div className="text-[10px] font-semibold text-slate-500 mb-1">
                            Technologies: <span className="font-mono text-purple-700/80">{proj.technologies}</span>
                          </div>
                        )}
                        <div className="pl-2 border-l border-slate-200">
                          {formatMultiline(proj.description)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Skills */}
              {skills.length > 0 && (
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider mb-3 border-b pb-1" style={{ color: currentColor.hex, borderColor: `${currentColor.hex}20` }}>
                    Skills & Technologies
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {skills.map((skill) => (
                      <div key={skill.id} className="space-y-1.5">
                        <h3 className="text-xs font-bold text-slate-800">{skill.category}</h3>
                        <div className="flex flex-wrap gap-1.5">
                          {renderSkillTags(skill.items)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ======================================================== */}
          {/* TEMPLATE: CLASSIC */}
          {/* ======================================================== */}
          {template === 'classic' && (
            <div className="flex flex-col h-full space-y-6">
              {/* Header: Centered */}
              <div className="text-center space-y-2 pb-4 border-b border-double border-slate-300">
                <h1 className="text-3xl font-normal tracking-wide text-slate-900">
                  {personalInfo.fullName || 'Alex Rivera'}
                </h1>
                <p className="text-xs font-bold tracking-widest uppercase italic" style={{ color: currentColor.hex }}>
                  {personalInfo.title || 'Senior Full Stack Engineer'}
                </p>
                
                {/* Contact links inline */}
                <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-[11px] text-slate-500 font-mono">
                  {personalInfo.email && <span>{personalInfo.email}</span>}
                  {personalInfo.phone && <span>{personalInfo.phone}</span>}
                  {personalInfo.location && <span>{personalInfo.location}</span>}
                  {personalInfo.website && <span>{personalInfo.website}</span>}
                  {personalInfo.github && <span>{personalInfo.github}</span>}
                  {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
                </div>
              </div>

              {/* Summary */}
              {summary && (
                <div className="space-y-1">
                  <h2 className="text-xs font-bold uppercase tracking-widest text-center" style={{ color: currentColor.hex }}>
                    Professional Summary
                  </h2>
                  <div className="w-12 h-0.5 mx-auto bg-slate-200 mb-2"></div>
                  <p className="text-xs text-slate-700 leading-relaxed text-justify">{summary}</p>
                </div>
              )}

              {/* Experience */}
              {experiences.length > 0 && (
                <div className="space-y-2">
                  <h2 className="text-xs font-bold uppercase tracking-widest text-center" style={{ color: currentColor.hex }}>
                    Professional Experience
                  </h2>
                  <div className="w-12 h-0.5 mx-auto bg-slate-200 mb-3"></div>
                  <div className="space-y-4">
                    {experiences.map((exp) => (
                      <div key={exp.id} className="space-y-1">
                        <div className="flex justify-between items-baseline">
                          <h3 className="text-xs font-bold text-slate-900">
                            {exp.role} — <span className="font-normal italic text-slate-700">{exp.company}</span>
                          </h3>
                          <span className="text-[10px] text-slate-500 italic">
                            {exp.startDate} – {exp.endDate}
                          </span>
                        </div>
                        <div className="text-[10px] text-slate-400 italic mb-1">{exp.location}</div>
                        <div className="text-xs text-slate-600 leading-relaxed pl-3 border-l-2 border-slate-100">
                          {formatMultiline(exp.description)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Education */}
              {education.length > 0 && (
                <div className="space-y-2">
                  <h2 className="text-xs font-bold uppercase tracking-widest text-center" style={{ color: currentColor.hex }}>
                    Education
                  </h2>
                  <div className="w-12 h-0.5 mx-auto bg-slate-200 mb-3"></div>
                  <div className="space-y-3">
                    {education.map((edu) => (
                      <div key={edu.id} className="space-y-1">
                        <div className="flex justify-between items-baseline">
                          <h3 className="text-xs font-bold text-slate-900">
                            {edu.degree} — <span className="font-normal italic text-slate-700">{edu.school}</span>
                          </h3>
                          <span className="text-[10px] text-slate-500 italic">
                            {edu.startDate} – {edu.endDate}
                          </span>
                        </div>
                        <div className="text-[10px] text-slate-400 italic mb-1">{edu.location}</div>
                        <div className="text-xs text-slate-600 leading-relaxed pl-3 border-l-2 border-slate-100">
                          {formatMultiline(edu.description)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Projects */}
              {projects.length > 0 && (
                <div className="space-y-2">
                  <h2 className="text-xs font-bold uppercase tracking-widest text-center" style={{ color: currentColor.hex }}>
                    Key Projects
                  </h2>
                  <div className="w-12 h-0.5 mx-auto bg-slate-200 mb-3"></div>
                  <div className="space-y-3">
                    {projects.map((proj) => (
                      <div key={proj.id} className="space-y-1">
                        <div className="flex justify-between items-baseline">
                          <h3 className="text-xs font-bold text-slate-900">
                            {proj.title}
                            {proj.link && <span className="text-[10px] font-normal text-slate-400 font-mono ml-2">({proj.link})</span>}
                          </h3>
                        </div>
                        {proj.technologies && (
                          <p className="text-[10px] text-slate-500 italic">Technologies: {proj.technologies}</p>
                        )}
                        <div className="text-xs text-slate-600 leading-relaxed pl-3 border-l-2 border-slate-100">
                          {formatMultiline(proj.description)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Skills */}
              {skills.length > 0 && (
                <div className="space-y-2">
                  <h2 className="text-xs font-bold uppercase tracking-widest text-center" style={{ color: currentColor.hex }}>
                    Skills & Areas of Expertise
                  </h2>
                  <div className="w-12 h-0.5 mx-auto bg-slate-200 mb-3"></div>
                  <div className="space-y-2">
                    {skills.map((skill) => (
                      <div key={skill.id} className="text-xs">
                        <span className="font-bold text-slate-800">{skill.category}: </span>
                        <span className="text-slate-600">{skill.items}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ======================================================== */}
          {/* TEMPLATE: MINIMALIST */}
          {/* ======================================================== */}
          {template === 'minimalist' && (
            <div className="flex flex-col h-full space-y-5">
              {/* Header: Compact, borderless */}
              <div className="pb-2 border-b border-slate-150">
                <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                  {personalInfo.fullName || 'Alex Rivera'}
                </h1>
                <p className="text-xs font-medium text-slate-500 uppercase mt-0.5">
                  {personalInfo.title || 'Senior Full Stack Engineer'}
                </p>
                
                {/* Micro contact line */}
                <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-[10px] text-slate-400 mt-2">
                  {personalInfo.location && <span>{personalInfo.location}</span>}
                  {personalInfo.email && <span>• {personalInfo.email}</span>}
                  {personalInfo.phone && <span>• {personalInfo.phone}</span>}
                  {personalInfo.website && <span>• {personalInfo.website}</span>}
                  {personalInfo.github && <span>• {personalInfo.github}</span>}
                  {personalInfo.linkedin && <span>• {personalInfo.linkedin}</span>}
                </div>
              </div>

              {/* Summary */}
              {summary && (
                <p className="text-xs text-slate-600 leading-relaxed font-light">{summary}</p>
              )}

              {/* Experience */}
              {experiences.length > 0 && (
                <div className="space-y-2.5">
                  <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-900 border-b pb-0.5">
                    Experience
                  </h2>
                  <div className="space-y-3">
                    {experiences.map((exp) => (
                      <div key={exp.id}>
                        <div className="flex justify-between items-baseline text-xs">
                          <span className="font-bold text-slate-800">{exp.role} <span className="font-normal text-slate-400">at {exp.company}</span></span>
                          <span className="text-[10px] text-slate-400">{exp.startDate} – {exp.endDate}</span>
                        </div>
                        <div className="text-[9px] text-slate-400 uppercase tracking-wide font-medium">{exp.location}</div>
                        <div className="mt-1 text-xs text-slate-600 space-y-0.5">
                          {formatMultiline(exp.description)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Education */}
              {education.length > 0 && (
                <div className="space-y-2.5">
                  <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-900 border-b pb-0.5">
                    Education
                  </h2>
                  <div className="space-y-2">
                    {education.map((edu) => (
                      <div key={edu.id}>
                        <div className="flex justify-between items-baseline text-xs">
                          <span className="font-bold text-slate-800">{edu.degree} <span className="font-normal text-slate-400">({edu.school})</span></span>
                          <span className="text-[10px] text-slate-400">{edu.startDate} – {edu.endDate}</span>
                        </div>
                        <div className="text-[9px] text-slate-400 uppercase tracking-wide font-medium">{edu.location}</div>
                        <div className="mt-1 text-xs text-slate-600">
                          {formatMultiline(edu.description)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Projects */}
              {projects.length > 0 && (
                <div className="space-y-2.5">
                  <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-900 border-b pb-0.5">
                    Projects
                  </h2>
                  <div className="space-y-2">
                    {projects.map((proj) => (
                      <div key={proj.id}>
                        <div className="flex justify-between items-baseline text-xs">
                          <span className="font-bold text-slate-800">
                            {proj.title}
                            {proj.link && <span className="text-[9px] text-slate-400 font-normal ml-1.5">({proj.link})</span>}
                          </span>
                          {proj.technologies && <span className="text-[9px] text-slate-400 font-mono">{proj.technologies}</span>}
                        </div>
                        <div className="mt-0.5 text-xs text-slate-600">
                          {formatMultiline(proj.description)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Skills */}
              {skills.length > 0 && (
                <div className="space-y-2.5">
                  <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-900 border-b pb-0.5">
                    Skills
                  </h2>
                  <div className="space-y-1">
                    {skills.map((skill) => (
                      <div key={skill.id} className="text-xs">
                        <span className="font-bold text-slate-700">{skill.category}: </span>
                        <span className="text-slate-600 font-light">{skill.items}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

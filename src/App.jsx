import React, { useState } from 'react';
import { useResumeState } from './hooks/useResumeState';
import Editor from './components/Editor';
import Preview from './components/Preview';
import { Sparkles, Download, RotateCcw, Trash2, Edit3, Eye } from 'lucide-react';
import html2pdf from 'html2pdf.js';

export default function App() {
  const {
    state,
    updatePersonalInfo,
    updateSummary,
    addExperience,
    updateExperience,
    deleteExperience,
    addEducation,
    updateEducation,
    deleteEducation,
    addProject,
    updateProject,
    deleteProject,
    addSkillCategory,
    updateSkillCategory,
    deleteSkillCategory,
    loadDemoData,
    clearAllData
  } = useResumeState();

  const [template, setTemplate] = useState('modern');
  const [accentColor, setAccentColor] = useState('purple');
  const [activeTab, setActiveTab] = useState('editor'); // 'editor' | 'preview' (for mobile responsive design)
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadPDF = () => {
    setIsDownloading(true);
    const element = document.getElementById('resume-pdf-content');
    if (!element) {
      setIsDownloading(false);
      return;
    }

    const opt = {
      margin: 0,
      filename: `${state.personalInfo.fullName ? state.personalInfo.fullName.replace(/\s+/g, '_') : 'Resume'}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, letterRendering: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf()
      .set(opt)
      .from(element)
      .save()
      .then(() => {
        setIsDownloading(false);
      })
      .catch((err) => {
        console.error("PDF generation failed:", err);
        setIsDownloading(false);
      });
  };

  return (
    <div className="h-screen flex flex-col bg-slate-950 text-slate-100 overflow-hidden font-sans">
      {/* Header Bar */}
      <header className="px-6 py-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between no-print shrink-0">
        {/* Logo and title */}
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-gradient-to-tr from-purple-600 to-indigo-600 rounded-xl shadow-[0_0_15px_rgba(168,85,247,0.3)] animate-pulse-slow">
            <Sparkles size={18} className="text-white" />
          </div>
          <div>
            <h1 className="text-base font-extrabold tracking-wider bg-gradient-to-r from-purple-400 to-indigo-300 bg-clip-text text-transparent my-0 select-none">
              PORTIFY
            </h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest leading-none font-semibold">
              Premium Builder
            </p>
          </div>
        </div>

        {/* Global actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={loadDemoData}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-300 bg-slate-850 hover:bg-slate-800 border border-slate-700/80 rounded-lg transition-all"
            title="Reload Demo Resume Data"
          >
            <RotateCcw size={13} />
            <span>Load Demo</span>
          </button>
          
          <button
            onClick={clearAllData}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-red-400 hover:text-red-300 bg-red-500/5 hover:bg-red-500/10 border border-red-500/20 rounded-lg transition-all"
            title="Reset All Information"
          >
            <Trash2 size={13} />
            <span>Clear All</span>
          </button>

          <button
            onClick={handleDownloadPDF}
            disabled={isDownloading}
            className="flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-lg shadow-purple-glow hover:shadow-purple-glow-strong disabled:opacity-50 transition-all cursor-pointer"
          >
            <Download size={14} className={isDownloading ? 'animate-bounce' : ''} />
            <span>{isDownloading ? 'Downloading...' : 'Download PDF'}</span>
          </button>
        </div>
      </header>

      {/* Mobile Responsive Navigation (Tabs) */}
      <div className="lg:hidden flex bg-slate-900 border-b border-slate-800 no-print shrink-0">
        <button
          onClick={() => setActiveTab('editor')}
          className={`flex-1 py-3 text-sm font-semibold flex items-center justify-center gap-2 border-b-2 transition-all ${
            activeTab === 'editor'
              ? 'border-purple-500 text-purple-400 bg-purple-500/5'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Edit3 size={15} />
          <span>Editor</span>
        </button>
        <button
          onClick={() => setActiveTab('preview')}
          className={`flex-1 py-3 text-sm font-semibold flex items-center justify-center gap-2 border-b-2 transition-all ${
            activeTab === 'preview'
              ? 'border-purple-500 text-purple-400 bg-purple-500/5'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Eye size={15} />
          <span>Preview</span>
        </button>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-2 overflow-hidden bg-slate-950">
        {/* Left Side: Editor */}
        <div className={`h-full overflow-hidden ${activeTab === 'editor' ? 'block' : 'hidden lg:block'} border-r border-slate-900`}>
          <Editor
            state={state}
            updatePersonalInfo={updatePersonalInfo}
            updateSummary={updateSummary}
            addExperience={addExperience}
            updateExperience={updateExperience}
            deleteExperience={deleteExperience}
            addEducation={addEducation}
            updateEducation={updateEducation}
            deleteEducation={deleteEducation}
            addProject={addProject}
            updateProject={updateProject}
            deleteProject={deleteProject}
            addSkillCategory={addSkillCategory}
            updateSkillCategory={updateSkillCategory}
            deleteSkillCategory={deleteSkillCategory}
          />
        </div>

        {/* Right Side: Live Preview */}
        <div className={`h-full overflow-hidden ${activeTab === 'preview' ? 'block' : 'hidden lg:block'}`}>
          <Preview
            state={state}
            template={template}
            setTemplate={setTemplate}
            accentColor={accentColor}
            setAccentColor={setAccentColor}
          />
        </div>
      </main>
      
      {/* Mobile Demo/Clear Action Buttons */}
      <footer className="sm:hidden flex bg-slate-950 border-t border-slate-900 py-2.5 px-4 gap-3 justify-center no-print shrink-0">
        <button
          onClick={loadDemoData}
          className="flex-1 py-1.5 text-[11px] font-semibold text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg flex items-center justify-center gap-1.5 transition-all"
        >
          <RotateCcw size={12} />
          <span>Load Demo</span>
        </button>
        <button
          onClick={clearAllData}
          className="flex-1 py-1.5 text-[11px] font-semibold text-red-400 bg-red-500/5 border border-red-500/10 rounded-lg flex items-center justify-center gap-1.5 transition-all"
        >
          <Trash2 size={12} />
          <span>Clear All</span>
        </button>
      </footer>
    </div>
  );
}

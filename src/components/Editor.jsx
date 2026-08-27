import React from 'react';
import { User, FileText, Briefcase, GraduationCap, FolderGit2, Award } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import PersonalInfoForm from './PersonalInfoForm';
import SummaryForm from './SummaryForm';
import ExperienceForm from './ExperienceForm';
import EducationForm from './EducationForm';
import ProjectsForm from './ProjectsForm';
import SkillsForm from './SkillsForm';

export default function Editor({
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
  deleteSkillCategory
}) {
  return (
    <div className="h-full overflow-y-auto px-6 py-6 space-y-4 no-scrollbar">
      {/* Editor Description */}
      <div className="mb-6">
        <h2 className="text-lg font-bold text-slate-100 mb-1">Resume Content</h2>
        <p className="text-xs text-slate-400">Fill in your information below. The live preview on the right will update instantly.</p>
      </div>

      {/* Personal Info */}
      <SectionWrapper title="Personal Information" icon={User} defaultOpen={true}>
        <PersonalInfoForm 
          personalInfo={state.personalInfo} 
          onChange={updatePersonalInfo} 
        />
      </SectionWrapper>

      {/* Summary */}
      <SectionWrapper title="Professional Summary" icon={FileText} defaultOpen={true}>
        <SummaryForm 
          summary={state.summary} 
          onChange={updateSummary} 
        />
      </SectionWrapper>

      {/* Experience */}
      <SectionWrapper title="Work Experience" icon={Briefcase}>
        <ExperienceForm 
          experiences={state.experiences} 
          onAdd={addExperience} 
          onUpdate={updateExperience} 
          onDelete={deleteExperience} 
        />
      </SectionWrapper>

      {/* Education */}
      <SectionWrapper title="Education" icon={GraduationCap}>
        <EducationForm 
          education={state.education} 
          onAdd={addEducation} 
          onUpdate={updateEducation} 
          onDelete={deleteEducation} 
        />
      </SectionWrapper>

      {/* Projects */}
      <SectionWrapper title="Projects" icon={FolderGit2}>
        <ProjectsForm 
          projects={state.projects} 
          onAdd={addProject} 
          onUpdate={updateProject} 
          onDelete={deleteProject} 
        />
      </SectionWrapper>

      {/* Skills */}
      <SectionWrapper title="Skills" icon={Award}>
        <SkillsForm 
          skills={state.skills} 
          onAdd={addSkillCategory} 
          onUpdate={updateSkillCategory} 
          onDelete={deleteSkillCategory} 
        />
      </SectionWrapper>
    </div>
  );
}

import { useState, useEffect } from 'react';

const INITIAL_STATE = {
  personalInfo: {
    fullName: '',
    title: '',
    email: '',
    phone: '',
    website: '',
    github: '',
    linkedin: '',
    location: '',
  },
  summary: '',
  experiences: [],
  education: [],
  projects: [],
  skills: [],
};

const DEMO_DATA = {
  personalInfo: {
    fullName: "Alex Rivera",
    title: "Senior Full Stack Engineer",
    email: "alex.rivera@dev.io",
    phone: "+1 (555) 019-2834",
    website: "alexrivera.dev",
    github: "github.com/alexrivera",
    linkedin: "linkedin.com/in/alexrivera",
    location: "San Francisco, CA",
  },
  summary: "Results-driven Senior Full Stack Engineer with 7+ years of experience designing, building, and deploying scalable web applications. Passionate about crafting high-performance user interfaces and building robust backend services using React, Node.js, and cloud technologies. Proven track record of leading development teams, improving application response times by 40%, and delivering premium products.",
  experiences: [
    {
      id: "exp-1",
      role: "Lead Software Engineer",
      company: "TechVanguard Solutions",
      location: "San Francisco, CA",
      startDate: "2023-03",
      endDate: "Present",
      description: "Led a team of 6 engineers to re-architect a legacy enterprise platform into a micro-frontends architecture using React and Vite, boosting page-load speeds by 45%.\nImplemented comprehensive CI/CD pipelines reducing deployment times from 40 minutes to under 8 minutes.\nMentored junior developers and instituted code review standards that reduced production bugs by 30%."
    },
    {
      id: "exp-2",
      role: "Senior Frontend Developer",
      company: "Innovate Labs",
      location: "Austin, TX",
      startDate: "2020-06",
      endDate: "2023-02",
      description: "Developed and launched 4 high-traffic web applications with complex state management using Redux Toolkit and React Query.\nCoordinated with UI/UX designers to build a custom accessible component library conforming to WCAG AA guidelines.\nOptimized bundle size by 35% through code splitting, tree shaking, and lazy loading strategies."
    }
  ],
  education: [
    {
      id: "edu-1",
      degree: "B.S. in Computer Science",
      school: "Stanford University",
      location: "Stanford, CA",
      startDate: "2016-09",
      endDate: "2020-06",
      description: "Graduated with Honors. Specialization in Software Engineering and Human-Computer Interaction. Teaching Assistant for CS106B."
    }
  ],
  projects: [
    {
      id: "proj-1",
      title: "DevForge Cloud IDE",
      technologies: "React, TypeScript, WebAssembly, Tailwind CSS",
      link: "https://github.com/alexrivera/devforge",
      description: "A collaborative in-browser code editor supporting real-time syntax checking, sandboxed terminal execution, and Git integrations."
    },
    {
      id: "proj-2",
      title: "Nova Dashboard System",
      technologies: "React, D3.js, Tailwind CSS, Express, PostgreSQL",
      link: "https://nova-dashboard.demo",
      description: "Real-time analytics engine visualizing website engagement metric streams, handling up to 10k events per second with sub-second chart updates."
    }
  ],
  skills: [
    {
      id: "skill-cat-1",
      category: "Languages",
      items: "JavaScript (ES6+), TypeScript, HTML5/CSS3, Python, SQL, Go"
    },
    {
      id: "skill-cat-2",
      category: "Frameworks & Libraries",
      items: "React, Next.js, Node.js, Express, Tailwind CSS, Redux, GraphQL"
    },
    {
      id: "skill-cat-3",
      category: "Tools & DevOps",
      items: "Git, Docker, AWS (S3/EC2), CI/CD (GitHub Actions), Vite, Vercel"
    }
  ]
};

export function useResumeState() {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem('portify_resume_data');
      return saved ? JSON.parse(saved) : DEMO_DATA; // Start with demo data by default so the user is "wowed" immediately
    } catch (e) {
      console.error("Error loading resume data from localStorage", e);
      return DEMO_DATA;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('portify_resume_data', JSON.stringify(state));
    } catch (e) {
      console.error("Error saving resume data to localStorage", e);
    }
  }, [state]);

  // Update Personal Info
  const updatePersonalInfo = (field, value) => {
    setState(prev => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [field]: value
      }
    }));
  };

  // Update Summary
  const updateSummary = (value) => {
    setState(prev => ({
      ...prev,
      summary: value
    }));
  };

  // Experience Handlers
  const addExperience = () => {
    const newExp = {
      id: `exp-${Date.now()}`,
      role: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      description: ''
    };
    setState(prev => ({
      ...prev,
      experiences: [...prev.experiences, newExp]
    }));
  };

  const updateExperience = (id, field, value) => {
    setState(prev => ({
      ...prev,
      experiences: prev.experiences.map(exp => exp.id === id ? { ...exp, [field]: value } : exp)
    }));
  };

  const deleteExperience = (id) => {
    setState(prev => ({
      ...prev,
      experiences: prev.experiences.filter(exp => exp.id !== id)
    }));
  };

  // Education Handlers
  const addEducation = () => {
    const newEdu = {
      id: `edu-${Date.now()}`,
      degree: '',
      school: '',
      location: '',
      startDate: '',
      endDate: '',
      description: ''
    };
    setState(prev => ({
      ...prev,
      education: [...prev.education, newEdu]
    }));
  };

  const updateEducation = (id, field, value) => {
    setState(prev => ({
      ...prev,
      education: prev.education.map(edu => edu.id === id ? { ...edu, [field]: value } : edu)
    }));
  };

  const deleteEducation = (id) => {
    setState(prev => ({
      ...prev,
      education: prev.education.filter(edu => edu.id !== id)
    }));
  };

  // Project Handlers
  const addProject = () => {
    const newProj = {
      id: `proj-${Date.now()}`,
      title: '',
      technologies: '',
      link: '',
      description: ''
    };
    setState(prev => ({
      ...prev,
      projects: [...prev.projects, newProj]
    }));
  };

  const updateProject = (id, field, value) => {
    setState(prev => ({
      ...prev,
      projects: prev.projects.map(proj => proj.id === id ? { ...proj, [field]: value } : proj)
    }));
  };

  const deleteProject = (id) => {
    setState(prev => ({
      ...prev,
      projects: prev.projects.filter(proj => proj.id !== id)
    }));
  };

  // Skill Handlers
  const addSkillCategory = () => {
    const newSkill = {
      id: `skill-cat-${Date.now()}`,
      category: '',
      items: ''
    };
    setState(prev => ({
      ...prev,
      skills: [...prev.skills, newSkill]
    }));
  };

  const updateSkillCategory = (id, field, value) => {
    setState(prev => ({
      ...prev,
      skills: prev.skills.map(skill => skill.id === id ? { ...skill, [field]: value } : skill)
    }));
  };

  const deleteSkillCategory = (id) => {
    setState(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill.id !== id)
    }));
  };

  const loadDemoData = () => {
    setState(DEMO_DATA);
  };

  const clearAllData = () => {
    setState(INITIAL_STATE);
  };

  return {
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
  };
}

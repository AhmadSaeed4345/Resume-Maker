import React from 'react';

export default function PersonalInfoForm({ personalInfo, onChange }) {
  const fields = [
    { label: 'Full Name', key: 'fullName', type: 'text', placeholder: 'Alex Rivera' },
    { label: 'Job Title', key: 'title', type: 'text', placeholder: 'Senior Full Stack Engineer' },
    { label: 'Email Address', key: 'email', type: 'email', placeholder: 'alex.rivera@dev.io' },
    { label: 'Phone Number', key: 'phone', type: 'text', placeholder: '+1 (555) 019-2834' },
    { label: 'Website', key: 'website', type: 'text', placeholder: 'alexrivera.dev' },
    { label: 'GitHub', key: 'github', type: 'text', placeholder: 'github.com/alexrivera' },
    { label: 'LinkedIn', key: 'linkedin', type: 'text', placeholder: 'linkedin.com/in/alexrivera' },
    { label: 'Location', key: 'location', type: 'text', placeholder: 'San Francisco, CA' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {fields.map((field) => (
        <div key={field.key} className="flex flex-col">
          <label className="text-xs font-semibold text-slate-400 mb-1 uppercase tracking-wider">
            {field.label}
          </label>
          <input
            type={field.type}
            value={personalInfo[field.key] || ''}
            onChange={(e) => onChange(field.key, e.target.value)}
            placeholder={field.placeholder}
            className="w-full bg-slate-950/60 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all text-sm"
          />
        </div>
      ))}
    </div>
  );
}

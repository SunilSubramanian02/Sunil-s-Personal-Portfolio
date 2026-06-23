import React from 'react';

const skillGroups = [
  { title: "Languages", skills: ["C", "Java", "JavaScript (ES6+)"] },
  { title: "Frontend", skills: ["React.js", "HTML5", "CSS3", "Bootstrap", "Tailwind CSS"] },
  { title: "Backend & DB", skills: ["Node.js", "Express.js", "MongoDB", "SQL", "REST APIs"] },
  { title: "Tools & Clouds", skills: ["Git / GitHub", "Vercel", "Netlify", "Render"] }
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-6 max-w-5xl mx-auto border-b border-slate-800">
      <h2 className="text-3xl font-bold text-vintage-light mb-12 flex items-center gap-3">
        <span className="text-vintage-accent font-mono text-xl">02.</span> Technical Capabilities
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {skillGroups.map((group, idx) => (
          <div key={idx} className="p-5 rounded-xl border border-slate-800 bg-vintage-card/30">
            <h3 className="text-vintage-accent font-mono text-sm tracking-wider uppercase mb-4 border-b border-slate-800 pb-2">
              {group.title}
            </h3>
            <ul className="space-y-2">
              {group.skills.map((skill, i) => (
                <li key={i} className="text-vintage-muted text-sm flex items-center gap-2">
                  <span className="text-amber-500/50">✦</span> {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
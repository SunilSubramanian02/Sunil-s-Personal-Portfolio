import React from 'react';

const experienceData = [
  {
    role: "Full Stack Developer Intern (Ongoing)",
    company: "White and Box Pvt Ltd, Bengaluru",
    period: "June 2026 - July 2026",
    points: [
      "Actively working on building scalable full-stack web architectures and responsive interfaces using modern frameworks.",
      "Collaborating on module engineering, data pipelines, and implementing secure API structures within an agile sprint."
    ]
  },
  {
    role: "Full Stack Developer Intern",
    company: "Reccsar Pvt Limited",
    period: "Jul 2025 - Aug 2025",
    points: [
      "Developed and deployed full-stack web application features using React.js, Node.js, Express.js, and MongoDB in an Agile development environment.",
      "Designed and integrated RESTful APIs, implemented secure JWT-based authentication modules, and coordinated version control flows utilizing Git/GitHub."
    ]
  },
  {
    role: "Hackathon Competitor",
    company: "HACKFORGE '26 (SRMIST Vadapalani)",
    period: "2026",
    points: [
      "Conceptualized, developed, and deployed a functional full-stack web application within an intensive 24-hour sprint using React.js and Node.js.",
      "Practiced high-speed rapid prototyping, real-time team communication architectures, and end-to-end deadline management under competitive conditions."
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-6 max-w-5xl mx-auto border-b border-vintage-card">
      <h2 className="text-3xl font-bold text-vintage-text mb-12 flex items-center gap-3">
        <span className="text-vintage-accent font-mono text-xl">04.</span> Industrial & Hackathon Experience
      </h2>
      <div className="space-y-12">
        {experienceData.map((exp, idx) => (
          <div key={idx} className="relative pl-6 border-l-2 border-vintage-card hover:border-vintage-accent/50 transition-colors">
            <div className="absolute w-3 h-3 bg-vintage-accent rounded-full -left-[7px] top-1.5 ring-4 ring-vintage-bg" />
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-4">
              <h3 className="text-xl font-bold text-vintage-text">
                {exp.role} <span className="text-vintage-accent font-normal">@ {exp.company}</span>
              </h3>
              <span className="text-sm font-mono text-vintage-muted whitespace-nowrap">{exp.period}</span>
            </div>
            <ul className="space-y-2 text-vintage-muted text-md list-none">
              {exp.points.map((pt, i) => (
                <li key={i} className="flex items-start gap-2 leading-relaxed">
                  <span className="text-vintage-accent mt-1 text-xs">▹</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
import React from 'react';
import { FaGithub, FaExternalLinkAlt, FaFolderOpen } from 'react-icons/fa';

const projectList = [
  {
    title: "SheGuardian",
    subtitle: "AI-Powered Women's Safety Platform",
    desc: "Built a mobile-first full-stack safety web application featuring emergency SOS triggers, live GPS tracking, AI threat detection, and real-time community danger reporting. Integrated Google Gemini AI API for real-time audio/video analysis.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Gemini AI", "Tailwind CSS"],
    github: "https://github.com/SunilSubramanian02/she-guardian-2026", 
    live: "https://she-guardian-2026.vercel.app/"
  },
  {
    title: "Smart College Bus Tracking System",
    subtitle: "Academic Real-Time Group Project",
    desc: "Building a real-time full-stack bus tracking system with live location updates, ETA calculations, SOS alerts, and a WebSocket-based QR student boarding pipeline. Developed backend REST APIs for authentication and attendance.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.io", "JWT"],
    github: "https://github.com/SunilSubramanian02/Smart-Bus-Tracking", 
    live: "https://smart-bus-tracking-4itg.vercel.app/login"
  },
  {
    title: "CertChain",
    subtitle: "Blockchain Certificate Verification DApp",
    desc: "Developed a decentralized application (DApp) utilizing Ethereum smart contracts to eliminate academic certificate fraud, featuring SHA-256 hashing and QR-based verification mechanics.",
    tech: ["React.js", "Solidity", "Ethers.js", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/SunilSubramanian02/certchain-verification-system", 
    live: "https://cert-vault-pro.vercel.app/"
  },
  {
    title: "AI Study Planner",
    subtitle: "Algorithmic Timetable Generator",
    desc: "Built a responsive single-page application with a dynamic scheduling algorithm that constructs personalized study plans based on priority thresholds. Includes a Pomodoro timer and LocalStorage persistence.",
    tech: ["HTML5", "CSS3", "JavaScript ES6+", "LocalStorage API", "PDF Export"],
    github: "https://github.com/SunilSubramanian02/AI_Study_Planner", 
    live: "https://ai-study-planer.netlify.app/"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6 max-w-5xl mx-auto border-b border-vintage-card">
      <h2 className="text-3xl font-bold text-vintage-text mb-12 flex items-center gap-3">
        <span className="text-vintage-accent font-mono text-xl">03.</span> Selected Work
      </h2>
      <div className="grid md:grid-cols-2 gap-6">
        {projectList.map((proj, idx) => (
          <div key={idx} className="bg-vintage-card/40 dark:bg-slate-800/40 p-8 rounded-2xl border border-vintage-muted/10 hover:border-vintage-accent/30 hover:shadow-md transition-all duration-300 group flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-6">
                <FaFolderOpen className="text-3xl text-vintage-accent/80 group-hover:text-vintage-accent transition-colors duration-300" />
                <div className="flex gap-4 text-vintage-muted text-md">
                  <a href={proj.github} target="_blank" rel="noreferrer" title="View Source Code" className="hover:text-vintage-accent transition-colors duration-200">
                    <FaGithub />
                  </a>
                  <a href={proj.live} target="_blank" rel="noreferrer" title="Open Live App" className="hover:text-vintage-accent transition-colors duration-200">
                    <FaExternalLinkAlt />
                  </a>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-vintage-text dark:text-slate-100 mb-1 group-hover:text-vintage-accent transition-colors duration-300">
                {proj.title}
              </h3>
              <p className="text-xs font-mono tracking-wider text-vintage-accent uppercase mb-4">
                {proj.subtitle}
              </p>
              <p className="text-sm text-vintage-muted/90 dark:text-slate-400 leading-relaxed mb-6">
                {proj.desc}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-vintage-muted/10">
              {proj.tech.map((t, i) => (
                <span key={i} className="text-[11px] font-mono font-medium tracking-wide bg-vintage-card dark:bg-slate-900 text-vintage-muted dark:text-slate-400 px-2.5 py-1 rounded-full border border-vintage-muted/5">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
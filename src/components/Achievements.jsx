import React from 'react';
import { FaAward, FaCertificate, FaShieldAlt, FaPython } from 'react-icons/fa';

const certificationList = [
  {
    title: "IBM Blockchain Basics",
    issuer: "IBM Credentialing",
    desc: "Validated deep theoretical fundamentals regarding shared ledger verification engines, cryptography parameters, and enterprise-grade decentralized execution blocks.",
    icon: <FaCertificate className="text-vintage-accent text-2xl" />
  },
  {
    title: "Ethical Hacking",
    issuer: "NPTEL Certified",
    desc: "Completed advanced certified coursework on network security vulnerabilities, penetration testing frameworks, cryptographic system analysis, and defensive cybersecurity mechanisms.",
    icon: <FaShieldAlt className="text-vintage-accent text-2xl" />
  },
  {
    title: "JavaScript Fundamentals",
    issuer: "Infosys Certified",
    desc: "Mastered core runtime paradigms including asynchronous call chains, ES6 syntax rules, functional design architectures, and enterprise standard application components.",
    icon: <FaAward className="text-vintage-accent text-2xl" />
  },
  {
    title: "Joy of Computing using Python",
    issuer: "NPTEL Certified",
    desc: "Completed exhaustive programmatic analysis focused on algorithmic execution, data structure logic components, functional code paradigms, and automated computational operations.",
    icon: <FaPython className="text-vintage-accent text-2xl" />
  }
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 px-6 max-w-5xl mx-auto border-b border-vintage-card/30">
      <h2 className="text-3xl font-bold text-vintage-text mb-12 flex items-center gap-3">
        <span className="text-vintage-accent font-mono text-xl">05.</span> Certifications & Achievements
      </h2>
      
      {/* Handled 4-card symmetrical matrix perfectly with md:grid-cols-2 */}
      <div className="grid md:grid-cols-2 gap-6">
        {certificationList.map((cert, idx) => (
          <div key={idx} className="bg-vintage-card/40 dark:bg-slate-800/40 p-8 rounded-2xl border border-vintage-muted/10 hover:border-vintage-accent/30 hover:shadow-md transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-vintage-card dark:bg-slate-800 flex items-center justify-center mb-6 shadow-inner">
                {cert.icon}
              </div>
              <h3 className="text-xl font-bold text-vintage-text mb-1">
                {cert.title}
              </h3>
              <p className="text-xs font-mono tracking-wider text-vintage-accent uppercase mb-4">
                {cert.issuer}
              </p>
              <p className="text-sm text-vintage-muted/90 leading-relaxed">
                {cert.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
import React from 'react';

export default function About() {
  return (
    <section id="about" className="py-20 px-6 max-w-5xl mx-auto border-b border-slate-800">
      <h2 className="text-3xl font-bold text-vintage-light mb-8 flex items-center gap-3">
        <span className="text-vintage-accent font-mono text-xl">01.</span> About Me
      </h2>
      <div className="grid md:grid-cols-3 gap-8 items-start">
        <div className="md:col-span-2 text-vintage-muted space-y-4 text-lg leading-relaxed">
          <p>
            Hello! I'm <span className="text-vintage-accent font-medium">Sunil Subramanian R</span>, a Final Year Computer Science student based in Madurai, deeply passionate about architecting full-stack web applications that bridge software with social utility.
          </p>
          <p>
            My engineering philosophy centers around building <span className="text-vintage-light font-medium">real-time, high-impact systems</span>. I thrive at the intersection of the MERN stack and Cloud Computing, converting complex logistical challenges—like real-time public safety and decentralized data integrity—into highly responsive, user-friendly digital tools.
          </p>
          <p>
            Whether optimizing a streaming backend pipeline, training AI to intercept security risks, or integrating decentralized ledgers, I love turning code into real-world infrastructure.
          </p>
        </div>
        
        <div className="bg-vintage-card/50 border border-vintage-accent/20 p-6 rounded-xl shadow-xl backdrop-blur-sm">
          <h3 className="text-vintage-light font-semibold mb-4 tracking-wider uppercase text-sm">Current Focus</h3>
          <ul className="space-y-2 text-sm text-vintage-muted font-mono">
            <li className="flex items-center gap-2"><span className="text-vintage-accent">▹</span> Full-Stack MERN</li>
            <li className="flex items-center gap-2"><span className="text-vintage-accent">▹</span> Cloud Architecture</li>
            <li className="flex items-center gap-2"><span className="text-vintage-accent">▹</span> Real-Time WebSockets</li>
            <li className="flex items-center gap-2"><span className="text-vintage-accent">▹</span> AI API Integrations</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
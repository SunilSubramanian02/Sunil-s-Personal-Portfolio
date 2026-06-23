import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Achievements from './components/Achievements';

export default function App() {
  return (
    <div className="bg-vintage-bg min-h-screen text-vintage-text tracking-normal antialiased">
      <Navbar />
      <main className="pb-24">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
      </main>
      <footer className="text-center py-12 text-xs font-mono text-vintage-muted border-t border-vintage-card bg-vintage-card/30">
        © {new Date().getFullYear()} • Sunil's Personal Portfolio • Built with React & Tailwind
      </footer>
    </div>
  );
}
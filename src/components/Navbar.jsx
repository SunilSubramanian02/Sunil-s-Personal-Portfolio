import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <nav className="fixed top-0 left-0 w-full bg-vintage-bg/80 backdrop-blur-md z-50 border-b border-vintage-card px-6 py-5 dark:bg-slate-900/90 dark:border-slate-800">
      <div className="max-w-5xl mx-auto flex justify-between items-center">
        <a href="#" className="font-serif text-vintage-text dark:text-slate-100 font-bold text-xl tracking-tight hover:text-vintage-accent transition-colors">
          Sunil Subramanian R.
        </a>
        <div className="hidden md:flex gap-8 text-xs font-semibold tracking-wider uppercase text-vintage-muted dark:text-slate-400">
          <a href="#about" className="hover:text-vintage-text dark:hover:text-slate-100 transition-colors">About</a>
          <a href="#skills" className="hover:text-vintage-text dark:hover:text-slate-100 transition-colors">Skills</a>
          <a href="#projects" className="hover:text-vintage-text dark:hover:text-slate-100 transition-colors">Work</a>
          <a href="#experience" className="hover:text-vintage-text dark:hover:text-slate-100 transition-colors">Experience</a>
          <a href="#achievements" className="hover:text-vintage-text dark:hover:text-slate-100 transition-colors">Certifications</a>
        </div>
        
        {/* Working Theme Toggle Button */}
        <button 
          onClick={() => setDarkMode(!darkMode)}
          className="w-8 h-8 rounded-full bg-vintage-card dark:bg-slate-800 flex items-center justify-center border border-vintage-muted/10 shadow-inner text-sm cursor-pointer select-none active:scale-95 transition-transform"
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </div>
    </nav>
  );
}
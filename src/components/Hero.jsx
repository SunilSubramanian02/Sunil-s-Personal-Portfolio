import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload } from 'react-icons/fa';

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-6 max-w-4xl mx-auto pt-24 pb-12 text-center">
      
      {/* Premium Circular Fluid Portrait Frame */}
      <div className="relative mb-8 group">
        <div className="absolute inset-0 bg-vintage-accent/10 rounded-[40%_60%_70%_30%_/_40%_50%_60%_50%] animate-[morph_8s_ease-in-out_infinite] scale-105 group-hover:bg-vintage-accent/20 transition-all duration-500"></div>
        <div className="w-48 h-48 sm:w-56 sm:h-56 overflow-hidden rounded-[50%_45%_55%_50%_/_50%_55%_45%_50%] border-2 border-vintage-accent/40 shadow-xl relative z-10 bg-vintage-card flex items-center justify-center">
          <img 
            src="/profile.jpg" 
            alt="Sunil Subramanian R" 
            className="w-full h-full object-cover object-top grayscale contrast-115 hover:grayscale-0 transition-all duration-700 block"
            onError={(e) => {
              console.log("Image source loading issue - please ensure filename is profile.jpg inside public folder");
            }}
          />
        </div>
      </div>

      {/* Sub-Header Hook */}
      <p className="text-vintage-accent text-xs tracking-[0.25em] uppercase font-semibold mb-4">
        Welcome to my space
      </p>

      {/* Main Typography */}
      <h1 className="text-4xl sm:text-6xl font-bold text-vintage-text tracking-tight mb-3">
        Hi, I'm Sunil Subramanian
      </h1>
      
      <h2 className="text-lg sm:text-2xl italic text-vintage-muted font-serif font-medium max-w-2xl mb-6">
        CSE Final Year Student & MERN Stack Developer
      </h2>
      
      <p className="text-md sm:text-lg text-vintage-muted/90 max-w-2xl mb-10 leading-relaxed">
        Based out of Madurai, building robust architecture on the cloud and coding real-time full-stack applications engineered to solve practical problems for society.
      </p>

      {/* Modern Interaction Layout */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
        <a 
          href="#projects" 
          className="w-full sm:w-auto border border-vintage-text text-vintage-text hover:bg-vintage-text hover:text-vintage-bg font-medium px-8 py-3 rounded-full text-sm tracking-wide transition-all duration-300"
        >
          View My Work
        </a>
        
        <a 
          href="/Sunil_Resume.pdf" 
          download="Sunil_Subramanian_Resume.pdf"
          className="w-full sm:w-auto bg-vintage-accent text-white font-medium px-8 py-3 rounded-full text-sm tracking-wide flex items-center justify-center gap-2 hover:bg-opacity-90 transition-all duration-300 shadow-sm"
        >
          <FaDownload className="text-xs" /> Download Resume
        </a>
      </div>

      {/* Social Row */}
      <div className="flex justify-center gap-6 text-xl text-vintage-muted/80 mt-12">
        <a href="https://github.com/SunilSubramanian02" target="_blank" rel="noreferrer" className="hover:text-vintage-accent transition-colors duration-300"><FaGithub /></a>
        <a href="https://www.linkedin.com/in/sunilsubramanian020206/" target="_blank" rel="noreferrer" className="hover:text-vintage-accent transition-colors duration-300"><FaLinkedin /></a>
        <a href="mailto:sunilramasamy02@gmail.com" className="hover:text-vintage-accent transition-colors duration-300"><FaEnvelope /></a>
      </div>
    </section>
  );
}
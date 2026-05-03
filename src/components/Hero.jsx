import React from 'react';
import { portfolioData } from '../data/portfolioData';

const Hero = () => {
  const { name, role, tagline } = portfolioData.personal;

  return (
    <section id="home" className="min-h-screen flex items-center pt-20 bg-gradient-to-br from-bgDark via-surfaceDark to-[#18112e] overflow-hidden relative">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-lavender/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-darkAccent/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 flex flex-col-reverse md:flex-row items-center justify-between z-10">
        
        <div className="w-full md:w-3/5 flex flex-col items-center md:items-start text-center md:text-left mt-10 md:mt-0">
          <span className="text-lavender font-semibold tracking-wider uppercase text-sm mb-4 flex items-center gap-2">
            <span className="flex items-end h-4 gap-[2px]">
              <span className="w-1 bg-lavender animate-waveform"></span>
              <span className="w-1 bg-lavender animate-waveform-delayed-1"></span>
              <span className="w-1 bg-lavender animate-waveform-delayed-2"></span>
              <span className="w-1 bg-lavender animate-waveform-delayed-3"></span>
            </span>
            Hello, I'm
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 leading-tight glow-text">
            Mohit <span className="text-lavender">Marathe</span>
          </h1>
          <h2 className="text-xl md:text-2xl font-medium text-lavender-light mb-6">
            {role}
          </h2>
          <p className="text-lg text-textSecondaryDark max-w-xl mb-10 leading-relaxed">
            {tagline}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#projects" 
              className="px-8 py-4 bg-lavender text-white font-medium rounded-full shadow-[0_0_15px_rgba(139,92,246,0.5)] hover:shadow-[0_0_25px_rgba(139,92,246,0.8)] hover:bg-lavender-light hover:-translate-y-1 transition-all duration-300 text-center"
            >
              View Projects
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 bg-transparent text-white border border-lavender/50 font-medium rounded-full hover:border-lavender hover:bg-lavender/10 hover:-translate-y-1 transition-all duration-300 text-center"
            >
              Contact Me
            </a>
          </div>
        </div>

        <div className="w-full md:w-2/5 flex justify-center relative group">
          {/* Decorative rotating ring */}
          <div className="absolute inset-0 border-2 border-lavender/20 rounded-full animate-[spin_10s_linear_infinite] scale-110"></div>
          <div className="absolute inset-0 border-2 border-darkAccent/30 rounded-full animate-[spin_15s_linear_infinite_reverse] scale-105"></div>
          
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-darkAccent/50 relative z-10 shadow-[0_0_30px_rgba(76,29,149,0.5)] group-hover:shadow-[0_0_40px_rgba(139,92,246,0.6)] transition-shadow duration-500">
            <img src="/profile.jpg" alt={name} className="w-full h-full object-cover object-[center_10%] grayscale group-hover:grayscale-0 transition-all duration-500" onError={(e) => { e.target.src = "https://via.placeholder.com/400x400/1A1A2E/8B5CF6?text=MM" }} />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;

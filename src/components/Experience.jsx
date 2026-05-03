import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { Briefcase } from 'lucide-react';

const Experience = () => {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="py-24 bg-surfaceDark border-y border-borderDark relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-darkAccent/10 rounded-full blur-[100px] pointer-events-none -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col items-center mb-16">
          <span className="text-lavender font-semibold tracking-wider uppercase text-sm mb-2">Career</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white glow-text">Experience</h2>
          <div className="w-16 h-1 bg-lavender mt-4 rounded-full shadow-[0_0_10px_rgba(139,92,246,0.8)]"></div>
        </div>

        <div className="max-w-3xl mx-auto flex flex-col items-center">
          {experience.map((exp, index) => (
            <div key={exp.id} className="relative w-full max-w-2xl flex flex-col items-center text-center">
              {/* Center Dot */}
              <div className="w-12 h-12 bg-bgDark border-2 border-lavender rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(139,92,246,0.4)] mb-6">
                <Briefcase size={20} className="text-lavender" />
              </div>
              
              <div className="w-full bg-bgDark/80 backdrop-blur-sm rounded-3xl p-8 border border-darkAccent/30 glow-hover">
                <h3 className="text-2xl font-bold text-white">{exp.title}</h3>
                <h4 className="text-xl text-lavender-light mt-2">{exp.company}</h4>
                <div className="mt-4 mb-6">
                  <span className="inline-block px-4 py-1.5 bg-darkAccent/40 text-lavender-light text-sm font-medium rounded-full border border-lavender/20">
                    {exp.period}
                  </span>
                </div>
                <p className="text-textSecondaryDark leading-relaxed text-base mx-auto max-w-xl">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

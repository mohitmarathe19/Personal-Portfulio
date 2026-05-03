import React from 'react';
import { portfolioData } from '../data/portfolioData';

const Skills = () => {
  const { skills } = portfolioData;

  const SkillCategory = ({ title, items }) => (
    <div className="bg-bgDark/50 backdrop-blur-sm rounded-2xl p-8 border border-darkAccent/30 glow-hover">
      <h3 className="text-xl font-bold text-white mb-6 text-center">{title}</h3>
      <div className="flex flex-wrap justify-center gap-4">
        {items.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <div 
              key={index} 
              className="flex flex-col items-center justify-center p-4 bg-surfaceDark border border-borderDark rounded-xl min-w-[100px] hover:border-lavender hover:bg-darkAccent/10 hover:-translate-y-1 transition-all duration-300 group"
            >
              <Icon size={28} className="text-textSecondaryDark group-hover:text-lavender mb-3 transition-colors duration-300 drop-shadow-[0_0_5px_rgba(139,92,246,0)] group-hover:drop-shadow-[0_0_8px_rgba(139,92,246,0.8)]" />
              <span className="text-sm font-medium text-textPrimaryDark">{skill.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <section id="skills" className="py-24 bg-bgDark border-y border-borderDark relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-lavender/5 rounded-full blur-[100px] pointer-events-none translate-y-1/2 -translate-x-1/2"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col items-center mb-16">
          <span className="text-lavender-light font-semibold tracking-wider uppercase text-sm mb-2">Expertise</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white glow-text">Skills & Technologies</h2>
          <div className="w-16 h-1 bg-lavender mt-4 rounded-full shadow-[0_0_10px_rgba(139,92,246,0.8)]"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <SkillCategory title="Frontend" items={skills.frontend} />
          <SkillCategory title="Backend" items={skills.backend} />
          <SkillCategory title="Tools & Others" items={skills.tools} />
        </div>
      </div>
    </section>
  );
};

export default Skills;

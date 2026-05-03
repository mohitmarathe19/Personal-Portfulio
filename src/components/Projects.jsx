import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { ExternalLink } from 'lucide-react';

const Github = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
    <path d="M9 18c-4.51 2-5-2-7-2"/>
  </svg>
);

const Projects = () => {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="py-24 bg-bgLight relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center mb-16">
          <span className="text-darkAccent font-semibold tracking-wider uppercase text-sm mb-2">Portfolio</span>
          <h2 className="text-3xl md:text-4xl font-bold text-textPrimaryLight">Featured Projects</h2>
          <div className="w-16 h-1 bg-lavender mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className="bg-white rounded-2xl overflow-hidden border border-lavender/20 shadow-sm hover:shadow-[0_8px_30px_rgba(139,92,246,0.15)] hover:-translate-y-2 transition-all duration-300 flex flex-col h-full group"
            >
              <div className="h-48 relative overflow-hidden flex items-center justify-center bg-bgDark/5 border-b border-lavender/10">
                {project.image ? (
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-lavender/10 to-darkAccent/5"></div>
                )}
                
                <div className="absolute inset-0 bg-bgDark/20 group-hover:bg-transparent transition-colors duration-500"></div>

                {/* Subtle soundwave icon overlay */}
                <div className="relative z-10 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-bgDark/60 p-3 rounded-xl backdrop-blur-md border border-lavender/30">
                  <span className="w-1.5 h-6 bg-lavender rounded-full animate-waveform"></span>
                  <span className="w-1.5 h-10 bg-lavender-light rounded-full animate-waveform-delayed-1"></span>
                  <span className="w-1.5 h-14 bg-lavender rounded-full animate-waveform-delayed-2"></span>
                  <span className="w-1.5 h-8 bg-lavender-light rounded-full animate-waveform-delayed-3"></span>
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-textPrimaryLight mb-3 group-hover:text-darkAccent transition-colors duration-300">{project.title}</h3>
                <p className="text-textSecondaryLight mb-6 flex-grow text-sm leading-relaxed">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <span 
                      key={i} 
                      className="px-3 py-1 bg-bgLight text-darkAccent text-xs font-semibold rounded-md border border-lavender/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center gap-4 pt-4 border-t border-borderLight mt-auto">
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center text-textSecondaryLight hover:text-lavender transition-colors duration-300 text-sm font-medium"
                  >
                    <Github size={16} className="mr-2" /> Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

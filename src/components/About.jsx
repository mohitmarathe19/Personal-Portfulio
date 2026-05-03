import React from 'react';
import { portfolioData } from '../data/portfolioData';

const About = () => {
  const { bio, education, name } = portfolioData.personal;

  return (
    <section id="about" className="py-24 bg-bgLight">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center mb-16">
          <span className="text-darkAccent font-semibold tracking-wider uppercase text-sm mb-2">Discover</span>
          <h2 className="text-3xl md:text-4xl font-bold text-textPrimaryLight">About Me</h2>
          <div className="w-16 h-1 bg-lavender mt-4 rounded-full"></div>
        </div>

        <div className="flex flex-col md:flex-row gap-12 items-center justify-between">
          <div className="w-full md:w-1/3 flex justify-center">
            <div className="w-64 h-72 md:w-80 md:h-96 rounded-2xl bg-lavender/10 border border-borderLight shadow-lg overflow-hidden relative group">
               <div className="absolute inset-0 bg-gradient-to-tr from-lavender/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 pointer-events-none"></div>
               <img src="/about-profile.jpg" alt={name} className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-700" onError={(e) => { e.target.src = "https://via.placeholder.com/400x400/FAF9FF/8B5CF6?text=Profile" }} />
            </div>
          </div>
          
          <div className="w-full md:w-2/3 max-w-2xl">
            <h3 className="text-2xl font-semibold text-textPrimaryLight mb-6">
              A bit about my background
            </h3>
            <p className="text-textSecondaryLight text-lg leading-relaxed mb-8">
              {bio}
            </p>
            
            <div className="bg-white rounded-2xl p-6 border border-lavender/20 shadow-[0_4px_20px_rgba(139,92,246,0.05)] hover:shadow-[0_4px_25px_rgba(139,92,246,0.15)] transition-shadow duration-300">
              <h4 className="text-xl font-semibold text-textPrimaryLight mb-4 flex items-center">
                <span className="w-8 h-8 bg-lavender/10 text-lavender rounded-lg flex items-center justify-center mr-3">
                  🎓
                </span>
                Education
              </h4>
              <div className="pl-11">
                <h5 className="font-bold text-textPrimaryLight text-lg">{education.degree}</h5>
                <p className="text-textSecondaryLight mt-1">{education.institution}</p>
                <p className="text-darkAccent font-medium mt-2 text-sm">{education.period}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

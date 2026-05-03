import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { Mail, Send } from 'lucide-react';

const Github = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
    <path d="M9 18c-4.51 2-5-2-7-2"/>
  </svg>
);

const Linkedin = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect width="4" height="12" x="2" y="9"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const Contact = () => {
  const { email, github, linkedin } = portfolioData.personal;

  return (
    <section id="contact" className="py-24 bg-bgLight">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center mb-16">
          <span className="text-darkAccent font-semibold tracking-wider uppercase text-sm mb-2">Get in touch</span>
          <h2 className="text-3xl md:text-4xl font-bold text-textPrimaryLight">Contact Me</h2>
          <div className="w-16 h-1 bg-lavender mt-4 rounded-full"></div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="w-full lg:w-1/3 space-y-8">
            <h3 className="text-2xl font-bold text-textPrimaryLight mb-6">Let's connect</h3>
            <p className="text-textSecondaryLight mb-8 leading-relaxed">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
            </p>
            
            <div className="space-y-6">
              <a href={`mailto:${email}`} className="flex items-center p-4 bg-white border border-borderLight rounded-xl hover:border-lavender hover:shadow-[0_4px_20px_rgba(139,92,246,0.15)] hover:-translate-y-1 transition-all duration-300 group">
                <div className="w-12 h-12 bg-lavender/10 rounded-full flex items-center justify-center mr-4 group-hover:bg-lavender group-hover:text-white text-lavender transition-colors duration-300">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-textSecondaryLight mb-1">Email</h4>
                  <p className="font-medium text-textPrimaryLight text-sm">{email}</p>
                </div>
              </a>
              
              <a href={linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center p-4 bg-white border border-borderLight rounded-xl hover:border-lavender hover:shadow-[0_4px_20px_rgba(139,92,246,0.15)] hover:-translate-y-1 transition-all duration-300 group">
                <div className="w-12 h-12 bg-lavender/10 rounded-full flex items-center justify-center mr-4 group-hover:bg-lavender group-hover:text-white text-lavender transition-colors duration-300">
                  <Linkedin size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-textSecondaryLight mb-1">LinkedIn</h4>
                  <p className="font-medium text-textPrimaryLight text-sm">Connect with me</p>
                </div>
              </a>
              
              <a href={github} target="_blank" rel="noopener noreferrer" className="flex items-center p-4 bg-white border border-borderLight rounded-xl hover:border-lavender hover:shadow-[0_4px_20px_rgba(139,92,246,0.15)] hover:-translate-y-1 transition-all duration-300 group">
                <div className="w-12 h-12 bg-lavender/10 rounded-full flex items-center justify-center mr-4 group-hover:bg-lavender group-hover:text-white text-lavender transition-colors duration-300">
                  <Github size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-textSecondaryLight mb-1">GitHub</h4>
                  <p className="font-medium text-textPrimaryLight text-sm">View my repos</p>
                </div>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="w-full lg:w-2/3">
            <form className="bg-white p-8 rounded-2xl border border-lavender/20 shadow-sm" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-textSecondaryLight mb-2">Your Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full px-4 py-3 rounded-xl bg-bgLight border border-borderLight focus:outline-none focus:border-lavender focus:ring-2 focus:ring-lavender/30 transition-all duration-300 text-textPrimaryLight"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-textSecondaryLight mb-2">Your Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full px-4 py-3 rounded-xl bg-bgLight border border-borderLight focus:outline-none focus:border-lavender focus:ring-2 focus:ring-lavender/30 transition-all duration-300 text-textPrimaryLight"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-semibold text-textSecondaryLight mb-2">Your Message</label>
                <textarea 
                  id="message" 
                  rows="5" 
                  className="w-full px-4 py-3 rounded-xl bg-bgLight border border-borderLight focus:outline-none focus:border-lavender focus:ring-2 focus:ring-lavender/30 transition-all duration-300 text-textPrimaryLight resize-none"
                  placeholder="Hello Mohit, I would like to talk about..."
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="w-full py-4 bg-lavender text-white font-semibold rounded-xl shadow-lg hover:shadow-[0_8px_25px_rgba(139,92,246,0.4)] hover:bg-darkAccent hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
              >
                Send Message <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

import React from 'react';
import { portfolioData } from '../data/portfolioData';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { name } = portfolioData.personal;

  return (
    <footer className="bg-bgDark py-8 border-t border-borderDark">
      <div className="container mx-auto px-6 text-center">
        <p className="text-textSecondaryDark text-sm">
          &copy; {currentYear} {name}. Built with React & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

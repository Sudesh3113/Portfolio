import React from 'react';

interface FooterProps {
  profileName: string;
}

const Footer: React.FC<FooterProps> = ({ profileName }) => (
  <footer className="py-8 px-4 border-t border-slate-800 relative z-10">
    <div className="max-w-7xl mx-auto text-center">
      <p className="text-slate-400">© 2024 {profileName}. Built with React, TypeScript & Tailwind CSS</p>
    </div>
  </footer>
);

export default Footer;

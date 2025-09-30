import React from 'react';

interface HeaderProps {
  profileName: string;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  scrollToSection: (id: string) => void;
}

const Header: React.FC<HeaderProps> = ({ profileName, mobileMenuOpen, setMobileMenuOpen, scrollToSection }) => (
  <nav className="fixed top-0 left-0 right-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-16">
        <div className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
          {profileName}
        </div>
        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollToSection('home')} className="hover:text-cyan-400 transition-colors">Home</button>
          <button onClick={() => scrollToSection('about')} className="hover:text-cyan-400 transition-colors">About</button>
          <button onClick={() => scrollToSection('skills')} className="hover:text-cyan-400 transition-colors">Skills</button>
          <button onClick={() => scrollToSection('projects')} className="hover:text-cyan-400 transition-colors">Projects</button>
          <button onClick={() => scrollToSection('contact')} className="hover:text-cyan-400 transition-colors">Contact</button>
        </div>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden">
          {mobileMenuOpen ? 'X' : 'Menu'}
        </button>
      </div>
    </div>
    {mobileMenuOpen && (
      <div className="md:hidden bg-slate-900 border-t border-slate-800">
        <div className="px-4 py-4 space-y-3">
          <button onClick={() => scrollToSection('home')} className="block w-full text-left px-4 py-2 hover:bg-slate-800 rounded-lg transition-colors">Home</button>
          <button onClick={() => scrollToSection('about')} className="block w-full text-left px-4 py-2 hover:bg-slate-800 rounded-lg transition-colors">About</button>
          <button onClick={() => scrollToSection('skills')} className="block w-full text-left px-4 py-2 hover:bg-slate-800 rounded-lg transition-colors">Skills</button>
          <button onClick={() => scrollToSection('projects')} className="block w-full text-left px-4 py-2 hover:bg-slate-800 rounded-lg transition-colors">Projects</button>
          <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-4 py-2 hover:bg-slate-800 rounded-lg transition-colors">Contact</button>
        </div>
      </div>
    )}
  </nav>
);

export default Header;

import { useState } from 'react';
import { FiMenu, FiX, FiActivity } from 'react-icons/fi';
import { scrollToSection } from '../utils/smoothScroll';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "MISSION", target: "#hero" },
    { name: "ABOUT", target: "#about" },
    { name: "SKILLS", target: "#skills" },
    { name: "PROJECTS", target: "#projects" },
    { name: "RECORDS", target: "#achievements" },
    { name: "TIMELINE", target: "#experience" },
    { name: "PROFILES", target: "#profiles" },
    { name: "CERTS", target: "#certifications" },
    { name: "CONTACT", target: "#contact" }
  ];

  const handleScroll = (e, target) => {
    e.preventDefault();
    setIsOpen(false);
    scrollToSection(target);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-30 font-mono select-none">
      <div className="absolute inset-0 bg-cyber-bg/40 backdrop-blur-md border-b border-cyber-cyan/10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <FiActivity className="w-5 h-5 text-cyber-cyan animate-pulse" />
            <a href="#hero" className="font-bold text-cyber-cyan tracking-[0.2em] text-sm md:text-base">
              ST_COMMAND // <span className="text-white">PORTFOLIO</span>
            </a>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-8">
            <div className="flex space-x-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.target}
                  onClick={(e) => handleScroll(e, link.target)}
                  className="text-cyber-muted hover:text-cyber-cyan text-xs tracking-widest transition-colors py-2 relative group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-cyber-cyan group-hover:w-full transition-all duration-300"></span>
                </a>
              ))}
            </div>
            
            {/* Status indicator */}
            <div className="flex items-center space-x-2 px-3 py-1 bg-cyber-cyan/10 border border-cyber-cyan/30 rounded text-[10px] text-cyber-cyan">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
              <span>SYS_STATUS: ONLINE</span>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-cyber-cyan hover:text-white p-2"
            >
              {isOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden relative">
          <div className="absolute inset-0 bg-cyber-bg/95 backdrop-blur-lg border-b border-cyber-cyan/20"></div>
          <div className="relative px-2 pt-2 pb-4 space-y-1 sm:px-3 flex flex-col items-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.target}
                onClick={(e) => handleScroll(e, link.target)}
                className="text-cyber-muted hover:text-cyber-cyan block px-3 py-3 text-sm tracking-widest w-full text-center"
              >
                {link.name}
              </a>
            ))}
            <div className="flex items-center space-x-2 px-3 py-1.5 mt-3 bg-cyber-cyan/10 border border-cyber-cyan/30 rounded text-[10px] text-cyber-cyan">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
              <span>SYS_STATUS: ACTIVE</span>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

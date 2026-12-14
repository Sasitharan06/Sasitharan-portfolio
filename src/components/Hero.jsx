import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiDownload, FiMail, FiCompass, FiEye } from 'react-icons/fi';
import { scrollToSection } from '../utils/smoothScroll';

export default function Hero() {
  const roles = [
    "Machine Learning Enthusiast",
    "Full Stack Developer",
    "Problem Solver"
  ];
  
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [roles.length]);

  const handleScroll = (e, target) => {
    e.preventDefault();
    scrollToSection(target);
  };

  const playHologramSpeech = () => {
    window.speechSynthesis.cancel();
    const text = "Hello, I'm Sasi Tharan, an AI and Data Science student. Let me show you my projects.";
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find(v => v.lang.startsWith('en') && v.name.includes('Google')) || voices.find(v => v.lang.startsWith('en')) || voices[0];
    if (voice) utterance.voice = voice;
    utterance.rate = 1.05;
    utterance.pitch = 0.9; // Cyber/AI theme tone
    window.speechSynthesis.speak(utterance);
  };

  const stopHologramSpeech = () => {
    window.speechSynthesis.cancel();
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Scanline and dark overlay */}
      <div className="absolute inset-0 scanlines opacity-5 pointer-events-none z-10"></div>
      
      {/* HUD status overlays on screen corners */}
      <div className="hidden md:block absolute top-24 left-8 font-mono text-[10px] text-cyber-cyan/40 select-none z-10 space-y-1">
        <div>SYS_LATITUDE: 11.0168° N</div>
        <div>SYS_LONGITUDE: 76.9558° E</div>
        <div>DEPT: AI_DATA_SCIENCE</div>
      </div>
      <div className="hidden md:block absolute top-24 right-8 font-mono text-[10px] text-cyber-purple/40 text-right select-none z-10 space-y-1">
        <div>SYS_GRID_INDEX: CE-4401</div>
        <div>CORE_TEMP: 34.2°C</div>
        <div>UPLINK_STRENGTH: 99.8%</div>
      </div>

      <div className="max-w-5xl mx-auto px-4 text-center z-10 font-mono relative mt-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-4"
        >
          {/* Greeting Tag */}
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-cyber-cyan/10 border border-cyber-cyan/30 rounded-full text-xs text-cyber-cyan shadow-neon-cyan/20">
            <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-pulse"></span>
            <span className="tracking-[0.2em] font-semibold text-[10px]">AI COMMAND CENTER UPLINK ACTIVE</span>
          </div>

          {/* Main Name */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold font-orbitron tracking-wider text-white select-none mt-4">
            Sasi Tharan
          </h1>

          {/* Tagline */}
          <div className="text-sm sm:text-lg text-cyber-cyan/80 tracking-widest font-semibold font-orbitron h-8 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.span
                key={roleIndex}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5 }}
                className="hologram-text"
              >
                {roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Description */}
          <p className="max-w-md mx-auto text-xs sm:text-sm text-cyber-muted tracking-wide leading-relaxed font-sans mt-4">
            Building intelligent, data-driven systems and responsive full stack platforms to tackle real-world engineering challenges.
          </p>

          {/* Call to Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 flex-wrap">
            <a
              href="#about"
              onClick={(e) => handleScroll(e, '#about')}
              className="w-full sm:w-auto px-5 py-3 border border-cyber-cyan/60 bg-cyber-cyan/10 hover:bg-cyber-cyan/30 text-cyber-cyan hover:text-white transition-all duration-300 font-bold tracking-widest text-xs cyber-corner flex items-center justify-center space-x-2 shadow-neon-cyan/25 cursor-pointer"
            >
              <FiCompass className="w-4 h-4" />
              <span>EXPLORE MISSION</span>
            </a>
            
            <a
              href="https://drive.google.com/file/d/1ylR0udsgijIjWR5iqZxIjB3KSBy0wA6r/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-5 py-3 border border-cyber-purple/60 bg-cyber-purple/5 hover:bg-cyber-purple/20 text-cyber-purple hover:text-white transition-all duration-300 font-bold tracking-widest text-xs cyber-corner flex items-center justify-center space-x-2 shadow-neon-purple/10 cursor-pointer"
            >
              <FiEye className="w-4 h-4" />
              <span>VIEW RESUME</span>
            </a>
            
            <a
              href="https://drive.google.com/uc?export=download&id=1ylR0udsgijIjWR5iqZxIjB3KSBy0wA6r"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-5 py-3 border border-cyber-purple/60 bg-cyber-purple/10 hover:bg-cyber-purple/30 text-cyber-purple hover:text-white transition-all duration-300 font-bold tracking-widest text-xs cyber-corner flex items-center justify-center space-x-2 shadow-neon-purple/25 cursor-pointer"
            >
              <FiDownload className="w-4 h-4" />
              <span>DOWNLOAD RESUME</span>
            </a>

            <a
              href="#contact"
              onClick={(e) => handleScroll(e, '#contact')}
              className="w-full sm:w-auto px-5 py-3 border border-cyber-pink/60 bg-cyber-pink/10 hover:bg-cyber-pink/30 text-cyber-pink hover:text-white transition-all duration-300 font-bold tracking-widest text-xs cyber-corner flex items-center justify-center space-x-2 shadow-neon-pink/25 cursor-pointer"
            >
              <FiMail className="w-4 h-4" />
              <span>CONTACT ME</span>
            </a>
          </div>

          {/* Digital Twin AI Avatar HUD Panel */}
          <div className="max-w-md mx-auto mt-10 glass-panel border border-cyber-cyan/20 rounded-lg p-5 relative overflow-hidden shadow-[0_0_15px_rgba(0,240,255,0.1)] group select-none">
            <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-cyber-cyan animate-ping m-4 rounded-full"></div>
            <div className="flex items-center space-x-5">
              {/* Holographic Signal Circle */}
              <div className="w-16 h-16 rounded-full border border-cyber-cyan/40 bg-slate-950/80 flex items-center justify-center relative overflow-hidden shrink-0">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyber-cyan/25 to-transparent w-full h-[40%] animate-[bounce_3s_infinite] pointer-events-none"></div>
                <div className="flex items-end justify-center space-x-[2px] h-6 w-8 pb-1">
                  <div className="w-[2.5px] bg-cyber-cyan animate-[pulse_0.7s_infinite] h-3"></div>
                  <div className="w-[2.5px] bg-cyber-cyan animate-[pulse_1.1s_infinite] h-6"></div>
                  <div className="w-[2.5px] bg-cyber-cyan animate-[pulse_0.8s_infinite] h-4"></div>
                  <div className="w-[2.5px] bg-cyber-cyan animate-[pulse_1.3s_infinite] h-5"></div>
                  <div className="w-[2.5px] bg-cyber-cyan animate-[pulse_0.9s_infinite] h-2"></div>
                </div>
              </div>
              <div className="text-left font-mono flex-1">
                <span className="text-[9px] text-cyber-muted tracking-widest block uppercase">SYS_TWIN_HUD // ONLINE</span>
                <h4 className="text-xs font-bold text-white font-orbitron uppercase tracking-wider">Sasi Hologram Twin v2.0</h4>
                <p className="text-[10px] text-cyber-cyan mt-1.5 leading-normal italic font-semibold">
                  "Hello, I'm Sasi Tharan, an AI & Data Science student. Let me show you my projects."
                </p>
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <button
                onClick={playHologramSpeech}
                className="flex-1 py-2 border border-cyber-cyan/40 hover:border-cyber-cyan bg-cyber-cyan/5 hover:bg-cyber-cyan/15 text-cyber-cyan font-bold tracking-widest text-[9px] uppercase transition-all rounded cursor-pointer"
              >
                ► PLAY HUD INTRO (TTS)
              </button>
              <button
                onClick={stopHologramSpeech}
                className="px-4 py-2 border border-cyber-pink/40 hover:border-cyber-pink bg-cyber-pink/5 hover:bg-cyber-pink/15 text-cyber-pink font-bold tracking-widest text-[9px] uppercase transition-all rounded cursor-pointer"
              >
                ■ STOP
              </button>
            </div>
          </div>

        </motion.div>
      </div>

      {/* Decorative frame line at the bottom */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] max-w-7xl h-[1px] bg-gradient-to-r from-transparent via-cyber-cyan/30 to-transparent"></div>
    </section>
  );
}

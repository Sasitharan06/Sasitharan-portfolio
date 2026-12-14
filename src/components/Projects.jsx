import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiTerminal } from 'react-icons/fi';

const projects = [
  {
    id: 1,
    title: "StepIn Lab",
    subtitle: "AI-powered 3D workspace for 3D asset generation and spatial analysis.",
    tech: ["React.js", "Three.js", "Python", "FastAPI"],
    features: [
      "Automated mesh reconstruction & texture synthesis",
      "Real-time 3D viewport rendering",
      "Interactive model annotation & depth visualization",
      "3D format conversion tools"
    ],
    github: "https://github.com/Sasitharan06",
    demo: "",
    image: "/innovaid.png",
    accent: "#00f0ff",
    specName: "SYS_STEPIN_LAB",
    period: "AUG 2026"
  },
  {
    id: 2,
    title: "AI Research Hub",
    subtitle: "Full-stack research assistant for automated academic literature analysis.",
    tech: ["React.js", "Node.js", "Express", "MongoDB", "Gemini API"],
    features: [
      "RAG pipeline with automated PDF parsing",
      "Document indexing & semantic search",
      "AI-powered summarization & citation support",
      "Comparative literature analysis & benchmark matrix"
    ],
    github: "https://github.com/Sasitharan06",
    demo: "",
    image: "/waste_segregation.png",
    accent: "#9d00ff",
    specName: "SYS_AI_RESEARCH",
    period: "JUN 2026"
  },
  {
    id: 3,
    title: "English Learning Web App",
    subtitle: "Interactive platform for speaking, reading, listening, and communication skills.",
    tech: ["React", "Tailwind CSS", "Web Speech API", "Express"],
    features: [
      "Intuitive learning modules & quizzes",
      "Vocabulary exercises & real-time practice sessions",
      "Clean, responsive, distraction-free UI",
      "Accessible English proficiency tracking"
    ],
    github: "",
    demo: "https://leaning-english-easy.onrender.com/",
    image: "/english_learning.png",
    accent: "#00ffcc",
    specName: "SYS_LANG_PRACTICE",
    period: "APR 2026"
  },
  {
    id: 4,
    title: "Live Face Attendance Tracking System",
    subtitle: "Real-time AI-powered multi-user attendance management & spoof detection.",
    tech: ["Python", "OpenCV", "Face Recognition", "SQLite"],
    features: [
      "Facial detection & multi-user recognition",
      "Spoof detection & automatic attendance logging",
      "User-friendly GUI interface",
      "Timestamped attendance reports & analytics"
    ],
    github: "https://github.com/sasitharan140806/facerecoginition",
    demo: "",
    image: "/face_attendance.png",
    accent: "#ff007f",
    specName: "SYS_FACIAL_RECOG",
    period: "APR 2025"
  }
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(projects[0]);

  return (
    <section id="projects" className="py-20 relative overflow-hidden flex items-center justify-center min-h-screen">
      <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none"></div>

      <div className="max-w-6xl w-full mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 font-mono">
          <span className="text-cyber-cyan text-xs tracking-[0.3em] font-semibold block mb-2">&gt; MISSION_DATABASE_</span>
          <h2 className="text-3xl md:text-5xl font-bold font-orbitron tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-white via-cyber-cyan to-cyber-purple">
            PROJECT_DASHBOARD
          </h2>
          <div className="w-24 h-[2px] bg-cyber-cyan mx-auto mt-4 shadow-neon-cyan"></div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Projects Left List (Holographic Cards) */}
          <div className="lg:col-span-6 space-y-4 font-mono">
            <span className="text-[10px] text-cyber-muted tracking-wider block">PROJECT_INDEX:</span>
            {projects.map((proj, idx) => {
              const isSelected = selectedProject.id === proj.id;
              return (
                <motion.div
                  key={proj.id}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setSelectedProject(proj)}
                  className={`cursor-pointer p-4 border transition-all duration-300 relative rounded-lg group ${
                    isSelected 
                      ? 'border-cyber-cyan bg-cyber-cyan/5 shadow-neon-cyan/20' 
                      : 'border-slate-800 bg-slate-950/30 hover:border-slate-700'
                  }`}
                  style={{
                    borderColor: isSelected ? proj.accent : undefined,
                    boxShadow: isSelected ? `0 0 15px ${proj.accent}30` : undefined
                  }}
                >
                  {/* Top tag */}
                  <div className="flex justify-between items-center text-[9px] mb-2">
                    <span style={{ color: proj.accent }}>{proj.specName}</span>
                    <span className="text-cyber-muted uppercase font-bold">{proj.period || 'VER_2.4.0'}</span>
                  </div>

                  <h3 className="text-base font-bold text-white font-orbitron">{proj.title}</h3>
                  <p className="text-xs text-cyber-muted mt-1">{proj.subtitle}</p>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {proj.tech.slice(0, 3).map((t, i) => (
                      <span key={i} className="text-[9px] px-1.5 py-0.5 bg-slate-900 border border-slate-800 text-slate-300 rounded">
                        {t}
                      </span>
                    ))}
                    {proj.tech.length > 3 && (
                      <span className="text-[9px] px-1.5 py-0.5 text-cyber-muted">+ {proj.tech.length - 3} more</span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Project Details Panel (Mission Spec Screen) */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 font-mono"
          >
            <div className="glass-panel cyber-corner p-6 h-full flex flex-col justify-between relative min-h-[400px]">
              {/* Scanline grid inside details */}
              <div className="absolute inset-0 scanlines opacity-5 pointer-events-none"></div>

              <div>
                {/* Header specs */}
                <div className="flex justify-between items-center border-b border-slate-800 pb-3 mb-6">
                  <div className="flex items-center space-x-2 text-cyber-cyan">
                    <FiTerminal className="w-4 h-4" style={{ color: selectedProject.accent }} />
                    <span className="text-xs font-bold uppercase tracking-widest">MISSION_SPECS // {selectedProject.specName}</span>
                  </div>
                  <span className="text-[9px] px-2 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded">
                    COMPILE_OK
                  </span>
                </div>

                {/* Cyber Screenshot Container */}
                <div className="relative border border-slate-800 bg-slate-950 rounded-lg flex items-center justify-center h-44 overflow-hidden mb-6 group">
                  {/* Glowing Laser Scanline Overlay */}
                  <div 
                    className="absolute top-0 left-0 w-full h-[2px] opacity-75 shadow-[0_0_8px_currentColor] animate-[bounce_4s_infinite] pointer-events-none z-20"
                    style={{ backgroundColor: selectedProject.accent, color: selectedProject.accent }}
                  ></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none z-10"></div>
                  
                  {/* Showcase Image */}
                  <img 
                    src={selectedProject.image} 
                    alt={selectedProject.title} 
                    className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500"
                  />
                  
                  {/* Cyber grid pattern overlay */}
                  <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none z-10"></div>
                </div>

                {/* Description */}
                <h3 className="text-lg font-orbitron font-bold text-white mb-2">{selectedProject.title}</h3>
                <p className="text-xs text-cyber-muted leading-relaxed mb-6">{selectedProject.subtitle}</p>

                {/* Features */}
                <div className="space-y-2 mb-6">
                  <span className="text-[10px] text-cyber-muted block">INTEGRATED_FUNCTIONS:</span>
                  {selectedProject.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center space-x-2 text-xs">
                      <span className="text-emerald-400 font-bold">✓</span>
                      <span className="text-slate-300">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Tech specifications */}
                <div className="space-y-2 mb-8">
                  <span className="text-[10px] text-cyber-muted block">TECH_STACK:</span>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((t, idx) => (
                      <span 
                        key={idx} 
                        className="text-[10px] px-2 py-0.5 bg-slate-900 border border-slate-800 text-white rounded"
                        style={{ borderColor: selectedProject.accent + '30' }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-4 pt-4 border-t border-slate-900">
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white text-xs font-bold tracking-widest text-center flex items-center justify-center space-x-2 rounded transition-colors"
                  >
                    <FiGithub className="w-4 h-4" />
                    <span>REPOSITORY</span>
                  </a>
                )}
                {selectedProject.demo && (
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 px-4 py-2.5 text-white text-xs font-bold tracking-widest text-center flex items-center justify-center space-x-2 rounded transition-all duration-300"
                    style={{
                      backgroundColor: selectedProject.accent + '20',
                      border: `1px solid ${selectedProject.accent}`,
                      boxShadow: `0 0 10px ${selectedProject.accent}30`
                    }}
                  >
                    <FiExternalLink className="w-4 h-4" />
                    <span>LIVE_SYS</span>
                  </a>
                )}
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

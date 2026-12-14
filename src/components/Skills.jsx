import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCpu, FiGlobe, FiServer, FiSettings, FiActivity } from 'react-icons/fi';

const categories = [
  {
    id: "programming",
    name: "Programming",
    icon: FiActivity,
    color: "#9d00ff", // purple
    skills: ["C", "C++", "Python", "Java", "JavaScript", "MySQL", "DSA", "DBMS"]
  },
  {
    id: "web",
    name: "Frontend & Backend",
    icon: FiGlobe,
    color: "#ff007f", // pink
    skills: ["React", "HTML", "Next.js", "Node.js", "Express.js", "FastAPI"]
  },
  {
    id: "libraries",
    name: "AI & Libraries",
    icon: FiCpu,
    color: "#00f0ff", // cyan
    skills: ["Pandas", "NumPy", "Matplotlib", "TensorFlow"]
  },
  {
    id: "tools",
    name: "Tools & Cloud",
    icon: FiSettings,
    color: "#00ffcc", // green/teal
    skills: ["Git", "GitHub", "VS Code", "Netlify", "Kaggle", "Google Colab", "Power BI", "Canva", "AWS", "Render"]
  },
  {
    id: "soft",
    name: "Core & Soft Skills",
    icon: FiServer,
    color: "#0072ff", // blue
    skills: ["REST APIs", "Authentication", "System Design", "Problem Solving", "Communication", "Team Worker"]
  }
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [selectedSkill, setSelectedSkill] = useState(null);

  // Reset selected skill when category changes
  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setSelectedSkill(null);
  };

  return (
    <section id="skills" className="py-20 relative overflow-hidden flex items-center justify-center min-h-screen">
      <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none"></div>

      <div className="max-w-6xl w-full mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 font-mono">
          <span className="text-cyber-cyan text-xs tracking-[0.3em] font-semibold block mb-2">&gt; COGNITIVE_RESOURCES_</span>
          <h2 className="text-3xl md:text-5xl font-bold font-orbitron tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-white via-cyber-cyan to-cyber-purple">
            SKILL_PLANETARY_SYSTEM
          </h2>
          <div className="w-24 h-[2px] bg-cyber-cyan mx-auto mt-4 shadow-neon-cyan"></div>
        </div>

        {/* Orbit Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left panel: Category selector */}
          <div className="lg:col-span-4 space-y-3 font-mono">
            <span className="text-[10px] text-cyber-muted tracking-wider block mb-2">SELECT CORE SECTOR:</span>
            {categories.map((cat, idx) => {
              const Icon = cat.icon;
              const isSelected = activeCategory.id === cat.id;
              return (
                <motion.button
                  key={cat.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => handleCategoryChange(cat)}
                  className={`w-full text-left px-4 py-3 flex items-center justify-between border transition-all duration-300 rounded cyber-corner-sm cursor-pointer ${
                    isSelected 
                      ? 'bg-gradient-to-r from-cyber-cyan/10 to-cyber-purple/10 border-cyber-cyan text-white shadow-neon-cyan/20' 
                      : 'border-slate-800 bg-slate-950/40 text-cyber-muted hover:border-slate-700 hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon style={{ color: cat.color }} className="w-4 h-4" />
                    <span className="text-xs font-semibold tracking-widest">{cat.name}</span>
                  </div>
                  <span className="text-[9px] text-cyber-muted opacity-60">
                    {isSelected ? 'ACTIVE' : 'READY'}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Right panel: The orbiting Canvas Simulator */}
          <div className="lg:col-span-8 flex items-center justify-center min-h-[350px] md:min-h-[450px] relative border border-slate-800 bg-slate-950/40 rounded-lg p-8 overflow-hidden glass-panel">
            
            {/* Ambient Core glow */}
            <div 
              className="absolute w-72 h-72 rounded-full blur-[100px] opacity-15 pointer-events-none transition-all duration-1000"
              style={{ backgroundColor: activeCategory.color }}
            ></div>

            {/* Orbit paths */}
            <div className="absolute w-[240px] h-[240px] md:w-[320px] md:h-[320px] rounded-full border border-dashed border-slate-800 pointer-events-none"></div>
            <div className="absolute w-[140px] h-[140px] md:w-[180px] md:h-[180px] rounded-full border border-slate-900 pointer-events-none"></div>

            {/* Central core */}
            <div className="relative z-10 flex flex-col items-center justify-center">
              <motion.div 
                animate={{ 
                  scale: [1, 1.05, 1],
                  boxShadow: [
                    `0 0 20px ${activeCategory.color}40`,
                    `0 0 35px ${activeCategory.color}80`,
                    `0 0 20px ${activeCategory.color}40`
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="w-20 h-20 md:w-24 md:h-24 rounded-full border flex flex-col items-center justify-center font-mono select-none p-2 text-center"
                style={{ borderColor: activeCategory.color, backgroundColor: "#020205" }}
              >
                {selectedSkill ? (
                  <>
                    <span className="text-[8px] text-cyber-cyan uppercase tracking-widest">ACTIVE_NODE</span>
                    <span className="text-[10px] font-bold text-white uppercase tracking-tight truncate w-full">{selectedSkill}</span>
                    <span className="text-[8px] text-emerald-400 mt-1">✓ READY</span>
                  </>
                ) : (
                  <>
                    <span className="text-[9px] text-cyber-muted">AI_CORE</span>
                    <span className="text-[9px] font-bold text-white uppercase tracking-wider">{activeCategory.id}</span>
                  </>
                )}
              </motion.div>
            </div>

            {/* Planet skills orbiting */}
            <AnimatePresence mode="wait">
              <div className="absolute inset-0 z-0 flex items-center justify-center">
                {activeCategory.skills.map((skill, index) => {
                  const numSkills = activeCategory.skills.length;
                  const angle = (index / numSkills) * Math.PI * 2;
                  
                  // Orbit animation configuration
                  return (
                    <motion.div
                      key={`${activeCategory.id}-${skill}`}
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.5 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="absolute font-mono"
                    >
                      <motion.div
                        animate={{
                          rotate: [0, 360]
                        }}
                        transition={{
                          duration: 20 + index * 4,
                          repeat: Infinity,
                          ease: "linear"
                        }}
                        className="w-[200px] h-[200px] md:w-[280px] md:h-[280px] flex items-start justify-center pointer-events-none"
                        style={{ transform: `rotate(${angle}rad)` }}
                      >
                        <motion.div
                          onClick={() => setSelectedSkill(skill)}
                          whileHover={{ scale: 1.2, brightness: 1.2 }}
                          className="w-16 h-8 md:w-20 md:h-8 border bg-[#020205] text-[10px] md:text-xs flex items-center justify-center text-white pointer-events-auto cursor-pointer rounded shadow-glass font-bold tracking-wider hover:text-white transition-all select-none"
                          style={{ 
                            borderColor: activeCategory.color,
                            boxShadow: `0 0 10px ${activeCategory.color}30`
                          }}
                        >
                          {skill}
                        </motion.div>
                      </motion.div>
                    </motion.div>
                  );
                })}
              </div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}

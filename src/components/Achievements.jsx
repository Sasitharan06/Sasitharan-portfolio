import { motion } from 'framer-motion';
import { FiHexagon } from 'react-icons/fi';

const achievements = [
  {
    value: "RANK #1",
    label: "SkillRack College Topper",
    detail: "Secured Rank 1 on SkillRack among students at Sri Eshwar College of Engineering",
    color: "#00f0ff"
  },
  {
    value: "TOP",
    label: "Highest HSC Cut-off (2024)",
    detail: "Achieved Highest HSC Cut-off (2024) at Thiagarajar Model Higher Secondary School",
    color: "#e2e8f0"
  },
  {
    value: "1st",
    label: "Hackathon Winner",
    detail: "Won 1 Hackathon among 4+ national-level hackathon participations",
    color: "#00ffcc"
  },
  {
    value: "2x",
    label: "Hackathon Finalist",
    detail: "Secured Finalist positions in 2 Hackathons at the national level",
    color: "#ff007f"
  },
  {
    value: "440+",
    label: "LeetCode Solved",
    detail: "Contest Rating: 1798 | Data structures & algorithms optimization",
    color: "#ffa116"
  },
  {
    value: "1350+",
    label: "SkillRack Solved",
    detail: "405 Bronzes & 7+ certificates in competitive programming",
    color: "#9d00ff"
  }
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 relative overflow-hidden flex items-center justify-center min-h-screen">
      <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none"></div>

      <div className="max-w-6xl w-full mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 font-mono">
          <span className="text-cyber-cyan text-xs tracking-[0.3em] font-semibold block mb-2">&gt; SYSTEM_MILESTONES_</span>
          <h2 className="text-3xl md:text-5xl font-bold font-orbitron tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-white via-cyber-cyan to-cyber-purple">
            ACHIEVEMENT_CRYSTALS
          </h2>
          <div className="w-24 h-[2px] bg-cyber-cyan mx-auto mt-4 shadow-neon-cyan"></div>
        </div>

        {/* Crystals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-mono">
          {achievements.map((ach, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ 
                y: -8,
                transition: { duration: 0.2 }
              }}
              className="glass-panel cyber-corner p-6 relative flex flex-col justify-between group cursor-pointer"
              style={{
                borderColor: ach.color + '20'
              }}
            >
              {/* Corner tech line decoration */}
              <div 
                className="absolute top-0 right-0 w-8 h-[2px] transition-all duration-300 group-hover:w-16"
                style={{ backgroundColor: ach.color }}
              ></div>
              <div 
                className="absolute top-0 right-0 h-8 w-[2px] transition-all duration-300 group-hover:h-16"
                style={{ backgroundColor: ach.color }}
              ></div>

              <div className="space-y-4">
                {/* Icon/Category indicator */}
                <div className="flex justify-between items-start">
                  <FiHexagon 
                    className="w-8 h-8 transition-transform duration-500 group-hover:rotate-90"
                    style={{ color: ach.color }} 
                  />
                  <span className="text-[9px] text-cyber-muted tracking-wider uppercase font-semibold">RECORD_ID_{100 + idx}</span>
                </div>

                {/* Big Metric Value */}
                <h3 
                  className="text-4xl font-extrabold font-orbitron tracking-wider mt-2 group-hover:scale-105 transition-transform duration-300"
                  style={{ 
                    color: ach.color,
                    textShadow: `0 0 10px ${ach.color}40`
                  }}
                >
                  {ach.value}
                </h3>

                {/* Information */}
                <div>
                  <h4 className="text-sm font-semibold text-white tracking-wide">{ach.label}</h4>
                  <p className="text-[11px] text-cyber-muted mt-1 leading-relaxed">{ach.detail}</p>
                </div>
              </div>

              {/* Bottom active node */}
              <div className="mt-6 pt-3 border-t border-slate-900 flex justify-between items-center text-[8px] text-cyber-muted">
                <span>RELIABILITY_SCORE: 100%</span>
                <span className="flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  <span>SYNCED</span>
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

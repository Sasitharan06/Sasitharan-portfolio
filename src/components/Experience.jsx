import { motion } from 'framer-motion';
import { FiCheckCircle, FiGrid } from 'react-icons/fi';

const experiences = [
  {
    role: "Gen AI on Cloud Intern",
    company: "Gen AI on Cloud",
    period: "Jun 2026",
    description: "Built a RAG-based Research paper analyzer using LangChain, LangGraph, CrewAI, and Gemma to enable intelligent research paper retrieval, summarization, citation generation, and context-aware question answering through an interactive Gradio interface.",
    learnings: [
      "LangChain & LangGraph - Multi-step RAG orchestration and agentic workflows",
      "CrewAI - Collaborative multi-agent research analysis pipelines",
      "Gemma - Context-aware LLM inference for paper summarization",
      "Gradio - Interactive web interface for Q&A and citation generation"
    ],
    certificate: "",
    accent: "#00f0ff"
  },
  {
    role: "MERN Stack Development Intern",
    company: "Infoziant",
    period: "Dec 2025",
    description: "Completed a MERN Stack Development Internship at Infoziant, gaining practical experience in full-stack web development. Constructed Online Movie Recommendations & Mobile Recharge web app using MongoDB, Express.js, React.js, and Node.js, implementing asset tracking, CRUD operations, and RESTful APIs. Built responsive user interfaces and integrated database management features.",
    learnings: [
      "React.js - Responsive user interfaces and component state management",
      "Node.js & Express.js - RESTful APIs and backend routing",
      "MongoDB - Database management, CRUD operations, and asset tracking",
      "Full-Stack Integration - Online Movie Recommendations & Mobile Recharge app"
    ],
    certificate: "https://drive.google.com/file/d/1ABIuQ7M1vF1tXtm5-PiF2XPEELnsF7Gz/view?usp=drive_link",
    accent: "#9d00ff"
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 relative overflow-hidden flex items-center justify-center min-h-screen">
      <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none"></div>

      <div className="max-w-4xl w-full mx-auto px-4 relative z-10 font-mono">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-cyber-cyan text-xs tracking-[0.3em] font-semibold block mb-2">&gt; CHRONO_LOGS_</span>
          <h2 className="text-3xl md:text-5xl font-bold font-orbitron tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-white via-cyber-cyan to-cyber-purple">
            EXPERIENCE_TIMELINE
          </h2>
          <div className="w-24 h-[2px] bg-cyber-cyan mx-auto mt-4 shadow-neon-cyan"></div>
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l-2 border-slate-800 ml-4 md:ml-12 pl-6 md:pl-10 space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Timeline Orbiter Node */}
              <div 
                className="absolute -left-[35px] md:-left-[51px] top-1.5 w-6 h-6 rounded-full bg-slate-950 border-2 flex items-center justify-center shadow-glass"
                style={{ borderColor: exp.accent }}
              >
                <div 
                  className="w-2.5 h-2.5 rounded-full animate-ping" 
                  style={{ backgroundColor: exp.accent }}
                ></div>
              </div>

              {/* HUD Experience Card */}
              <div className="glass-panel cyber-corner p-6 relative">
                {/* Tech Line accent */}
                <div className="absolute top-0 left-0 w-16 h-[2px]" style={{ backgroundColor: exp.accent }}></div>
                <div className="absolute top-0 left-0 h-16 w-[2px]" style={{ backgroundColor: exp.accent }}></div>

                {/* Role Header */}
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-3 border-b border-slate-900 pb-4 mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-white font-orbitron">{exp.role}</h3>
                    <p className="text-xs text-cyber-cyan mt-1">{exp.company}</p>
                  </div>
                  <div className="flex flex-col items-start md:items-end gap-2 shrink-0">
                    <span className="text-[10px] px-2 py-0.5 bg-slate-900 border border-slate-800 text-cyber-muted rounded">
                      {exp.period}
                    </span>
                    {exp.certificate && (
                      <a 
                        href={exp.certificate} 
                        target="_blank" 
                        rel="noreferrer"
                        className="text-[9px] px-2 py-0.5 border border-cyber-cyan/50 hover:border-cyber-cyan bg-cyber-cyan/5 hover:bg-cyber-cyan/15 text-cyber-cyan transition-all rounded font-mono uppercase tracking-widest cursor-pointer"
                      >
                        Verification Cert &gt;
                      </a>
                    )}
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-cyber-muted leading-relaxed mb-6 font-sans">
                  {exp.description}
                </p>

                {/* Key Learnings List */}
                <div className="space-y-3">
                  <h4 className="text-xs font-semibold text-white tracking-widest flex items-center space-x-2">
                    <FiGrid className="w-3.5 h-3.5 text-cyber-cyan" />
                    <span>ACQUIRED_SKILLS:</span>
                  </h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {exp.learnings.map((learn, index) => (
                      <div key={index} className="flex items-start space-x-2.5 text-xs text-slate-300">
                        <FiCheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span className="font-sans leading-tight">{learn}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

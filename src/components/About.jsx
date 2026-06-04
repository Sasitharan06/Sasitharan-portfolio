import React from 'react';
import { motion } from 'framer-motion';
import { FiCpu, FiAward, FiTarget, FiCodesandbox } from 'react-icons/fi';

export default function About() {
  const passions = [
    { title: "Artificial Intelligence", desc: "Modeling intelligent reasoning systems" },
    { title: "Machine Learning", desc: "Predictive analytics and deep learning architectures" },
    { title: "Full Stack Development", desc: "Designing robust, user-centric web applications" },
    { title: "Data Engineering", desc: "ETL pipelines, data structures, and relational design" },
    { title: "Computer Vision", desc: "Object recognition, face classification, and real-time streams" }
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden flex items-center justify-center min-h-screen">
      <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none"></div>

      <div className="max-w-6xl w-full mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 font-mono">
          <span className="text-cyber-cyan text-xs tracking-[0.3em] font-semibold block mb-2">&gt; COGNITIVE_PROFILE_</span>
          <h2 className="text-3xl md:text-5xl font-bold font-orbitron tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-white via-cyber-cyan to-cyber-purple">
            ABOUT OFFICER
          </h2>
          <div className="w-24 h-[2px] bg-cyber-cyan mx-auto mt-4 shadow-neon-cyan"></div>
        </div>

        {/* HUD Panels layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Panel 1: Education */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel cyber-corner p-6 font-mono relative flex flex-col justify-between"
          >
            <div className="space-y-6">
              <div className="flex items-center space-x-3 text-cyber-cyan border-b border-cyber-cyan/20 pb-3">
                <FiCpu className="w-5 h-5 text-cyber-cyan" />
                <h3 className="font-orbitron font-bold text-sm tracking-wider">SEC_01 // ACADEMICS</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <span className="text-[10px] text-cyber-muted block">DEGREE</span>
                  <span className="text-sm font-semibold text-white">B.Tech Artificial Intelligence &amp; Data Science</span>
                </div>
                <div>
                  <span className="text-[10px] text-cyber-muted block">INSTITUTION</span>
                  <span className="text-sm font-semibold text-white">Sri Eshwar College of Engineering</span>
                </div>
              </div>
            </div>
            
            <div className="mt-8 pt-4 border-t border-cyber-cyan/10 flex items-center justify-between bg-cyber-cyan/5 p-3 rounded">
              <div className="flex items-center space-x-2">
                <FiAward className="text-cyber-cyan w-5 h-5" />
                <span className="text-xs text-cyber-muted">ACADEMIC CGPA:</span>
              </div>
              <span className="text-lg font-bold text-cyber-cyan tracking-wider">8.14 / 10</span>
            </div>
          </motion.div>

          {/* Panel 2: Passion Core */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-panel-purple cyber-corner p-6 font-mono lg:col-span-1"
          >
            <div className="flex items-center space-x-3 text-cyber-purple border-b border-cyber-purple/20 pb-3 mb-6">
              <FiCodesandbox className="w-5 h-5 text-cyber-purple" />
              <h3 className="font-orbitron font-bold text-sm tracking-wider">SEC_02 // INTERESTS</h3>
            </div>
            
            <div className="space-y-4">
              {passions.map((passion, index) => (
                <div key={index} className="group relative pl-4 border-l-2 border-cyber-purple/30 hover:border-cyber-purple transition-colors">
                  <h4 className="text-xs font-semibold text-white group-hover:text-cyber-cyan transition-colors">{passion.title}</h4>
                  <p className="text-[10px] text-cyber-muted mt-0.5">{passion.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Panel 3: Career Mission Board */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass-panel cyber-corner p-6 font-mono flex flex-col justify-between"
          >
            <div className="space-y-6">
              <div className="flex items-center space-x-3 text-cyber-cyan border-b border-cyber-cyan/20 pb-3">
                <FiTarget className="w-5 h-5 text-cyber-cyan" />
                <h3 className="font-orbitron font-bold text-sm tracking-wider">SEC_03 // MISSION BOARD</h3>
              </div>
              
              <div className="space-y-4">
                <div className="bg-slate-950/80 border border-cyber-cyan/20 p-3.5 rounded text-xs leading-relaxed text-cyber-cyan">
                  <span className="text-[10px] text-cyber-muted block mb-1">CURRENT_MISSION:</span>
                  <span className="font-orbitron font-bold text-sm text-white tracking-wide">BECOME ML ENGINEER</span>
                </div>

                <div className="space-y-2.5 mt-4">
                  <span className="text-[10px] text-cyber-muted block">NEXT_TARGETS:</span>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-xs">
                      <span className="text-emerald-400 font-bold">✓</span>
                      <span className="text-slate-300">Data Structures</span>
                    </div>
                    <div className="flex items-center space-x-2 text-xs">
                      <span className="text-emerald-400 font-bold">✓</span>
                      <span className="text-slate-300">Machine Learning</span>
                    </div>
                    <div className="flex items-center space-x-2 text-xs">
                      <span className="text-cyber-pink font-bold">□</span>
                      <span className="text-slate-400">Deep Learning</span>
                    </div>
                    <div className="flex items-center space-x-2 text-xs">
                      <span className="text-cyber-pink font-bold">□</span>
                      <span className="text-slate-400">MLOps</span>
                    </div>
                    <div className="flex items-center space-x-2 text-xs">
                      <span className="text-cyber-pink font-bold">□</span>
                      <span className="text-slate-400">System Design</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-cyber-cyan/10 pt-4 text-[10px] text-cyber-muted flex justify-between">
              <span>SYSTEM ENCRYPTION: ACTIVE</span>
              <span className="text-cyber-cyan">PROGRESS: 40%</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

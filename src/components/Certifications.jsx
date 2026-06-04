import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiEye } from 'react-icons/fi';

const certifications = [
  {
    title: "Machine Learning Training",
    issuer: "Internshala Trainings",
    date: "2025",
    id: "CERT_ML_8820",
    url: "https://trainings.internshala.com/view_certificate/7mqoiwsn19k/bxzlc9zh4r9/",
    accent: "#00f0ff"
  },
  {
    title: "C Programming Certification",
    issuer: "Great Learning",
    date: "2024",
    id: "CERT_C_2104",
    url: "https://www.mygreatlearning.com/certificate/MAYDZELM?referrer_code=GLL2CDLP0SUOY",
    accent: "#9d00ff"
  },
  {
    title: "C++ Programming Certification",
    issuer: "Udemy",
    date: "2024",
    id: "CERT_CPP_7739",
    url: "https://www.udemy.com/certificate/UC-a3fb5609-8ca3-43e9-81d5-653465bf1363/",
    accent: "#ff007f"
  }
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 relative overflow-hidden flex items-center justify-center min-h-screen">
      <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none"></div>

      <div className="max-w-6xl w-full mx-auto px-4 relative z-10 font-mono">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-cyber-cyan text-xs tracking-[0.3em] font-semibold block mb-2">&gt; EDUCATION_VERIFIED_</span>
          <h2 className="text-3xl md:text-5xl font-bold font-orbitron tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-white via-cyber-cyan to-cyber-purple">
            CERTIFICATIONS
          </h2>
          <div className="w-24 h-[2px] bg-cyber-cyan mx-auto mt-4 shadow-neon-cyan"></div>
        </div>

        {/* Certificates Display */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel cyber-corner p-6 border flex flex-col justify-between h-64 hover:border-cyber-cyan/50 hover:shadow-neon-cyan/15 transition-all duration-300 relative group"
              style={{ borderColor: cert.accent + '20' }}
            >
              {/* Outer decorative line scan */}
              <div className="absolute bottom-0 right-0 w-[30%] h-[2px] bg-slate-800 group-hover:w-full transition-all duration-500" style={{ backgroundColor: cert.accent }}></div>

              <div className="space-y-4">
                {/* Ribbon Tag */}
                <div className="flex justify-between items-center text-[8px] text-cyber-muted pb-2 border-b border-slate-900">
                  <span className="font-bold" style={{ color: cert.accent }}>{cert.id}</span>
                  <span>VERIFICATION: APPROVED</span>
                </div>

                {/* Title */}
                <div>
                  <FiAward className="w-8 h-8 mb-3" style={{ color: cert.accent }} />
                  <h3 className="text-base font-orbitron font-bold text-white leading-snug">{cert.title}</h3>
                  <p className="text-xs text-cyber-muted mt-1">{cert.issuer}</p>
                </div>
              </div>

              {/* Bottom detail and badge */}
              <div className="flex justify-between items-center text-[10px] pt-4 border-t border-slate-900">
                <span className="text-cyber-muted">DATE: {cert.date}</span>
                <a 
                  href={cert.url} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex items-center space-x-1 hover:underline cursor-pointer"
                  style={{ color: cert.accent }}
                >
                  <FiEye className="w-3.5 h-3.5" />
                  <span>VIEW_SYS</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

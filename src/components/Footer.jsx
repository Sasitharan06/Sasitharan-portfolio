import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-slate-900 bg-[#020205] py-8 z-10 font-mono">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Left column */}
        <div className="text-center md:text-left space-y-1">
          <p className="text-xs text-white font-bold tracking-widest">
            © {currentYear} SASI THARAN
          </p>
          <p className="text-[10px] text-cyber-muted">
            AI &amp; Data Science Engineer
          </p>
        </div>

        {/* Right column credits */}
        <div className="text-center md:text-right space-y-1">
          <p className="text-[10px] text-cyber-cyan tracking-wider">
            SYSTEM_UPTIME: 100% // CORE_STABLE
          </p>
          <p className="text-[9px] text-cyber-muted">
            Designed with React, Three.js &amp; AI
          </p>
        </div>

      </div>
    </footer>
  );
}

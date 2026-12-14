import { useState } from 'react';
import { FiX } from 'react-icons/fi';

const playSynthBeep = (freq, duration) => {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {
    // Ignore audio context errors when autoplay is blocked
  }
};

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeMessage, setActiveMessage] = useState(
    "Welcome, human. Accessing mission profiles for Officer Sasi Tharan. Select a query option below or type a custom question."
  );
  const [inputValue, setInputValue] = useState("");
  const [soundEnabled] = useState(true);

  const stats = [
    { label: "Designation", value: "B.Tech AI & DS Student" },
    { label: "Institution", value: "Sri Eshwar College of Engineering" },
    { label: "Core CGPA", value: "8.14 / 10" },
    { label: "LeetCode", value: "440+ Solved (1798 Rating)" },
    { label: "SkillRack", value: "1350+ Solved (Rank #1)" },
    { label: "Current Status", value: "Looking for Opportunities" },
  ];

  const dialogueOptions = [
    { text: "Core Objectives", response: "Primary goal: Building Gen AI, RAG pipelines, computer vision, and full-stack platforms to solve real-world engineering challenges." },
    { text: "Internships", response: "Gen AI on Cloud Intern (Jun 2026) building a LangChain/LangGraph/CrewAI/Gemma RAG paper analyzer, and MERN Stack Intern at Infoziant (Dec 2025)." },
    { text: "Top Projects", response: "StepIn Lab (AI 3D workspace with React, Three.js & FastAPI), AI Research Hub (Gemini RAG assistant), English Learning Web App, and Live Face Attendance." }
  ];

  const handleOpenToggle = () => {
    setIsOpen(!isOpen);
    playSynthBeep(isOpen ? 300 : 600, 0.15);
  };

  const handleQuery = (opt) => {
    setActiveMessage(opt.response);
    playSynthBeep(800, 0.05);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const query = inputValue.toLowerCase().trim();
    let response = "System query match failed. Try asking: 'about Sasi', 'projects', 'skills', or 'achievements'.";

    if (query.includes("about") || query.includes("sasi") || query.includes("who is") || query.includes("who are you")) {
      response = "Officer Sasi Tharan is a B.Tech AI & Data Science student at Sri Eshwar College of Engineering (CGPA 8.14). He builds Gen AI / RAG systems, 3D web workspaces, and full-stack applications.";
    } else if (query.includes("project") || query.includes("built") || query.includes("what has sasi")) {
      response = "Sasi has built StepIn Lab (AI 3D workspace), AI Research Hub (Gemini RAG pipeline), English Learning Web App, and Live Face Attendance Tracking System. Check the PROJECT_DASHBOARD for specs!";
    } else if (query.includes("skill") || query.includes("language") || query.includes("tech") || query.includes("code")) {
      response = "Skills include C, C++, Python, Java, JavaScript, MySQL, React, Next.js, Node.js, Express.js, FastAPI, TensorFlow, Pandas, NumPy, AWS, and System Design. Inspect the Skills Planetary System!";
    } else if (query.includes("achievement") || query.includes("hackathon") || query.includes("certificate") || query.includes("win")) {
      response = "Sasi is Rank #1 on SkillRack at his college (1350+ solved, 405 Bronzes), has 440+ LeetCode solved (1798 rating), won 1 Hackathon & reached 2 Finals, and holds Udemy, Internshala & Great Learning certs.";
    } else if (query.includes("intern") || query.includes("experience") || query.includes("work")) {
      response = "He completed a Gen AI on Cloud Internship (Jun 2026) building a LangChain/LangGraph/CrewAI/Gemma RAG analyzer, and a MERN Stack Internship at Infoziant (Dec 2025).";
    }

    setActiveMessage(response);
    setInputValue("");
    if (soundEnabled) {
      playSynthBeep(750, 0.08);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 font-mono select-none">
      {/* Detail Window */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-80 md:w-96 glass-panel border border-cyber-cyan/40 rounded-lg p-5 shadow-neon-cyan/20 animate-fade-in transition-all">
          {/* Header */}
          <div className="flex justify-between items-center border-b border-cyber-cyan/20 pb-3 mb-4">
            <div className="flex items-center space-x-2">
              <div className="w-2.5 h-2.5 rounded-full bg-cyber-cyan animate-ping"></div>
              <span className="text-xs font-bold text-cyber-cyan tracking-wider">AI_HUD_ASSISTANT v1.0.4</span>
            </div>
            <button 
              onClick={handleOpenToggle}
              className="text-cyber-muted hover:text-cyber-pink transition-colors"
            >
              <FiX className="w-4 h-4" />
            </button>
          </div>

          {/* AI dialogue bubble */}
          <div className="bg-slate-950/80 border border-cyber-purple/20 p-3 rounded text-[11px] leading-relaxed mb-4 text-cyber-cyan min-h-[60px] relative">
            <span className="absolute -top-2 left-3 bg-cyber-purple/80 text-[8px] text-white px-1 py-0.2 rounded font-bold">SYSTEM_LOG</span>
            {activeMessage}
          </div>

          {/* Chat text input */}
          <form onSubmit={handleSendMessage} className="flex gap-2 mb-4">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask: 'Tell me about Sasi' or 'skills'..."
              className="flex-1 bg-slate-950 border border-cyber-cyan/30 text-white text-[11px] px-3 py-2 rounded focus:outline-none focus:border-cyber-cyan font-mono placeholder:text-cyber-muted/50"
            />
            <button
              type="submit"
              className="px-3 bg-cyber-cyan text-slate-950 font-bold text-[10px] tracking-wider uppercase rounded hover:bg-white transition-colors cursor-pointer"
            >
              QUERY
            </button>
          </form>

          {/* System details */}
          <div className="space-y-1.5 mb-4 text-[11px]">
            {stats.map((stat, idx) => (
              <div key={idx} className="flex justify-between border-b border-slate-900 pb-1">
                <span className="text-cyber-muted">{stat.label}:</span>
                <span className="text-white font-semibold text-right">{stat.value}</span>
              </div>
            ))}
          </div>

          {/* Dialog Options */}
          <div className="grid grid-cols-1 gap-1.5">
            {dialogueOptions.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => handleQuery(opt)}
                className="text-[10px] text-left px-3 py-1.5 bg-cyber-cyan/5 hover:bg-cyber-cyan/20 border border-cyber-cyan/30 rounded text-cyber-cyan transition-colors cursor-pointer"
              >
                &gt; Query {opt.text}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Floating Hologram Bubble */}
      <button 
        onClick={handleOpenToggle}
        className="w-14 h-14 rounded-full bg-cyber-bg border border-cyber-cyan/60 flex items-center justify-center relative overflow-hidden group shadow-[0_0_15px_rgba(0,240,255,0.4)] hover:shadow-[0_0_25px_rgba(157,0,255,0.6)] hover:border-cyber-purple transition-all duration-300"
      >
        {/* Hologram Scanner Line */}
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-cyber-cyan/20 to-transparent w-full h-[30%] animate-[bounce_3s_infinite] pointer-events-none"></div>
        
        {/* Orbital circles inside */}
        <div className="absolute inset-1 rounded-full border border-dashed border-cyber-cyan/30 group-hover:rotate-45 transition-transform duration-700"></div>
        
        {/* Wave Animation */}
        <div className="flex items-end justify-center space-x-[2px] h-4 w-6">
          <div className="w-[2px] bg-cyber-cyan animate-[pulse_0.8s_infinite] h-2"></div>
          <div className="w-[2px] bg-cyber-cyan animate-[pulse_1.2s_infinite] h-4"></div>
          <div className="w-[2px] bg-cyber-cyan animate-[pulse_0.9s_infinite] h-3"></div>
          <div className="w-[2px] bg-cyber-cyan animate-[pulse_1.4s_infinite] h-5"></div>
          <div className="w-[2px] bg-cyber-cyan animate-[pulse_1.1s_infinite] h-2"></div>
        </div>

        {/* Pulse glow circle */}
        <div className="absolute inset-0 rounded-full border-2 border-cyber-cyan opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300"></div>
      </button>
    </div>
  );
}

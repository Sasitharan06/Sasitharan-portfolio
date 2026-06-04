import React, { useState, useEffect } from 'react';

// Procedural audio generation using Web Audio API for cyberpunk sound effects
const playSynthBeep = (freq, duration, type = 'sine') => {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (error) {
    console.warn("Audio Context blocked or unsupported:", error);
  }
};

const playBootSweep = () => {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(80, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 1.2);
    
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 1.2);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 1.2);
  } catch (e) {}
};

export default function LoadingScreen({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showStartButton, setShowStartButton] = useState(false);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  const bootMessages = [
    "INITIALIZING AI CORE...",
    "LOADING PROJECT DATABASE...",
    "CONNECTING TO SATELLITES...",
    "ANALYZING SENSORS & SYSTEM LOGS...",
    "ACCESS GRANTED",
    "WELCOME SASI THARAN"
  ];

  useEffect(() => {
    // Increment progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        
        // Random increment speed
        const diff = Math.floor(Math.random() * 5) + 2;
        const nextProgress = Math.min(prev + diff, 100);
        
        // Sound beep on progress tick
        if (soundEnabled && nextProgress % 10 < 3) {
          playSynthBeep(440 + nextProgress * 4, 0.08, 'triangle');
        }

        return nextProgress;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [soundEnabled]);

  useEffect(() => {
    // Map progress range to status index
    if (progress < 25) {
      setStatusIndex(0);
    } else if (progress < 50) {
      setStatusIndex(1);
    } else if (progress < 75) {
      setStatusIndex(2);
    } else if (progress < 90) {
      setStatusIndex(3);
    } else if (progress < 100) {
      setStatusIndex(4);
    } else {
      setStatusIndex(5);
      if (soundEnabled) {
        playBootSweep();
      }
      setShowStartButton(true);
    }
  }, [progress, soundEnabled]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (isPlayingVideo && e.key === 'Escape') {
        onFinish();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlayingVideo, onFinish]);

  const handleStartClick = () => {
    if (soundEnabled) {
      playSynthBeep(880, 0.15, 'sine');
    }
    setIsPlayingVideo(true);
  };

  if (isPlayingVideo) {
    return (
      <div className="fixed inset-0 bg-black z-[100] flex items-center justify-center select-none">
        <video
          src="/cyberanimate.mp4"
          autoPlay
          playsInline
          className="w-full h-full object-cover"
          onEnded={onFinish}
          onError={(e) => {
            console.error("Video load error:", e);
            onFinish();
          }}
        />
        {/* Neon Skip Intro Button */}
        <button
          onClick={onFinish}
          className="absolute bottom-8 right-8 z-[110] px-6 py-3 border border-cyber-pink/50 hover:border-cyber-pink text-cyber-pink hover:text-white bg-black/70 hover:bg-cyber-pink/20 transition-all font-mono tracking-widest text-sm rounded cursor-pointer shadow-[0_0_15px_rgba(255,0,127,0.3)] hover:shadow-[0_0_25px_rgba(255,0,127,0.6)]"
        >
          SKIP INTRO [ESC]
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-cyber-bg z-50 flex flex-col items-center justify-center font-mono select-none">
      {/* Scanline and Grid overlays */}
      <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none"></div>
      <div className="absolute inset-0 scanlines opacity-10 pointer-events-none"></div>
      
      {/* HUD Frame */}
      <div className="w-[90%] max-w-lg border border-cyber-cyan/30 glass-panel p-8 rounded-lg relative overflow-hidden flex flex-col justify-between h-[360px] shadow-neon-cyan/10">
        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyber-cyan"></div>
        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyber-cyan"></div>
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-cyber-cyan"></div>
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyber-cyan"></div>

        {/* Top bar status */}
        <div className="flex justify-between items-center border-b border-cyber-cyan/20 pb-4 text-xs">
          <span className="text-cyber-cyan animate-pulse">● SYSTEM BOOT ACTIVE</span>
          <button 
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="px-2 py-0.5 border border-cyber-cyan/40 hover:bg-cyber-cyan/20 text-[10px] text-cyber-cyan transition-colors"
          >
            SOUND: {soundEnabled ? 'ON' : 'OFF'}
          </button>
        </div>

        {/* Console outputs */}
        <div className="flex-1 my-6 flex flex-col justify-center space-y-2 text-left">
          {bootMessages.slice(0, statusIndex + 1).map((msg, idx) => (
            <div 
              key={idx} 
              className={`text-xs md:text-sm tracking-wider ${
                idx === statusIndex 
                  ? 'text-cyber-cyan border-r-2 border-cyber-cyan animate-pulse' 
                  : idx === 5 
                    ? 'text-cyber-purple font-bold' 
                    : 'text-cyber-muted'
              }`}
            >
              &gt; {msg}
            </div>
          ))}
        </div>

        {/* Loading Progress Bar or Start Button */}
        <div className="space-y-2 min-h-[64px] flex flex-col justify-end">
          {!showStartButton ? (
            <div className="transition-all duration-500 opacity-100">
              <div className="flex justify-between text-xs text-cyber-cyan">
                <span>CORE_LOAD_SEQUENCE</span>
                <span className="font-bold">{progress}%</span>
              </div>
              <div className="w-full bg-slate-900 border border-cyber-cyan/30 h-3 rounded-full overflow-hidden p-[2px] mt-1">
                <div 
                  className="bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-pink h-full rounded-full transition-all duration-100 shadow-[0_0_10px_rgba(0,240,255,0.7)]"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          ) : (
            <button
              onClick={handleStartClick}
              onMouseEnter={() => {
                if (soundEnabled) playSynthBeep(600, 0.05, 'triangle');
              }}
              className="w-full py-3 bg-gradient-to-r from-cyber-cyan/10 via-cyber-purple/10 to-cyber-pink/10 hover:from-cyber-cyan/20 hover:via-cyber-purple/20 hover:to-cyber-pink/20 border border-cyber-cyan text-cyber-cyan font-bold tracking-[0.2em] rounded uppercase cursor-pointer transition-all duration-300 shadow-[0_0_15px_rgba(0,240,255,0.4)] hover:shadow-[0_0_25px_rgba(0,240,255,0.8)] font-orbitron relative group overflow-hidden"
            >
              INITIALIZE SYSTEM
            </button>
          )}
        </div>
      </div>
      
      {/* Background ambient light */}
      <div className="absolute w-[300px] h-[300px] rounded-full bg-cyber-cyan/5 blur-[120px] pointer-events-none"></div>
    </div>
  );
}

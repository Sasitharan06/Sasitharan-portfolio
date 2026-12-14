import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiAward, FiGithub, FiLinkedin, FiCpu } from 'react-icons/fi';

export default function Profiles() {
  const [githubStats, setGithubStats] = useState({ repos: "Loading...", followers: "" });

  useEffect(() => {
    fetch("https://api.github.com/users/Sasitharan06")
      .then(res => res.json())
      .then(data => {
        if (data && data.public_repos !== undefined) {
          setGithubStats({
            repos: `${data.public_repos} Repos`,
            followers: ` (${data.followers} Followers)`
          });
        } else {
          setGithubStats({ repos: "24 Repos", followers: "" });
        }
      })
      .catch(() => {
        setGithubStats({ repos: "24 Repos", followers: "" });
      });
  }, []);

  const profiles = [
    {
      name: "LeetCode",
      icon: FiCode,
      url: "https://leetcode.com/u/sasitharan06/",
      statName: "SOLVED / RATING",
      statVal: "440+ | Rating: 1798",
      percentage: 88,
      accent: "#ffa116"
    },
    {
      name: "SkillRack",
      icon: FiAward,
      url: "https://www.skillrack.com/faces/resume.xhtml?id=514535&key=1d965e1ef1de81321c6e92dce2dbe4646135733c",
      statName: "SOLVED / BADGES",
      statVal: "1350+ | 405 Bronzes",
      percentage: 92,
      accent: "#00ffcc"
    },
    {
      name: "GitHub",
      icon: FiGithub,
      url: "https://github.com/Sasitharan06",
      statName: "REPOS",
      statVal: `${githubStats.repos}${githubStats.followers}`,
      percentage: 90,
      accent: "#ffffff"
    },
    {
      name: "LinkedIn",
      icon: FiLinkedin,
      url: "https://www.linkedin.com/in/sasi-tharan-sivakumar-23312a328/",
      statName: "CONNECTS",
      statVal: "Professional Uplink",
      percentage: 80,
      accent: "#0072ff"
    },
    {
      name: "HackerRank",
      icon: FiCpu,
      url: "https://www.hackerrank.com/profile/Sasi_tharan",
      statName: "STARS",
      statVal: "4★ SQL | 3★ C | 2★ C++",
      percentage: 82,
      accent: "#2ec866"
    }
  ];

  return (
    <section id="profiles" className="py-20 relative overflow-hidden flex items-center justify-center min-h-screen">
      <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none"></div>

      <div className="max-w-6xl w-full mx-auto px-4 relative z-10 font-mono">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-cyber-cyan text-xs tracking-[0.3em] font-semibold block mb-2">&gt; UPLINK_CHANNELS_</span>
          <h2 className="text-3xl md:text-5xl font-bold font-orbitron tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-white via-cyber-cyan to-cyber-purple">
            CODING_PROFILES
          </h2>
          <div className="w-24 h-[2px] bg-cyber-cyan mx-auto mt-4 shadow-neon-cyan"></div>
        </div>

        {/* Profiles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {profiles.map((prof, idx) => {
            const Icon = prof.icon;
            return (
              <motion.a
                key={idx}
                href={prof.url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ scale: 1.02 }}
                className="glass-panel cyber-corner p-5 flex flex-col justify-between h-48 border border-slate-800 hover:border-cyber-cyan/40 hover:shadow-neon-cyan/10 transition-all duration-300 group"
              >
                {/* Header */}
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <Icon className="w-5 h-5" style={{ color: prof.accent }} />
                    <span className="text-sm font-orbitron font-bold text-white tracking-wider">{prof.name}</span>
                  </div>
                  <span className="text-[8px] text-cyber-muted tracking-widest uppercase">ST_LINK_{idx+1}</span>
                </div>

                {/* Stats */}
                <div className="my-4">
                  <div className="flex justify-between text-[10px] mb-1.5">
                    <span className="text-cyber-muted">{prof.statName}:</span>
                    <span className="text-white font-bold">{prof.statVal}</span>
                  </div>
                  {/* Progress Line */}
                  <div className="w-full bg-slate-950 h-2 rounded p-[1px] border border-slate-900">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${prof.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className="h-full rounded-sm"
                      style={{ 
                        backgroundColor: prof.accent,
                        boxShadow: `0 0 8px ${prof.accent}`
                      }}
                    ></motion.div>
                  </div>
                </div>

                {/* Footer connection signal */}
                <div className="flex justify-between items-center text-[8px] text-cyber-muted pt-2 border-t border-slate-950">
                  <span>SIGNAL: STABLE</span>
                  <span className="group-hover:text-cyber-cyan transition-colors">ESTABLISH_CONNECTION &gt;</span>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

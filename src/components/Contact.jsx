import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiSend, FiTerminal, FiRadio } from 'react-icons/fi';

export default function Contact() {
  const formRef = useRef();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [logs, setLogs] = useState(["ST_COMMUNICATIONS_ONLINE", "READY_FOR_TRANSMISSION"]);
  const [isSending, setIsSending] = useState(false);

  const addLog = (msg) => {
    setLogs((prev) => [...prev, msg].slice(-5));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);
    addLog("UPLINK_INITIALIZING...");
    addLog(`FROM: ${formData.email}`);
    addLog("COMPILING_TRANSMISSION_PACKETS...");

    const payload = {
      access_key: "6631bae2-ddae-4d0e-9af0-add3fbc96353",
      name: formData.name,
      email: formData.email,
      subject: formData.subject,
      message: formData.message
    };

    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify(payload)
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          addLog("TRANSMISSION_SUCCESSFUL! CODE: 200");
          addLog("FEEDBACK_PIPELINE: CLOSED");
          setFormData({ name: '', email: '', subject: '', message: '' });
        } else {
          addLog(`ERROR: ${data.message || "API_REJECTED"}`);
        }
        setIsSending(false);
      })
      .catch((error) => {
        console.error("Web3Forms error:", error);
        addLog("TRANSMISSION_FAILED! CODE: 500");
        setIsSending(false);
      });
  };

  return (
    <section id="contact" className="py-20 relative overflow-hidden flex items-center justify-center min-h-screen">
      <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none"></div>

      <div className="max-w-4xl w-full mx-auto px-4 relative z-10 font-mono">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-cyber-cyan text-xs tracking-[0.3em] font-semibold block mb-2">&gt; COMMS_UPLINK_</span>
          <h2 className="text-3xl md:text-5xl font-bold font-orbitron tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-white via-cyber-cyan to-cyber-purple">
            TRANSMIT_MESSAGE
          </h2>
          <div className="w-24 h-[2px] bg-cyber-cyan mx-auto mt-4 shadow-neon-cyan"></div>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          
          {/* Left panel: Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-7"
          >
            <form 
              ref={formRef}
              onSubmit={handleSubmit}
              className="glass-panel cyber-corner p-6 space-y-4 h-full relative"
            >
              {/* Corner decor */}
              <div className="absolute top-0 left-0 w-8 h-[2px] bg-cyber-cyan"></div>
              <div className="absolute top-0 left-0 h-8 w-[2px] bg-cyber-cyan"></div>

              <div>
                <label className="text-[10px] text-cyber-muted block mb-1.5">SENDER_NAME_</label>
                <input 
                  type="text" 
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Officer Name"
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded px-3 py-2 text-xs focus:border-cyber-cyan focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="text-[10px] text-cyber-muted block mb-1.5">SENDER_EMAIL_</label>
                <input 
                  type="email" 
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="name@destination.com"
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded px-3 py-2 text-xs focus:border-cyber-cyan focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="text-[10px] text-cyber-muted block mb-1.5">SUBJECT_LINE_</label>
                <input 
                  type="text" 
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="Directive Classification"
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded px-3 py-2 text-xs focus:border-cyber-cyan focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="text-[10px] text-cyber-muted block mb-1.5">MESSAGE_BODY_</label>
                <textarea 
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleInputChange}
                  rows="4"
                  placeholder="Input transmission details..."
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded px-3 py-2 text-xs focus:border-cyber-cyan focus:outline-none transition-colors resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSending}
                className="w-full px-4 py-3 bg-cyber-cyan/10 hover:bg-cyber-cyan/30 text-cyber-cyan border border-cyber-cyan/60 hover:border-cyber-cyan transition-all duration-300 font-bold tracking-widest text-xs rounded flex items-center justify-center space-x-2"
              >
                <FiSend className="w-4 h-4" />
                <span>{isSending ? "TRANSMITTING..." : "SEND_TRANSMISSION"}</span>
              </button>
            </form>
          </motion.div>

          {/* Right panel: Terminal Feedback */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-5 flex flex-col"
          >
            <div className="glass-panel-purple cyber-corner p-6 flex flex-col justify-between flex-grow min-h-[250px] relative">
              
              <div>
                {/* HUD Header */}
                <div className="flex items-center space-x-2 text-cyber-purple pb-3 border-b border-slate-900 mb-4">
                  <FiTerminal className="w-4 h-4 animate-pulse" />
                  <span className="text-xs font-bold tracking-wider">COMMS_TERMINAL_LOG</span>
                </div>

                {/* Log list */}
                <div className="space-y-2 bg-slate-950 p-4 rounded border border-slate-900 h-40 overflow-y-auto">
                  {logs.map((log, index) => (
                    <div key={index} className="text-[10px] text-cyber-purple tracking-widest leading-relaxed">
                      &gt; {log}
                    </div>
                  ))}
                </div>
              </div>

              {/* Status light */}
              <div className="mt-4 pt-3 border-t border-slate-900 flex justify-between items-center text-[9px] text-cyber-muted">
                <span className="flex items-center space-x-1.5">
                  <FiRadio className="w-3.5 h-3.5 text-cyber-purple animate-pulse" />
                  <span>BEACON: ACCESSIBLE</span>
                </span>
                <span className="text-[8px]">PING: 14ms</span>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

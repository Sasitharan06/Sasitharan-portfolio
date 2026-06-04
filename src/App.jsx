import React, { useState } from 'react';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import SpaceScene from './components/SpaceScene';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Experience from './components/Experience';
import Profiles from './components/Profiles';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIAssistant from './components/AIAssistant';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  if (isLoading) {
    return <LoadingScreen onFinish={() => setIsLoading(false)} />;
  }

  return (
    <div className="relative min-h-screen bg-cyber-bg text-cyber-text font-inter overflow-hidden">
      {/* Immersive 3D Space Background */}
      <SpaceScene />

      {/* Global scanlines overlay */}
      <div className="absolute inset-0 scanlines opacity-5 pointer-events-none z-10"></div>
      
      {/* UI Elements */}
      <Navbar />

      <main className="relative z-10 max-w-7xl mx-auto">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Experience />
        <Profiles />
        <Certifications />
        <Contact />
      </main>

      <Footer />
      
      {/* Interactive Floating AI Hologram */}
      <AIAssistant />
    </div>
  );
}

export default App;

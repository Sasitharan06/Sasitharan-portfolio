import { useState, useEffect, lazy, Suspense } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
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
import ScrollReveal from './components/ScrollReveal';

const SpaceScene = lazy(() => import('./components/SpaceScene'));

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isLoading) return;

    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5,
      anchors: true,
    });

    window.__lenis = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      delete window.__lenis;
    };
  }, [isLoading]);

  if (isLoading) {
    return <LoadingScreen onFinish={() => setIsLoading(false)} />;
  }

  return (
    <div className="relative min-h-screen bg-cyber-bg text-cyber-text font-inter overflow-hidden">
      {/* Immersive 3D Space Background */}
      <Suspense fallback={null}>
        <SpaceScene />
      </Suspense>

      {/* Global scanlines overlay */}
      <div className="absolute inset-0 scanlines opacity-5 pointer-events-none z-10"></div>
      
      {/* UI Elements */}
      <Navbar />

      <main className="relative z-10 max-w-7xl mx-auto">
        <Hero />
        <ScrollReveal><About /></ScrollReveal>
        <ScrollReveal><Skills /></ScrollReveal>
        <ScrollReveal><Projects /></ScrollReveal>
        <ScrollReveal><Achievements /></ScrollReveal>
        <ScrollReveal><Experience /></ScrollReveal>
        <ScrollReveal><Profiles /></ScrollReveal>
        <ScrollReveal><Certifications /></ScrollReveal>
        <ScrollReveal><Contact /></ScrollReveal>
      </main>

      <ScrollReveal direction="none" duration={0.5}>
        <Footer />
      </ScrollReveal>
      
      {/* Interactive Floating AI Hologram */}
      <AIAssistant />
    </div>
  );
}

export default App;

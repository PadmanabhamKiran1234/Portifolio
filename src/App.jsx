import { useEffect, useRef } from 'react';
import { navLinks } from './data/portfolio';
import { useActiveSection } from './hooks/useActiveSection';
import { useReveal } from './hooks/useReveal';
import CustomCursor from './components/chrome/CustomCursor';
import ScrollProgress from './components/chrome/ScrollProgress';
import Navbar from './components/chrome/Navbar';
import Footer from './components/chrome/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import { Achievements, Education } from './sections/Education';
import Contact from './sections/Contact';

const SECTION_IDS = navLinks.map((l) => l.id);

export default function App() {
  const rootRef = useRef(null);
  const activeSection = useActiveSection(SECTION_IDS);

  useReveal(rootRef);

  // Retire the static boot screen painted by index.html.
  useEffect(() => {
    const boot = document.getElementById('boot-screen');
    if (!boot) return;
    const id = window.setTimeout(() => {
      boot.style.opacity = '0';
      window.setTimeout(() => boot.remove(), 620);
    }, 260);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div ref={rootRef} className="relative isolate min-h-screen bg-ink text-fg">
      {/* Accessibility: jump straight to content */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[10001] focus:rounded-full focus:bg-ink-2 focus:px-5 focus:py-3 focus:text-sm focus:text-fg focus:ring-1 focus:ring-cyan/60"
      >
        Skip to content
      </a>

      <CustomCursor />
      <ScrollProgress />
      <div className="site-atmosphere pointer-events-none fixed inset-0 z-0" aria-hidden />
      <div className="noise-overlay" aria-hidden />

      <Navbar activeSection={activeSection} />

      <main id="main" className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Achievements />
        <Contact />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}

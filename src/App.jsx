import { useEffect, useState } from 'react';
import About from './components/About';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Education from './components/Education';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import Skills from './components/Skills';
import { NAV_LINKS } from './data/portfolioData';
import { useActiveSection } from './hooks/useActiveSection';

const OBSERVED_SECTIONS = ['home', ...NAV_LINKS.map((link) => link.id)];

export default function App() {
  const [activeSection, setActiveSection] = useActiveSection(
    OBSERVED_SECTIONS,
    'home'
  );
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const handleNavigate = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  };

  return (
    <div className="min-h-screen font-sans antialiased transition-colors duration-300 bg-[#f4f6f8] text-slate-900 selection:bg-[#2b634b]/20 selection:text-[#2b634b] dark:bg-[#090d16] dark:text-slate-100 dark:selection:bg-blue-500/30 dark:selection:text-blue-200">
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main>
        <Hero onNavigate={handleNavigate} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Certifications />
        <Contact />
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

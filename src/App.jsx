import { useEffect, useState } from 'react';
import About from './components/About';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import DocumentModal from './components/DocumentModal';
import Education from './components/Education';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Internships from './components/Internships';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Skills from './components/Skills';
import { portfolioData } from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [activeDocument, setActiveDocument] = useState(null);

  useEffect(() => {
    const sectionIds = portfolioData.navigation.map((item) => item.id);
    const sectionElements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sectionElements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries.filter((entry) => entry.isIntersecting);
        if (visibleEntries.length > 0) {
          visibleEntries.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content">
        <Hero onOpenDocument={setActiveDocument} />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Internships onOpenDocument={setActiveDocument} />
        <Certifications onOpenDocument={setActiveDocument} />
        <Resume onOpenDocument={setActiveDocument} />
        <Contact />
      </main>

      <Footer />

      <DocumentModal doc={activeDocument} onClose={() => setActiveDocument(null)} />
    </>
  );
}

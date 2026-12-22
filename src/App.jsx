import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DashboardView from './components/DashboardView';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import Toast from './components/Toast';
import { portfolioData } from './data/portfolioData';

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [viewMode, setViewMode] = useState('portfolio'); // 'portfolio' | 'dashboard'
  const [toastMessage, setToastMessage] = useState(null);
  const [copiedText, setCopiedText] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeSection, setActiveSection] = useState('home');

  // Sync theme with document attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Scroll spy to determine active navigation item
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'education', 'certifications', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setToastMessage(`${label} copied to clipboard!`);
    setTimeout(() => {
      setToastMessage(null);
      setCopiedText(null);
    }, 3000);
  };

  return (
    <div className="app-container">
      {/* Top Fixed / Sticky Navigation Bar */}
      <Navbar
        portfolioData={portfolioData}
        theme={theme}
        toggleTheme={toggleTheme}
        viewMode={viewMode}
        setViewMode={setViewMode}
        activeSection={activeSection}
      />

      <main className="main-content">
        {viewMode === 'dashboard' ? (
          /* High-Density Developer Dashboard View */
          <DashboardView
            portfolioData={portfolioData}
            onOpenProjectModal={(proj) => setSelectedProject(proj)}
          />
        ) : (
          /* Narrative Portfolio Experience */
          <>
            {/* 1. Hero Section with profile photo right side + ordered links underneath */}
            <Hero
              portfolioData={portfolioData}
              onCopy={handleCopy}
              copiedText={copiedText}
              setViewMode={setViewMode}
            />

            {/* 2. Embedded Executive Dashboard Spotlight */}
            <div style={{ padding: '1rem 0' }}>
              <div className="container">
                <div style={{ 
                  background: 'var(--bg-card)', 
                  border: '1px solid var(--border-subtle)', 
                  borderRadius: 'var(--radius-xl)', 
                  padding: '1.75rem 2rem',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1.25rem',
                  boxShadow: 'var(--shadow-md)'
                }}>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                      ⚡ Interactive Developer Dashboard
                    </h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                      Switch to executive cockpit view to inspect live KPIs, skill distribution radar, and learning progress.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setViewMode('dashboard');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="btn-outline-glow"
                  >
                    <span>Launch Full Dashboard</span>
                    <span style={{ fontSize: '1.1rem' }}>&rarr;</span>
                  </button>
                </div>
              </div>
            </div>

            {/* 3. About Me Section */}
            <About portfolioData={portfolioData} />

            {/* 4. Technical Skills Section */}
            <Skills portfolioData={portfolioData} />

            {/* 5. Projects Section */}
            <Projects
              portfolioData={portfolioData}
              onOpenProjectModal={(proj) => setSelectedProject(proj)}
            />

            {/* 6. Experience & Education Section */}
            <Experience portfolioData={portfolioData} />

            {/* 7. Certifications & Achievements Section */}
            <Certifications portfolioData={portfolioData} />

            {/* 8. Contact Section */}
            <Contact
              portfolioData={portfolioData}
              onCopy={handleCopy}
              copiedText={copiedText}
            />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer portfolioData={portfolioData} />

      {/* Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Interactive Toast Notification */}
      <Toast message={toastMessage} />
    </div>
  );
}

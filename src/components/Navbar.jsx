import React, { useState } from 'react';
import { 
  FileText, 
  ExternalLink, 
  Sun, 
  Moon, 
  Menu, 
  X, 
  LayoutDashboard, 
  User, 
  Sparkles 
} from 'lucide-react';

export default function Navbar({ 
  portfolioData, 
  theme, 
  toggleTheme, 
  viewMode, 
  setViewMode, 
  activeSection 
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Education', href: '#education' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="container nav-wrapper">
        {/* Brand Logo */}
        <a href="#home" className="brand-logo" onClick={() => setViewMode('portfolio')}>
          <div className="logo-symbol">HJ</div>
          <div className="logo-text">
            <span className="logo-name">{portfolioData.personal.name}</span>
            <span className="logo-tag">AI/ML & Full Stack</span>
          </div>
        </a>

        {/* Desktop Nav Items */}
        <ul className="nav-menu">
          {navItems.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className={`nav-link ${activeSection === item.href.substring(1) ? 'active' : ''}`}
                onClick={() => {
                  if (viewMode === 'dashboard') setViewMode('portfolio');
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Actions: View Mode Switcher, Theme Toggle, Top Resume Button */}
        <div className="header-actions">
          {/* View Mode Toggle: Portfolio vs Dashboard */}
          <div className="view-mode-toggle" title="Switch between Portfolio and Developer Dashboard">
            <button
              className={`view-mode-btn ${viewMode === 'portfolio' ? 'active' : ''}`}
              onClick={() => setViewMode('portfolio')}
            >
              <User size={14} />
              <span>Portfolio</span>
            </button>
            <button
              className={`view-mode-btn ${viewMode === 'dashboard' ? 'active' : ''}`}
              onClick={() => setViewMode('dashboard')}
            >
              <LayoutDashboard size={14} />
              <span>Dashboard</span>
            </button>
          </div>

          {/* Theme Toggle Button */}
          <button 
            className="theme-btn" 
            onClick={toggleTheme} 
            title={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* User Request: "resume link keep top : https://drive.google.com/file/d/1HHFM_oy0TnwrdtyMJ95brBau5RTUb7iG/view?usp=drive_link" */}
          <a
            href={portfolioData.personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="resume-top-btn"
            title="View Hemakumar Jarugulla's Resume"
          >
            <FileText size={16} />
            <span>View Resume</span>
            <ExternalLink size={13} />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile navigation"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-nav-drawer">
          <div className="view-mode-toggle" style={{ width: '100%', justifyContent: 'center' }}>
            <button
              className={`view-mode-btn ${viewMode === 'portfolio' ? 'active' : ''}`}
              onClick={() => { setViewMode('portfolio'); setMobileMenuOpen(false); }}
              style={{ flex: 1, justifyContent: 'center' }}
            >
              <User size={14} />
              <span>Portfolio</span>
            </button>
            <button
              className={`view-mode-btn ${viewMode === 'dashboard' ? 'active' : ''}`}
              onClick={() => { setViewMode('dashboard'); setMobileMenuOpen(false); }}
              style={{ flex: 1, justifyContent: 'center' }}
            >
              <LayoutDashboard size={14} />
              <span>Dashboard</span>
            </button>
          </div>

          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="mobile-nav-link"
              onClick={handleNavClick}
            >
              <span>{item.label}</span>
              <Sparkles size={14} color="var(--accent-secondary)" />
            </a>
          ))}

          <a
            href={portfolioData.personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="resume-top-btn"
            style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}
          >
            <FileText size={16} />
            <span>Open Resume (Google Drive)</span>
            <ExternalLink size={14} />
          </a>
        </div>
      )}
    </header>
  );
}

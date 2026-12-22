import React from 'react';
import { Mail, Phone, Heart, FileText, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Footer({ portfolioData }) {
  const { personal } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <h3 className="footer-name">{personal.name}</h3>
            <p className="footer-sub">{personal.title} • {personal.institution}</p>
          </div>

          <ul className="footer-links">
            <li>
              <a href="#home" className="footer-link">Home</a>
            </li>
            <li>
              <a href="#about" className="footer-link">About</a>
            </li>
            <li>
              <a href="#skills" className="footer-link">Skills</a>
            </li>
            <li>
              <a href="#projects" className="footer-link">Projects</a>
            </li>
            <li>
              <a href="#experience" className="footer-link">Experience</a>
            </li>
            <li>
              <a href="#contact" className="footer-link">Contact</a>
            </li>
            <li>
              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
                style={{ color: 'var(--accent-secondary)', fontWeight: 600 }}
              >
                Resume ↗
              </a>
            </li>
          </ul>

          <div style={{ display: 'flex', gap: '0.6rem' }}>
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="copy-icon-btn"
              title="GitHub"
            >
              <GithubIcon size={17} />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="copy-icon-btn"
              title="LinkedIn"
            >
              <LinkedinIcon size={17} />
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="copy-icon-btn"
              title="Email"
            >
              <Mail size={17} />
            </a>
            <button
              onClick={scrollToTop}
              className="copy-icon-btn"
              title="Back to Top"
            >
              <ArrowUp size={17} />
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {personal.name}. All rights reserved.</p>
          <p style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            Built with HTML5, CSS3, JavaScript, React.js & Python mindset.
          </p>
        </div>
      </div>
    </footer>
  );
}

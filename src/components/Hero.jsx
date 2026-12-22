import React from 'react';
import { 
  FileText, 
  Send, 
  Mail, 
  Phone, 
  ExternalLink, 
  Copy, 
  Check, 
  Sparkles, 
  GraduationCap, 
  Flame, 
  ArrowRight,
  LayoutDashboard
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Hero({ portfolioData, onCopy, copiedText, setViewMode }) {
  const { personal } = portfolioData;

  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          {/* Left Column: Greeting, Name, Badges, Tagline, CTAs, Highlights */}
          <div className="hero-content">
            <div className="hero-status-pill">
              <span className="pulse-dot"></span>
              <span>Available for Internships & Entry-Level Roles</span>
            </div>

            <p className="hero-greeting">Hi, I'm</p>
            <h1 className="hero-name">{personal.name}</h1>
            <div className="hero-badge-title">
              {personal.title}
            </div>

            <p className="hero-tagline">
              {personal.tagline}
            </p>

            {/* CTAs: View Resume and Contact Me buttons as requested */}
            <div className="hero-actions">
              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                title="View Resume on Google Drive"
              >
                <FileText size={18} />
                <span>View Resume</span>
                <ExternalLink size={15} />
              </a>

              <a href="#contact" className="btn-secondary">
                <Send size={18} />
                <span>Contact Me</span>
              </a>

              <button 
                className="btn-outline-glow" 
                onClick={() => setViewMode('dashboard')}
                title="Open Executive Dashboard"
              >
                <LayoutDashboard size={17} />
                <span>Live Dashboard</span>
              </button>
            </div>

            {/* Quick Hero Highlights */}
            <div className="hero-quick-stats">
              <div className="hero-stat-item">
                <span className="hero-stat-num">8.09</span>
                <span className="hero-stat-label">B.Tech CGPA</span>
              </div>
              <div className="hero-stat-item">
                <span className="hero-stat-num">50+</span>
                <span className="hero-stat-label">LeetCode Streak</span>
              </div>
              <div className="hero-stat-item">
                <span className="hero-stat-num">3</span>
                <span className="hero-stat-label">Internships</span>
              </div>
              <div className="hero-stat-item">
                <span className="hero-stat-num">4+</span>
                <span className="hero-stat-label">Core Projects</span>
              </div>
            </div>
          </div>

          {/* Right Column: User's Photo, followed immediately by Email, GitHub, LinkedIn, Phone
              User instruction: "after keep profile photo right side after what oi given links email github linkedin" */}
          <div className="hero-visual-col">
            <div className="profile-card-wrapper">
              <div className="profile-glow-ring"></div>
              
              <div className="profile-inner-card">
                <div className="profile-image-frame">
                  {/* Floating Badges */}
                  <div className="floating-pill pill-top-left">
                    <GraduationCap size={14} color="var(--accent-secondary)" />
                    <span>CSE (AI/ML)</span>
                  </div>

                  <div className="floating-pill pill-bottom-right">
                    <Flame size={14} color="#f59e0b" />
                    <span>8.09 CGPA</span>
                  </div>

                  <img
                    src="/profile.jpg"
                    alt={personal.name}
                    className="profile-image"
                    onError={(e) => {
                      // Fallback if public path varies
                      e.target.src = '/assets/profile.jpg';
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Exact Links given by User, positioned directly beneath profile photo */}
            <div className="hero-social-links-box">
              <div className="links-box-header">
                <span className="links-box-title">
                  <Sparkles size={14} /> Quick Connect Links
                </span>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  {personal.location}
                </span>
              </div>

              <div className="links-box-grid">
                {/* Email Link */}
                <a
                  href={`mailto:${personal.email}`}
                  className="social-action-btn"
                  title={`Send email to ${personal.email}`}
                >
                  <div className="social-icon-box social-icon-email">
                    <Mail size={16} />
                  </div>
                  <div className="social-btn-meta">
                    <span className="social-btn-label">Email</span>
                    <span className="social-btn-value">{personal.email}</span>
                  </div>
                </a>

                {/* GitHub Link */}
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-action-btn"
                  title="Open GitHub Profile"
                >
                  <div className="social-icon-box social-icon-github">
                    <GithubIcon size={16} />
                  </div>
                  <div className="social-btn-meta">
                    <span className="social-btn-label">GitHub</span>
                    <span className="social-btn-value">Hemakumar-Jarugulla</span>
                  </div>
                  <ExternalLink size={12} style={{ marginLeft: 'auto', opacity: 0.6 }} />
                </a>

                {/* LinkedIn Link */}
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-action-btn"
                  title="Open LinkedIn Profile"
                >
                  <div className="social-icon-box social-icon-linkedin">
                    <LinkedinIcon size={16} />
                  </div>
                  <div className="social-btn-meta">
                    <span className="social-btn-label">LinkedIn</span>
                    <span className="social-btn-value">hemakumar-jarugulla</span>
                  </div>
                  <ExternalLink size={12} style={{ marginLeft: 'auto', opacity: 0.6 }} />
                </a>

                {/* Phone Link */}
                <a
                  href={`tel:${personal.phone}`}
                  className="social-action-btn"
                  title={`Call or WhatsApp ${personal.phone}`}
                >
                  <div className="social-icon-box social-icon-phone">
                    <Phone size={16} />
                  </div>
                  <div className="social-btn-meta">
                    <span className="social-btn-label">Phone / WhatsApp</span>
                    <span className="social-btn-value">{personal.phone}</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

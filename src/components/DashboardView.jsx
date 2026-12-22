import React, { useState } from 'react';
import { 
  GraduationCap, 
  Flame, 
  Award, 
  Briefcase, 
  Code, 
  Sparkles, 
  Terminal, 
  TrendingUp, 
  CheckCircle2, 
  ExternalLink, 
  FileText, 
  Compass, 
  Activity,
  Layers,
  Cpu,
  BrainCircuit,
  Database
} from 'lucide-react';

export default function DashboardView({ portfolioData, onOpenProjectModal }) {
  const { metrics, technicalSkills, currentlyLearning, projects, internships, education, personal } = portfolioData;
  const [activeSkillCategory, setActiveSkillCategory] = useState('all');

  const getMetricIcon = (iconName) => {
    switch (iconName) {
      case 'GraduationCap': return <GraduationCap size={22} />;
      case 'Flame': return <Flame size={22} />;
      case 'Award': return <Award size={22} />;
      case 'Briefcase': return <Briefcase size={22} />;
      case 'Code': return <Code size={22} />;
      case 'Sparkles': return <Sparkles size={22} />;
      default: return <Activity size={22} />;
    }
  };

  return (
    <div className="dashboard-section">
      <div className="container">
        {/* Cockpit Card Header */}
        <div className="cockpit-card">
          <div className="cockpit-header">
            <div className="cockpit-title-group">
              <div className="cockpit-icon-glow">
                <BrainCircuit size={28} />
              </div>
              <div>
                <h2 className="cockpit-title">Executive Developer Dashboard</h2>
                <p className="cockpit-subtitle">
                  Real-time engineering profile, academic indicators, project matrix & AI learning roadmap
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
              <span className="hero-status-pill" style={{ margin: 0 }}>
                <span className="pulse-dot"></span>
                <span>Active Profile: {personal.title}</span>
              </span>
              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="resume-top-btn"
                style={{ padding: '0.45rem 1rem', fontSize: '0.82rem' }}
              >
                <FileText size={15} />
                <span>Resume Link</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>

          {/* KPI Stat Cards Grid */}
          <div className="cockpit-kpi-grid">
            {metrics.map((m) => (
              <div key={m.id} className="kpi-tile">
                <div className="kpi-top">
                  <span className="kpi-icon-pill">
                    {getMetricIcon(m.icon)}
                  </span>
                  <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-secondary)' }}>
                    KPI
                  </span>
                </div>
                <div className="kpi-value">{m.value}</div>
                <div className="kpi-label">{m.label}</div>
                <div className="kpi-subtext">{m.subtext}</div>
              </div>
            ))}
          </div>

          {/* Dual Panel Grid: Currently Learning Radar & Skills Proficiency */}
          <div className="dashboard-columns">
            {/* Panel 1: Currently Learning Radar */}
            <div className="panel-card">
              <div className="panel-header">
                <h3 className="panel-title">
                  <TrendingUp size={18} color="var(--accent-secondary)" />
                  <span>Currently Learning & AI Specializations</span>
                </h3>
                <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-primary)' }}>
                  Active Focus
                </span>
              </div>

              <div className="learning-list">
                {currentlyLearning.map((item) => (
                  <div key={item.title} className="learning-card">
                    <div className="learning-top">
                      <div className="learning-name">{item.title}</div>
                      <span className="learning-badge">{item.status}</span>
                    </div>
                    <p className="learning-desc">{item.description}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      <span>{item.category}</span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{item.progress}% Depth</span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-bar-fill" style={{ width: `${item.progress}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Panel 2: Technical Skills Matrix & Soft Skills */}
            <div className="panel-card">
              <div className="panel-header">
                <h3 className="panel-title">
                  <Terminal size={18} color="var(--accent-primary)" />
                  <span>Core Tech Stack Proficiency</span>
                </h3>
                <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                  Assessed Skills
                </span>
              </div>

              <div className="skill-bars-list" style={{ marginBottom: '1.75rem' }}>
                <div className="skill-bar-item">
                  <div className="skill-bar-meta">
                    <span className="skill-name">Python & DSA</span>
                    <span className="skill-percent">92%</span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-bar-fill" style={{ width: '92%' }}></div>
                  </div>
                </div>

                <div className="skill-bar-item">
                  <div className="skill-bar-meta">
                    <span className="skill-name">Flask Backend Architecture</span>
                    <span className="skill-percent">90%</span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-bar-fill" style={{ width: '90%' }}></div>
                  </div>
                </div>

                <div className="skill-bar-item">
                  <div className="skill-bar-meta">
                    <span className="skill-name">React.js & Modern Frontend</span>
                    <span className="skill-percent">86%</span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-bar-fill" style={{ width: '86%' }}></div>
                  </div>
                </div>

                <div className="skill-bar-item">
                  <div className="skill-bar-meta">
                    <span className="skill-name">MySQL Relational DB</span>
                    <span className="skill-percent">88%</span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-bar-fill" style={{ width: '88%' }}></div>
                  </div>
                </div>

                <div className="skill-bar-item">
                  <div className="skill-bar-meta">
                    <span className="skill-name">Machine Learning & Data (Pandas/NumPy)</span>
                    <span className="skill-percent">87%</span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-bar-fill" style={{ width: '87%' }}></div>
                  </div>
                </div>
              </div>

              {/* Soft Skills Section */}
              <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.85rem', color: 'var(--text-secondary)' }}>
                  Professional Soft Skills
                </h4>
                <div className="soft-skills-cloud">
                  {technicalSkills.softSkills.map((skill) => (
                    <span key={skill} className="soft-skill-chip" style={{ fontSize: '0.78rem', padding: '0.35rem 0.75rem' }}>
                      <CheckCircle2 size={13} color="var(--accent-secondary)" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Quick Project Showcase Cards within Dashboard */}
          <div style={{ marginTop: '2.5rem', paddingTop: '1.75rem', borderTop: '1px solid var(--border-subtle)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                Featured Engineering Repositories
              </h3>
              <a href="#projects" style={{ fontSize: '0.85rem', color: 'var(--accent-primary)', fontWeight: 600 }}>
                View all in portfolio &rarr;
              </a>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
              {projects.map((proj) => (
                <div
                  key={proj.id}
                  className="learning-card"
                  style={{ cursor: 'pointer' }}
                  onClick={() => onOpenProjectModal(proj)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                    <span style={{ fontSize: '0.72rem', color: 'var(--accent-secondary)', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                      {proj.category}
                    </span>
                    <ExternalLink size={14} color="var(--text-muted)" />
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
                    {proj.title}
                  </div>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.4, marginBottom: '0.65rem' }}>
                    {proj.summary}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                    {proj.skills.slice(0, 3).map((sk) => (
                      <span key={sk} style={{ fontSize: '0.68rem', padding: '0.15rem 0.4rem', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', color: 'var(--text-secondary)' }}>
                        {sk}
                      </span>
                    ))}
                    {proj.skills.length > 3 && (
                      <span style={{ fontSize: '0.68rem', padding: '0.15rem 0.4rem', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', color: 'var(--text-muted)' }}>
                        +{proj.skills.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

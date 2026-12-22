import React, { useState } from 'react';
import { 
  Code2, 
  Database, 
  Layout, 
  Server, 
  Cpu, 
  GitBranch, 
  CheckCircle2, 
  TrendingUp, 
  Sparkles,
  Layers,
  Flame
} from 'lucide-react';

export default function Skills({ portfolioData }) {
  const { technicalSkills, currentlyLearning } = portfolioData;
  const [selectedFilter, setSelectedFilter] = useState('all');

  const categories = [
    { id: 'all', label: 'All Capabilities' },
    { id: 'programming', label: 'Programming & DSA' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend & DB' },
    { id: 'ai', label: 'AI & Machine Learning' },
    { id: 'learning', label: 'Currently Learning' },
  ];

  return (
    <section id="skills" className="section" style={{ background: 'rgba(0,0,0,0.1)' }}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <Code2 size={14} />
            <span>Technical Proficiencies</span>
          </div>
          <h2 className="section-title">Technical Skills & Expertise</h2>
          <p className="section-subtitle">
            A comprehensive spectrum of programming languages, frameworks, databases, and AI tooling.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="skills-tabs">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`skill-tab-btn ${selectedFilter === cat.id ? 'active' : ''}`}
              onClick={() => setSelectedFilter(cat.id)}
            >
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="skills-category-grid">
          {/* Programming & DSA */}
          {(selectedFilter === 'all' || selectedFilter === 'programming') && (
            <div className="skill-cat-card">
              <div className="skill-cat-head">
                <div className="skill-cat-icon">
                  <Code2 size={20} />
                </div>
                <h3 className="skill-cat-title">Programming & DSA</h3>
              </div>
              <div className="skill-bars-list">
                {technicalSkills.programming.map((skill) => (
                  <div key={skill.name} className="skill-bar-item">
                    <div className="skill-bar-meta">
                      <div className="skill-name-wrap">
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-tag">{skill.tag}</span>
                      </div>
                      <span className="skill-percent">{skill.level}%</span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-bar-fill" style={{ width: `${skill.level}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Frontend */}
          {(selectedFilter === 'all' || selectedFilter === 'frontend') && (
            <div className="skill-cat-card">
              <div className="skill-cat-head">
                <div className="skill-cat-icon">
                  <Layout size={20} />
                </div>
                <h3 className="skill-cat-title">Frontend Development</h3>
              </div>
              <div className="skill-bars-list">
                {technicalSkills.frontend.map((skill) => (
                  <div key={skill.name} className="skill-bar-item">
                    <div className="skill-bar-meta">
                      <div className="skill-name-wrap">
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-tag">{skill.tag}</span>
                      </div>
                      <span className="skill-percent">{skill.level}%</span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-bar-fill" style={{ width: `${skill.level}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Backend & Database */}
          {(selectedFilter === 'all' || selectedFilter === 'backend') && (
            <div className="skill-cat-card">
              <div className="skill-cat-head">
                <div className="skill-cat-icon">
                  <Server size={20} />
                </div>
                <h3 className="skill-cat-title">Backend & Database</h3>
              </div>
              <div className="skill-bars-list">
                {technicalSkills.backend.map((skill) => (
                  <div key={skill.name} className="skill-bar-item">
                    <div className="skill-bar-meta">
                      <div className="skill-name-wrap">
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-tag">{skill.tag}</span>
                      </div>
                      <span className="skill-percent">{skill.level}%</span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-bar-fill" style={{ width: `${skill.level}%` }}></div>
                    </div>
                  </div>
                ))}

                {technicalSkills.database.map((skill) => (
                  <div key={skill.name} className="skill-bar-item">
                    <div className="skill-bar-meta">
                      <div className="skill-name-wrap">
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-tag">{skill.tag}</span>
                      </div>
                      <span className="skill-percent">{skill.level}%</span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-bar-fill" style={{ width: `${skill.level}%` }}></div>
                    </div>
                  </div>
                ))}

                {technicalSkills.tools.map((skill) => (
                  <div key={skill.name} className="skill-bar-item">
                    <div className="skill-bar-meta">
                      <div className="skill-name-wrap">
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-tag">{skill.tag}</span>
                      </div>
                      <span className="skill-percent">{skill.level}%</span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-bar-fill" style={{ width: `${skill.level}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* AI & Machine Learning */}
          {(selectedFilter === 'all' || selectedFilter === 'ai') && (
            <div className="skill-cat-card">
              <div className="skill-cat-head">
                <div className="skill-cat-icon">
                  <Cpu size={20} />
                </div>
                <h3 className="skill-cat-title">Artificial Intelligence & ML</h3>
              </div>
              <div className="skill-bars-list">
                {technicalSkills.ai.map((skill) => (
                  <div key={skill.name} className="skill-bar-item">
                    <div className="skill-bar-meta">
                      <div className="skill-name-wrap">
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-tag">{skill.tag}</span>
                      </div>
                      <span className="skill-percent">{skill.level}%</span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-bar-fill" style={{ width: `${skill.level}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Currently Learning Section */}
          {(selectedFilter === 'all' || selectedFilter === 'learning') && (
            <div className="skill-cat-card" style={{ gridColumn: selectedFilter === 'learning' ? '1 / -1' : 'span 1' }}>
              <div className="skill-cat-head">
                <div className="skill-cat-icon" style={{ color: 'var(--accent-amber)' }}>
                  <TrendingUp size={20} />
                </div>
                <h3 className="skill-cat-title">Currently Learning (Hot Skills)</h3>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {currentlyLearning.map((item) => (
                  <div key={item.title} style={{ padding: '0.65rem 0.85rem', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-sm)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.2rem' }}>
                      <strong style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>{item.title}</strong>
                      <span className="learning-badge" style={{ fontSize: '0.68rem' }}>{item.status}</span>
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Soft Skills Card */}
          <div className="skill-cat-card" style={{ gridColumn: selectedFilter === 'all' ? 'span 1' : 'span 1' }}>
            <div className="skill-cat-head">
              <div className="skill-cat-icon" style={{ color: 'var(--accent-emerald)' }}>
                <Sparkles size={20} />
              </div>
              <h3 className="skill-cat-title">Professional Soft Skills</h3>
            </div>
            <div className="soft-skills-cloud">
              {technicalSkills.softSkills.map((skill) => (
                <div key={skill} className="soft-skill-chip">
                  <CheckCircle2 size={14} color="var(--accent-emerald)" />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

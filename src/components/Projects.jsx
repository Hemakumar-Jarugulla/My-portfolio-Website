import React, { useState } from 'react';
import { 
  FolderGit2, 
  Search, 
  ExternalLink, 
  CheckCircle2, 
  Sparkles, 
  Layers, 
  ArrowUpRight,
  Info
} from 'lucide-react';
import { GithubIcon } from './Icons';

export default function Projects({ portfolioData, onOpenProjectModal }) {
  const { projects } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'AI & Data Science', 'Full Stack & Web', 'Systems & Backend'];

  const filteredProjects = projects.filter((proj) => {
    const matchesCategory = selectedCategory === 'All' || proj.category === selectedCategory;
    const matchesSearch = 
      proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <FolderGit2 size={14} />
            <span>Featured Works</span>
          </div>
          <h2 className="section-title">Engineered Projects</h2>
          <p className="section-subtitle">
            Explore practical implementations in Machine Learning, Full Stack Web Development, and Banking Systems.
          </p>
        </div>

        {/* Filter Controls & Search */}
        <div className="projects-controls">
          <div className="filter-pills">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="projects-search-box">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              placeholder="Search by skill (e.g. Flask, ML, React)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-card-header">
                <span className="project-category-badge">
                  {project.category}
                </span>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-subtitle">{project.subtitle}</p>
              </div>

              <div className="project-body">
                <p className="project-description">
                  {project.summary}
                </p>

                {/* Key Highlights */}
                <ul className="project-features-list">
                  {project.highlights.map((h, idx) => (
                    <li key={idx} className="project-feature-item">
                      <CheckCircle2 size={15} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                {/* Skills Used Tags */}
                <div className="project-skills-wrap">
                  {project.skills.map((skill) => (
                    <span key={skill} className="project-skill-pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer: Details modal trigger & GitHub profile */}
              <div className="project-card-footer">
                <button
                  className="project-footer-btn"
                  onClick={() => onOpenProjectModal(project)}
                  title="View detailed architecture & specs"
                >
                  <Info size={15} />
                  <span>View Details</span>
                </button>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-footer-btn"
                  style={{ color: 'var(--text-primary)' }}
                  title="Open GitHub Repository"
                >
                  <GithubIcon size={16} />
                  <span>Repository</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
            <p>No projects match your current filter or query. Try another keyword!</p>
          </div>
        )}
      </div>
    </section>
  );
}

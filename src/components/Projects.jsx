import React from 'react';
import { projects } from '../data/portfolioData';
import './Projects.css';

const Projects = ({ isVisible }) => {
  return (
    <section id="projects" className={isVisible ? 'section-visible' : ''}>
      <div className="section-header">
        <span className="section-tag">Portfolio</span>
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-description">
          Real-world applications demonstrating backend engineering excellence
        </p>
      </div>
      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-content">
              <div className="project-header">
                {project.iconImage ? (
                  <img src={project.iconImage} alt="" className="project-icon-image" />
                ) : (
                  <span className="project-icon">{project.icon}</span>
                )}
                <span className="project-year">{project.year}</span>
              </div>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              {project.highlights && (
                <ul className="project-highlights">
                  {project.highlights.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              )}
              <div className="project-tech">
                {project.tech.map((tech, index) => (
                  <span key={index} className="tech-tag">{tech}</span>
                ))}
              </div>
              {project.github ? (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                  View Code <span className="arrow">→</span>
                </a>
              ) : (
                <span className="project-link project-link-disabled">Private Project</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;

import React from 'react';
import { experiences } from '../data/portfolioData';
import './Experience.css';

const Experience = ({ isVisible }) => {
  return (
    <section id="experience" className={isVisible ? 'section-visible' : ''}>
      <div className="section-header">
        <span className="section-tag">Career Journey</span>
        <h2 className="section-title">Experience</h2>
        <p className="section-description">
          Professional development in backend engineering
        </p>
      </div>
      <div className="timeline">
        {experiences.map((exp, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-content">
              <div className="timeline-period">{exp.period}</div>
              <h3>{exp.title}</h3>
              <div className="timeline-company">{exp.company}</div>
              <ul>
                {exp.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;

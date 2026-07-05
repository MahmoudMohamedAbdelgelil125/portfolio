import React from 'react';
import { education } from '../data/portfolioData';
import './Education.css';

const Education = ({ isVisible }) => {
  return (
    <section id="education" className={isVisible ? 'section-visible' : ''}>
      <div className="section-header">
        <span className="section-tag">Academic Background</span>
        <h2 className="section-title">Education</h2>
        <p className="section-description">
          Building a strong foundation in computer science
        </p>
      </div>
      <div className="education-grid">
        {education.map((edu, index) => (
          <div key={index} className="education-card">
            <div className="education-period">{edu.period}</div>
            <h3>{edu.degree}</h3>
            <div className="education-meta">
              <span className="education-institution">{edu.institution}</span>
              <span className="education-gpa">GPA {edu.gpa}</span>
            </div>
            <ul>
              {edu.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;

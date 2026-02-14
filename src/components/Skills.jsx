import React from 'react';
import { skills } from '../data/portfolioData';
import './Skills.css';

const Skills = ({ isVisible }) => {
  return (
    <section id="skills" className={isVisible ? 'section-visible' : ''}>
      <div className="section-header">
        <span className="section-tag">Technical Arsenal</span>
        <h2 className="section-title">Skills & Expertise</h2>
        <p className="section-description">
          Building robust backend systems with modern technologies and best practices
        </p>
      </div>
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div key={index} className="skill-card">
            <span className="skill-icon">{skill.icon}</span>
            <h3>{skill.category}</h3>
            <ul className="skill-list">
              {skill.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;

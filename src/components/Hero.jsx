import React from 'react';
import { personalInfo, stats } from '../data/portfolioData';
import './Hero.css';

const Hero = ({ scrollToSection }) => {
  return (
    <section className="hero" id="home">
      <div className="hero-container">
        <div className="hero-content">
          <span className="hero-tag">{personalInfo.title}</span>
          <h1 className="hero-title">{personalInfo.name}</h1>
          <div className="hero-subtitle">{personalInfo.tagline}</div>
          <p className="hero-description">{personalInfo.description}</p>

          <div className="hero-stats">
            {stats.map((stat, index) => (
              <div key={index} className="stat">
                <span className="stat-number">{stat.number}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>

          <div className="hero-cta">
            <button
              className="btn btn-primary"
              onClick={() => scrollToSection('contact')}
            >
              Get In Touch
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => scrollToSection('projects')}
            >
              View Projects
            </button>
            <a
              href={personalInfo.resume}
              download
              className="btn btn-outline"
            >
              Download Resume
            </a>
          </div>
        </div>

        <div className="hero-image-container">
          <div className="hero-image-wrapper">
            <img
              src={personalInfo.photo}
              alt={personalInfo.name}
              className="hero-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

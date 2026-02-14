import React from 'react';
import { personalInfo } from '../data/portfolioData';
import './Contact.css';

const Contact = ({ isVisible }) => {
  const contactItems = [
    {
      icon: '📧',
      title: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`
    },
    {
      icon: '📱',
      title: 'Phone',
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`
    },
    {
      icon: '💼',
      title: 'LinkedIn',
      value: 'View Profile',
      href: personalInfo.linkedin
    },
    {
      icon: '⚡',
      title: 'GitHub',
      value: 'View Portfolio',
      href: personalInfo.github
    }
  ];

  return (
    <section id="contact" className={isVisible ? 'section-visible' : ''}>
      <div className="section-header">
        <span className="section-tag">Let's Connect</span>
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-description">
          Open to backend engineering opportunities and collaborations
        </p>
      </div>
      <div className="contact-grid">
        {contactItems.map((item, index) => (
          <div key={index} className="contact-card">
            <span className="contact-icon">{item.icon}</span>
            <h4>{item.title}</h4>
            <a 
              href={item.href} 
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            >
              {item.value}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Contact;

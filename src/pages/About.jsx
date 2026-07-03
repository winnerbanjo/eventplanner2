import React, { useState, useEffect } from 'react';
import { getContactInfo } from '../db';
import { Target, Eye, ShieldCheck, HeartHandshake, Sparkles } from 'lucide-react';

// Sparkle SVG Component for animations
const SparkleSVG = ({ className }) => (
  <svg className={`sparkle-particle ${className}`} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
  </svg>
);

export default function About() {
  const [contactInfo, setContactInfo] = useState({});

  useEffect(() => {
    setContactInfo(getContactInfo());
  }, []);

  const founder = contactInfo.founder || {};

  return (
    <div className="animate-fade-in">
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <h1 className="page-hero-title">About Us</h1>
          <ul className="breadcrumbs">
            <li><a href="/">Home</a></li>
            <li>/</li>
            <li className="breadcrumb-active">About Us</li>
          </ul>
        </div>
      </section>

      {/* Brand Story */}
      <section className="section-padding">
        <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
          <span className="subtitle">Our Story</span>
          <h2 className="section-title">The Riam Events Experience</h2>
          <p className="lead-text" style={{ lineHeight: '1.9', marginBottom: '30px' }}>
            {contactInfo.aboutLong}
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
            We handle everything from minor vendor alignments to overseeing massive guest layouts of up to 1,500 people. Our operations cover key regions in Nigeria, specifically Lagos and Abeokuta. We pride ourselves on structured planning, creative coordination, and delivering client peace of mind.
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="container">
          <div className="vision-mission-grid">
            <div className="about-block-card glass-panel">
              <h3 className="about-block-title">
                <Eye size={24} color="var(--secondary-color)" />
                Our Vision
              </h3>
              <p className="about-block-desc">
                {contactInfo.vision}
              </p>
            </div>
            
            <div className="about-block-card glass-panel">
              <h3 className="about-block-title">
                <Target size={24} color="var(--secondary-color)" />
                Our Mission
              </h3>
              <p className="about-block-desc">
                {contactInfo.mission}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Profile */}
      <section className="section-padding founder-section">
        <div className="container">
          <div className="section-title-wrapper">
            <span className="subtitle">Behind The Brand</span>
            <h2 className="section-title">Meet Our Founder</h2>
          </div>

          <div className="founder-grid">
            <div className="premium-video-wrapper">
              <div className="video-decorator video-decorator-gold" />
              <div className="video-decorator video-decorator-purple" />
              
              <div className="sparkles-container">
                <SparkleSVG className="sparkle-1" />
                <SparkleSVG className="sparkle-2" />
                <SparkleSVG className="sparkle-3" />
              </div>
              
              <div className="premium-video-card">
                <iframe 
                  src="https://www.instagram.com/p/DYeUQmcNZ12/embed" 
                  title="Mariam - Founder of Riam Events Video"
                  scrolling="no"
                  allowtransparency="true"
                  allow="encrypted-media"
                />
              </div>
            </div>
            <div>
              <h3 className="founder-name">{founder.name}</h3>
              <div className="founder-role">{founder.role}</div>
              <p className="founder-bio">
                {founder.bio}
              </p>
              <div className="founder-quote">
                "{founder.personalMessage}"
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="container">
          <div className="section-title-wrapper">
            <span className="subtitle">How We Work</span>
            <h2 className="section-title">Our Core Values</h2>
            <p className="lead-text">
              These principles define every vendor meeting, coordination spreadsheet, and live event setup we execute.
            </p>
          </div>

          <div className="why-choose-list" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: '40px' }}>
            {(contactInfo.values || []).map((val, idx) => (
              <div key={idx} className="about-block-card glass-panel" style={{ padding: '30px' }}>
                <h3 className="why-point-title" style={{ marginBottom: '12px' }}>
                  {idx % 3 === 0 ? <Sparkles size={20} /> : idx % 3 === 1 ? <ShieldCheck size={20} /> : <HeartHandshake size={20} />}
                  {val.title}
                </h3>
                <p className="why-point-desc" style={{ fontSize: '14px', lineHeight: '1.6' }}>{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

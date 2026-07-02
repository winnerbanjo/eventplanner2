import React from 'react';
import { processSteps } from '../data';
import { HelpCircle, ChevronRight, CalendarCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Process() {
  return (
    <div className="animate-fade-in">
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <h1 className="page-hero-title">Our Process</h1>
          <ul className="breadcrumbs">
            <li><a href="/">Home</a></li>
            <li>/</li>
            <li className="breadcrumb-active">Our Process</li>
          </ul>
        </div>
      </section>

      {/* Intro */}
      <section className="section-padding">
        <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
          <span className="subtitle">Step-by-Step Flow</span>
          <h2 className="section-title">How We Craft Your Memories</h2>
          <p className="lead-text">
            Planning a wedding, naming ceremony, or birthday requires structure. Here is our 9-step event timeline that guarantees a calm planning experience and flawless delivery.
          </p>
        </div>
      </section>

      {/* Full Timeline */}
      <section className="section-padding" style={{ backgroundColor: '#FFFFFF', paddingTop: '40px' }}>
        <div className="container">
          <div className="timeline">
            {processSteps.map((proc, index) => (
              <div 
                key={proc.step} 
                className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
              >
                <div className="timeline-card glass-panel">
                  <div className="timeline-step-num">0{proc.step}</div>
                  <h3 style={{ color: 'var(--primary-color)' }}>{proc.title}</h3>
                  <p style={{ marginTop: '8px', lineHeight: '1.7', fontSize: '14px' }}>
                    {proc.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '60px' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', marginBottom: '20px' }}>
              Ready to take the first step?
            </h3>
            <Link to="/request-quote" className="btn btn-primary">
              <CalendarCheck size={16} />
              Book Your Free Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

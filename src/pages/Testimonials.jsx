import React, { useState, useEffect } from 'react';
import { getTestimonials } from '../db';
import { Quote, Star } from 'lucide-react';

export default function Testimonials() {
  const [testimonialsList, setTestimonialsList] = useState([]);

  useEffect(() => {
    setTestimonialsList(getTestimonials());
  }, []);

  return (
    <div className="animate-fade-in">
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <h1 className="page-hero-title">Client Testimonials</h1>
          <ul className="breadcrumbs">
            <li><a href="/">Home</a></li>
            <li>/</li>
            <li className="breadcrumb-active">Testimonials</li>
          </ul>
        </div>
      </section>

      {/* Testimonials List */}
      <section className="section-padding">
        <div className="container">
          <div className="section-title-wrapper">
            <span className="subtitle">Real Experiences</span>
            <h2 className="section-title">What Our Clients Say</h2>
            <p className="lead-text">
              Read direct feedback from brides, corporate hosts, and celebrants who trusted Riam Events with their special occasions.
            </p>
          </div>

          {testimonialsList.length > 0 ? (
            <div className="portfolio-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
              {testimonialsList.map((test) => (
                <div key={test.id} className="about-block-card glass-panel" style={{ display: 'flex', flexDirection: 'column', position: 'relative' }}>
                  {/* Gold Quote Mark */}
                  <div className="testimonial-quote-icon" style={{ textAlign: 'left', margin: '0 0 10px 0' }}>“</div>
                  
                  {/* Rating Stars */}
                  <div style={{ display: 'flex', gap: '4px', color: 'var(--secondary-color)', marginBottom: '16px' }}>
                    {[...Array(test.rating || 5)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>

                  <p style={{ fontStyle: 'italic', fontSize: '16px', color: 'var(--text-dark)', lineHeight: '1.7', marginBottom: '24px', flexGrow: '1' }}>
                    "{test.message}"
                  </p>

                  <div style={{ borderTop: '1px solid rgba(124, 16, 100, 0.05)', paddingTop: '16px' }}>
                    <div style={{ fontWeight: '700', fontSize: '16px', color: 'var(--primary-color)' }}>
                      {test.clientName}
                    </div>
                    <div style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-muted)', marginTop: '2px' }}>
                      {test.role}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-data-msg glass-panel">
              No client reviews are available at the moment.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

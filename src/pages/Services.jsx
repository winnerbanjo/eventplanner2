import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Calendar, Clock, HelpCircle, Users, Shield, Heart } from 'lucide-react';
import { services } from '../data';

// Dynamic helper to match service IDs to SVG icon templates
const getIcon = (id, size = 32) => {
  switch (id) {
    case 'event-planning': return <Calendar size={size} />;
    case 'event-coordination': return <Clock size={size} />;
    case 'event-consultation': return <HelpCircle size={size} />;
    case 'ushering-services': return <Users size={size} />;
    case 'bouncers-security': return <Shield size={size} />;
    case 'vendor-sourcing': return <Heart size={size} />;
    default: return <Calendar size={size} />;
  }
};

export default function Services() {
  return (
    <div className="animate-fade-in">
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <h1 className="page-hero-title">Our Services</h1>
          <ul className="breadcrumbs">
            <li><a href="/">Home</a></li>
            <li>/</li>
            <li className="breadcrumb-active">Services</li>
          </ul>
        </div>
      </section>

      {/* Intro */}
      <section className="section-padding reveal">
        <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
          <span className="subtitle">Expert Event Management</span>
          <h2 className="section-title">Tailored Solutions for Every Celebration</h2>
          <p className="lead-text">
            Riam Events delivers professional structuring, styling supervision, and robust on-site support. Choose the tier that matches your planning progress.
          </p>
        </div>
      </section>

      {/* Services Detailed List */}
      <section className="section-padding" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="container">
          <div className="services-detail-list">
            {services.map((service, idx) => (
              <div key={service.id} className={`service-detail-row reveal ${idx % 2 === 0 ? 'reveal-left' : 'reveal-right'}`}>
                {/* Text Content */}
                <div className="service-detail-content">
                  <div className="service-icon-box" style={{ margin: '0 0 16px 0', width: '50px', height: '50px' }}>
                    {getIcon(service.id, 20)}
                  </div>
                  <h2 className="service-detail-title">{service.title}</h2>
                  <p className="service-detail-desc">{service.description}</p>
                  
                  <h3 style={{ fontStyle: 'normal', fontSize: '15px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px', marginTop: '10px' }}>
                    What's Included:
                  </h3>
                  <ul className="service-features-list">
                    {service.features.map((feature, fIdx) => (
                      <li key={fIdx} className="service-feature-item">
                        <Check size={16} className="service-feature-icon" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link to={service.ctaLink} className="btn btn-primary" style={{ alignSelf: 'flex-start', marginTop: '15px' }}>
                    {service.ctaText}
                  </Link>
                </div>

                {/* Media Image */}
                <div className="service-detail-image-box">
                  <img src={service.image} alt={service.title} className="service-detail-img" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

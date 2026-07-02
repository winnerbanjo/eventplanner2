import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPortfolio, getTestimonials } from '../db';
import { Calendar, MapPin, Users, Heart, Award, ArrowLeft, CalendarDays } from 'lucide-react';
import Lightbox from '../components/Lightbox';

export default function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [testimonial, setTestimonial] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    const list = getPortfolio();
    const foundEvent = list.find(item => item.id === id);
    setEvent(foundEvent || null);

    if (foundEvent && foundEvent.testimonialId) {
      const tests = getTestimonials();
      const test = tests.find(t => t.id === foundEvent.testimonialId);
      setTestimonial(test || null);
    } else {
      setTestimonial(null);
    }
  }, [id]);

  if (!event) {
    return (
      <div className="container" style={{ padding: '160px 24px 100px 24px', textAlign: 'center' }}>
        <h2 className="section-title">Event Not Found</h2>
        <p className="lead-text" style={{ marginBottom: '20px' }}>The portfolio event you are looking for does not exist or has been removed.</p>
        <Link to="/portfolio" className="btn btn-primary">
          Back to Portfolio
        </Link>
      </div>
    );
  }

  // Lightbox nav helpers
  const handleOpenLightbox = (index) => setLightboxIndex(index);
  const handleCloseLightbox = () => setLightboxIndex(null);
  const handlePrevImage = () => {
    setLightboxIndex((prev) => (prev - 1 + event.gallery.length) % event.gallery.length);
  };
  const handleNextImage = () => {
    setLightboxIndex((prev) => (prev + 1) % event.gallery.length);
  };

  return (
    <div className="animate-fade-in">
      {/* Dynamic Header */}
      <section className="page-hero">
        <div className="container">
          <span style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '13px', color: 'var(--secondary-color)', fontWeight: '700' }}>
            {event.category}
          </span>
          <h1 className="page-hero-title" style={{ marginTop: '8px' }}>{event.title}</h1>
          <ul className="breadcrumbs">
            <li><Link to="/">Home</Link></li>
            <li>/</li>
            <li><Link to="/portfolio">Portfolio</Link></li>
            <li>/</li>
            <li className="breadcrumb-active">{event.title}</li>
          </ul>
        </div>
      </section>

      {/* Main Details Body */}
      <section className="section-padding">
        <div className="container">
          {/* Back button */}
          <Link to="/portfolio" className="btn-text" style={{ marginBottom: '40px' }}>
            <ArrowLeft size={16} />
            Back to Portfolio
          </Link>

          <div className="event-details-grid">
            {/* Left Main column */}
            <div className="event-details-main">
              <div className="event-details-cover-box">
                <img src={event.coverImage} alt={event.title} className="event-details-cover" />
              </div>

              <div className="event-details-text">
                <h2>Project Overview</h2>
                <p>{event.summary}</p>
                
                {/* Seed descriptive paragraph depending on event */}
                <p>
                  To deliver a flawless outcome, the Riam Events team conducted standard pre-event briefings with all selected catering, decor, photography, and sound vendors. This guaranteed that the event schedule was maintained, load-ins were completed on time, and emergency buffers were placed for immediate response. The final execution flowed seamlessly from guest arrival and table seating, right through the reception banquet protocols and close-outs.
                </p>
              </div>

              {/* Gallery Section */}
              {event.gallery && event.gallery.length > 0 && (
                <div className="event-gallery-section">
                  <h3>Event Gallery</h3>
                  <div className="masonry-gallery">
                    {event.gallery.map((img, idx) => (
                      <div 
                        key={idx} 
                        className="gallery-thumbnail-box"
                        onClick={() => handleOpenLightbox(idx)}
                      >
                        <img src={img} alt={`Gallery item ${idx + 1}`} className="gallery-thumbnail" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Client Testimonial Subsegment */}
              {testimonial && (
                <div className="about-block-card glass-panel" style={{ marginTop: '40px', borderLeft: '4px solid var(--secondary-color)' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px' }}>
                    Client's Feedback
                  </h3>
                  <p style={{ fontStyle: 'italic', color: 'var(--text-dark)', marginBottom: '12px', fontSize: '15px' }}>
                    "{testimonial.message}"
                  </p>
                  <div style={{ fontWeight: '700', fontSize: '14px', color: 'var(--text-dark)' }}>
                    - {testimonial.clientName}
                  </div>
                  <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-muted)' }}>
                    {testimonial.role}
                  </div>
                </div>
              )}
            </div>

            {/* Right Sidebar specs column */}
            <div className="event-details-sidebar glass-panel">
              <h3 className="sidebar-spec-title">Event Specifications</h3>
              <ul className="sidebar-spec-list">
                {event.hashtag && (
                  <li className="sidebar-spec-item">
                    <span className="sidebar-spec-label">Event Hashtag</span>
                    <span className="sidebar-spec-value hashtag">{event.hashtag}</span>
                  </li>
                )}
                <li className="sidebar-spec-item">
                  <span className="sidebar-spec-label">Client Name</span>
                  <span className="sidebar-spec-value">{event.client}</span>
                </li>
                <li className="sidebar-spec-item">
                  <span className="sidebar-spec-label">Service Nature</span>
                  <span className="sidebar-spec-value">{event.nature}</span>
                </li>
                <li className="sidebar-spec-item">
                  <span className="sidebar-spec-label">Date Completed</span>
                  <span className="sidebar-spec-value">{event.date}</span>
                </li>
                <li className="sidebar-spec-item">
                  <span className="sidebar-spec-label">Venue</span>
                  <span className="sidebar-spec-value">{event.venue}</span>
                </li>
                <li className="sidebar-spec-item">
                  <span className="sidebar-spec-label">Location</span>
                  <span className="sidebar-spec-value">{event.location}</span>
                </li>
                <li className="sidebar-spec-item">
                  <span className="sidebar-spec-label">Guest Count</span>
                  <span className="sidebar-spec-value">{event.guestCapacity} Attendees</span>
                </li>
              </ul>

              <Link 
                to={`/request-quote?service=${event.serviceType === 'Full Planning' ? 'planning' : 'coordination'}&event=${event.id}`} 
                className="btn btn-primary" 
                style={{ width: '100%', marginTop: '10px' }}
              >
                <CalendarDays size={16} />
                Plan An Event Like This
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Component */}
      {lightboxIndex !== null && (
        <Lightbox 
          images={event.gallery}
          currentIndex={lightboxIndex}
          onClose={handleCloseLightbox}
          onPrev={handlePrevImage}
          onNext={handleNextImage}
        />
      )}
    </div>
  );
}

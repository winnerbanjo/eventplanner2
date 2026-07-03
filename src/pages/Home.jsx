import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, HelpCircle, Users, Shield, Heart, ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, MessageSquare } from 'lucide-react';
import { getPortfolio, getTestimonials, getContactInfo } from '../db';
import { services, processSteps, brandInfo } from '../data';

// Sparkle SVG Component for animations
const SparkleSVG = ({ className }) => (
  <svg className={`sparkle-particle ${className}`} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
  </svg>
);

// Helper to map icon names to Lucide icons
const getServiceIcon = (name) => {
  switch (name) {
    case 'Calendar': return <Calendar size={24} />;
    case 'Clock': return <Clock size={24} />;
    case 'HelpCircle': return <HelpCircle size={24} />;
    case 'Users': return <Users size={24} />;
    case 'Shield': return <Shield size={24} />;
    case 'Heart': return <Heart size={24} />;
    default: return <Calendar size={24} />;
  }
};

export default function Home() {
  const [featuredEvents, setFeaturedEvents] = useState([]);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [testimonialsList, setTestimonialsList] = useState([]);
  const [contactInfo, setContactInfo] = useState({});

  useEffect(() => {
    setFeaturedEvents(getPortfolio().slice(0, 3)); // Get first 3 events
    setTestimonialsList(getTestimonials());
    setContactInfo(getContactInfo());
  }, []);

  // Testimonial auto-scroll
  useEffect(() => {
    if (testimonialsList.length === 0) return;
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonialsList.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [testimonialsList]);

  const handlePrevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonialsList.length) % testimonialsList.length);
  };

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonialsList.length);
  };

  const whatsappUrl = `https://wa.me/2349034407556?text=Hello%20Riam%20Events%2C%20I%20would%20like%20to%20book%20a%20consultation%20for%20my%20upcoming%20event.`;

  return (
    <div className="animate-fade-in">
      {/* 1. HERO SECTION */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content reveal reveal-left">
            <span className="hero-tagline">Riam Events</span>
            <h1 className="hero-title">
              Crafting <span>Memories</span>,<br />
              One Event at a Time
            </h1>
            <p className="hero-description">
              Full-service event planning, coordination, consultation, staffing, and vendor sourcing for weddings, corporate events, and unforgettable celebrations.
            </p>
            <div className="hero-actions">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <Calendar size={16} />
                Book a Consultation
              </a>
              <Link to="/portfolio" className="btn btn-secondary">
                View Our Portfolio
              </Link>
            </div>
          </div>

          <div className="hero-image-wrapper reveal reveal-right">
            <img 
              src="/images/wedding_white_hug.jpg" 
              alt="Luxury Wedding Setup by Riam Events" 
              className="hero-img" 
            />
            <div className="hero-badge glass-panel">
              <span className="hero-badge-title">Premium Service</span>
              <span className="hero-badge-desc">Weddings & Galas</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST STATS SECTION */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid reveal">
            {(contactInfo.stats || []).map((stat, idx) => (
              <div key={idx} className="stat-card">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ABOUT RIAM EVENTS SECTION */}
      <section className="section-padding">
        <div className="container about-intro-grid">
          <div className="about-intro-image reveal reveal-left" style={{ position: 'relative' }}>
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
            <img 
              src="/images/wedding_traditional_wine.jpg" 
              alt="Traditional Yoruba Couple" 
              className="about-img-overlay" 
              style={{ zIndex: 3, border: '6px solid var(--white)' }}
            />
          </div>
          <div className="about-intro-text reveal reveal-right">
            <span className="subtitle">About Riam Events</span>
            <h2 className="section-title" style={{ textAlign: 'left', margin: '0 0 24px 0' }}>
              We Turn Your Dream Event Into Flawless Reality
            </h2>
            <p>
              {contactInfo.aboutLong}
            </p>
            <Link to="/about" className="btn btn-primary" style={{ marginTop: '10px' }}>
              Learn More About Us
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. SERVICES PREVIEW SECTION */}
      <section className="section-padding" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="container">
          <div className="section-title-wrapper reveal">
            <span className="subtitle">Our Offerings</span>
            <h2 className="section-title">What We Do Best</h2>
            <p className="lead-text">
              From day-of coordination to comprehensive planning packages, we supply everything needed for a seamless guest experience.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service, idx) => (
              <div key={service.id} className={`service-card glass-panel reveal reveal-delay-${(idx % 3) + 1}`}>
                <div className="service-icon-box">
                  {getServiceIcon(service.iconName)}
                </div>
                <h3 className="service-card-title">{service.title}</h3>
                <p className="service-card-desc">{service.description}</p>
                <Link to="/services" className="btn-text">
                  Learn More
                  <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED PORTFOLIO */}
      <section className="section-padding">
        <div className="container">
          <div className="section-title-wrapper reveal">
            <span className="subtitle">Past Highlights</span>
            <h2 className="section-title">Featured Celebrations</h2>
            <p className="lead-text">
              Take a look at some of the elegant weddings and intimate gatherings planned by Riam Events.
            </p>
          </div>

          <div className="portfolio-grid">
            {featuredEvents.map((event, idx) => (
              <div key={event.id} className={`portfolio-card img-zoom-hover reveal reveal-delay-${(idx % 3) + 1}`}>
                <div className="portfolio-img-box">
                  <img src={event.coverImage} alt={event.title} className="portfolio-img" />
                  <span className="portfolio-tag">{event.category}</span>
                </div>
                <div className="portfolio-body">
                  <div className="portfolio-meta">
                    <span>{event.date}</span>
                    <span>{event.guestCapacity} Guests</span>
                  </div>
                  <h3 className="portfolio-card-title">{event.title}</h3>
                  <div className="portfolio-card-hashtag">{event.hashtag || '#RiamEvents'}</div>
                  <p className="portfolio-card-summary">{event.summary}</p>
                  <Link to={`/portfolio/${event.id}`} className="btn btn-secondary" style={{ marginTop: 'auto', width: '100%' }}>
                    View Event Details
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '50px' }} className="reveal">
            <Link to="/portfolio" className="btn btn-primary">
              Browse Full Portfolio
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 5.5 WEDDING VIDEO HIGHLIGHTS */}
      <section className="section-padding" style={{ backgroundColor: '#FFFFFF', borderTop: '1px solid rgba(124, 16, 100, 0.05)' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
          <div className="reveal reveal-left">
            <span className="subtitle">Live From the Celebration</span>
            <h2 className="section-title" style={{ textAlign: 'left', margin: '0 0 20px 0' }}>Moments in Motion</h2>
            <p className="lead-text" style={{ marginBottom: '24px', fontSize: '16px', lineHeight: '1.7' }}>
              Experience the energy, the rich colors, and the flawless styling of a Riam Events wedding. We manage the details and choreograph the day so you can immerse yourself fully in the joy of your celebration.
            </p>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '30px' }}>
              <Link to="/portfolio" className="btn btn-primary">
                View Full Gallery
              </Link>
              <Link to="/request-quote" className="btn btn-secondary">
                Book Your Big Day
              </Link>
            </div>
          </div>
          
          <div className="reveal reveal-right" style={{ display: 'flex', justifyContent: 'center' }}>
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
                  src="https://www.instagram.com/p/DWeVDXMjLM6/embed" 
                  title="Wedding Video Highlight"
                  scrolling="no"
                  allowtransparency="true"
                  allow="encrypted-media"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW SECTION: RIAM FRUITS AND MORE PREVIEW */}
      <section className="section-padding" style={{ backgroundColor: '#FAF9F6', borderTop: '1px solid rgba(46, 125, 50, 0.05)', borderBottom: '1px solid rgba(46, 125, 50, 0.05)' }}>
        <div className="container">
          <div className="section-title-wrapper reveal">
            <span className="subtitle" style={{ color: '#2E7D32' }}>In-House Event Refreshment</span>
            <h2 className="section-title">Fresh Fruit Experiences for Your Events</h2>
            <p className="lead-text">
              From fruit cups and Greek yoghurt parfaits to fresh juices, pineapple boats, fruit trees, and beautiful event fruit bars, Riam Fruits and More adds freshness, color, and sweetness to your celebration.
            </p>
          </div>

          <div className="services-grid">
            <div className="service-card glass-panel reveal reveal-delay-1" style={{ borderTop: '3px solid #2E7D32' }}>
              <div className="portfolio-img-box img-zoom-hover" style={{ height: '160px', borderRadius: '8px', marginBottom: '16px' }}>
                <img src="/images/fruit_bar_setup.jpg" alt="Fruit Cups" className="portfolio-img" />
              </div>
              <h3 className="service-card-title" style={{ fontSize: '18px' }}>Fruit Cups</h3>
              <p className="service-card-desc" style={{ fontSize: '13px' }}>Freshly diced seasonal fruits layered in elegant, hygienic cups, perfect for guests.</p>
              <span style={{ fontWeight: '700', fontSize: '13px', color: '#2E7D32', marginTop: '10px' }}>Starts at ₦1,200</span>
            </div>

            <div className="service-card glass-panel reveal reveal-delay-2" style={{ borderTop: '3px solid #2E7D32' }}>
              <div className="portfolio-img-box img-zoom-hover" style={{ height: '160px', borderRadius: '8px', marginBottom: '16px' }}>
                <img src="/images/fruit_tree.jpg" alt="Greek Yoghurt Parfait" className="portfolio-img" />
              </div>
              <h3 className="service-card-title" style={{ fontSize: '18px' }}>Greek Yoghurt Parfait</h3>
              <p className="service-card-desc" style={{ fontSize: '13px' }}>Creamy Greek yoghurt layered with fresh berries, coconut flakes, granola, and nuts.</p>
              <span style={{ fontWeight: '700', fontSize: '13px', color: '#2E7D32', marginTop: '10px' }}>Starts at ₦1,500</span>
            </div>

            <div className="service-card glass-panel reveal reveal-delay-3" style={{ borderTop: '3px solid #2E7D32' }}>
              <div className="portfolio-img-box img-zoom-hover" style={{ height: '160px', borderRadius: '8px', marginBottom: '16px' }}>
                <img src="/images/services_vendor_sourcing.png" alt="Fresh Fruit Juices" className="portfolio-img" />
              </div>
              <h3 className="service-card-title" style={{ fontSize: '18px' }}>Fresh Fruit Juices</h3>
              <p className="service-card-desc" style={{ fontSize: '13px' }}>100% natural, cold-pressed fruit juices with no added sugar, water, or preservatives.</p>
              <span style={{ fontWeight: '700', fontSize: '13px', color: '#2E7D32', marginTop: '10px' }}>Starts at ₦2,000</span>
            </div>

            <div className="service-card glass-panel reveal reveal-delay-1" style={{ borderTop: '3px solid #2E7D32' }}>
              <div className="portfolio-img-box img-zoom-hover" style={{ height: '160px', borderRadius: '8px', marginBottom: '16px' }}>
                <img src="/images/services_vendor_sourcing.png" alt="Pineapple Boats" className="portfolio-img" />
              </div>
              <h3 className="service-card-title" style={{ fontSize: '18px' }}>Pineapple Boats</h3>
              <p className="service-card-desc" style={{ fontSize: '13px' }}>Delicious diced mixed fruits beautifully served inside a hollowed-out fresh pineapple.</p>
              <span style={{ fontWeight: '700', fontSize: '13px', color: '#2E7D32', marginTop: '10px' }}>Starts at ₦2,500</span>
            </div>

            <div className="service-card glass-panel reveal reveal-delay-2" style={{ borderTop: '3px solid #2E7D32' }}>
              <div className="portfolio-img-box img-zoom-hover" style={{ height: '160px', borderRadius: '8px', marginBottom: '16px' }}>
                <img src="/images/fruit_tree.jpg" alt="Fruit Trees" className="portfolio-img" />
              </div>
              <h3 className="service-card-title" style={{ fontSize: '18px' }}>Fruit Trees</h3>
              <p className="service-card-desc" style={{ fontSize: '13px' }}>A spectacular 3-to-4 foot palm-styled display stacked with colorful fresh fruit skewers.</p>
              <span style={{ fontWeight: '700', fontSize: '13px', color: '#2E7D32', marginTop: '10px' }}>Starts at ₦2,500</span>
            </div>

            <div className="service-card glass-panel reveal reveal-delay-3" style={{ borderTop: '3px solid #2E7D32' }}>
              <div className="portfolio-img-box img-zoom-hover" style={{ height: '160px', borderRadius: '8px', marginBottom: '16px' }}>
                <img src="/images/fruit_bar_setup.jpg" alt="Event Fruit Bar Setup" className="portfolio-img" />
              </div>
              <h3 className="service-card-title" style={{ fontSize: '18px' }}>Event Fruit Bar Setup</h3>
              <p className="service-card-desc" style={{ fontSize: '13px' }}>Styled fruit station, parfait stands, and display servers designed to match your event theme.</p>
              <span style={{ fontWeight: '700', fontSize: '13px', color: '#2E7D32', marginTop: '10px' }}>Custom Pricing</span>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '50px', display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }} className="reveal">
            <Link to="/fruits" className="btn btn-primary" style={{ backgroundColor: '#2E7D32', boxShadow: '0 8px 20px -8px #2E7D32' }}>
              View Fruit Menu
            </Link>
            <Link to="/request-quote?service=fruits" className="btn btn-secondary" style={{ borderColor: '#2E7D32', color: '#2E7D32' }}>
              Book Fruit Service for My Event
            </Link>
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE RIAM EVENTS */}
      <section className="section-padding why-choose">
        <div className="container why-choose-grid">
          <div className="reveal reveal-left">
            <span className="subtitle">Why Choose Us</span>
            <h2 className="section-title" style={{ textAlign: 'left', margin: '0 0 24px 0' }}>
              We Manage The Pressure So You Can Enjoy Your Day
            </h2>
            <p className="lead-text" style={{ marginBottom: '30px' }}>
              Our clients select us because of our strict standards, collaborative approach, and unwavering commitment to client comfort.
            </p>
            <div className="why-choose-list">
              {brandInfo.values.slice(0, 4).map((val, idx) => (
                <div key={idx} className="why-point">
                  <h3 className="why-point-title">
                    <CheckCircle2 size={20} />
                    {val.title}
                  </h3>
                  <p className="why-point-desc">{val.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-image-wrapper reveal reveal-right" style={{ height: '450px' }}>
            <img src="/images/wedding_igbo_red.jpg" alt="Traditional Igbo/Edo Wedding Couple" className="hero-img" />
          </div>
        </div>
      </section>

      {/* 7. OUR PROCESS PREVIEW */}
      <section className="section-padding">
        <div className="container">
          <div className="section-title-wrapper reveal">
            <span className="subtitle">Our Workflow</span>
            <h2 className="section-title">How We Plan</h2>
            <p className="lead-text">
              We guide you step-by-step through our structured planning process to guarantee success.
            </p>
          </div>

          <div className="timeline">
            {processSteps.slice(0, 3).map((proc, index) => (
              <div 
                key={proc.step} 
                className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'} reveal reveal-delay-${index + 1}`}
              >
                <div className="timeline-card glass-panel">
                  <div className="timeline-step-num">0{proc.step}</div>
                  <h3>{proc.title}</h3>
                  <p>{proc.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '40px' }} className="reveal">
            <Link to="/process" className="btn btn-secondary">
              See Full 9-Step Process
            </Link>
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS SLIDER */}
      <section className="section-padding" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="container">
          <div className="section-title-wrapper reveal">
            <span className="subtitle">Kind Words</span>
            <h2 className="section-title">Client Testimonials</h2>
            <p className="lead-text">
              Here is what couples and hosts have to say about the Riam Events experience.
            </p>
          </div>

          {testimonialsList.length > 0 && (
            <div className="testimonial-carousel reveal">
              <div className="testimonial-card-single glass-panel">
                <div className="testimonial-quote-icon">“</div>
                <p className="testimonial-message">
                  {testimonialsList[activeTestimonial].message}
                </p>
                <div className="testimonial-author-name">
                  {testimonialsList[activeTestimonial].clientName}
                </div>
                <div className="testimonial-author-role">
                  {testimonialsList[activeTestimonial].role}
                </div>
              </div>

              {testimonialsList.length > 1 && (
                <div className="testimonial-controls">
                  <button className="filter-btn" onClick={handlePrevTestimonial} aria-label="Previous testimonial">
                    <ChevronLeft size={16} />
                  </button>
                  {testimonialsList.map((_, idx) => (
                    <div 
                      key={idx} 
                      className={`testimonial-dot ${idx === activeTestimonial ? 'active' : ''}`}
                      onClick={() => setActiveTestimonial(idx)}
                    />
                  ))}
                  <button className="filter-btn" onClick={handleNextTestimonial} aria-label="Next testimonial">
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 9. FINAL CTA SECTION */}
      <section className="section-padding final-cta">
        <div className="container reveal">
          <h2 className="section-title">Planning an Event Soon?</h2>
          <p className="lead-text">
            Let Riam Events help you create a seamless, beautiful, and memorable experience without the stress.
          </p>
          <div className="cta-buttons">
            <a 
              href={`https://wa.me/2349034407556?text=Hello%20Riam%20Events%2C%20I'm%20planning%20an%20event%20soon%20and%20would%20love%20to%20connect!`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-whatsapp-cta"
            >
              <MessageSquare size={16} />
              Send WhatsApp Message
            </a>
            <Link to="/request-quote" className="btn btn-primary" style={{ background: 'var(--secondary-color)', boxShadow: '0 8px 20px -8px var(--secondary-color)' }}>
              Request a Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

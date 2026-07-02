import React, { useState } from 'react';
import { Phone, Mail, Instagram, MessageSquare, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { addInquiry } from '../db';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    eventType: 'Wedding',
    eventDate: '',
    eventLocation: '',
    guestCount: '',
    budgetRange: '₦1,000,000 to ₦3,000,000',
    serviceNeeded: 'Full Event Planning',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const eventTypes = ['Wedding', 'Birthday', 'Naming Ceremony', 'House Party', 'Corporate Event', 'Others'];
  const servicesList = [
    'Full Event Planning',
    'Event Coordination',
    'Event Consultation',
    'Ushers',
    'Bouncers',
    'Vendor Sourcing',
    'Others'
  ];
  const budgetRanges = [
    'Below ₦500,000',
    '₦500,000 to ₦1,000,000',
    '₦1,000,000 to ₦3,000,000',
    '₦3,000,000 to ₦5,000,000',
    'Above ₦5,000,000',
    'Not sure yet'
  ];

  const validate = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Full name is required.";
    if (!formData.phone.trim()) tempErrors.phone = "Phone number is required.";
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Email address is invalid.";
    }
    if (!formData.eventDate) tempErrors.eventDate = "Event date is required.";
    if (!formData.eventLocation.trim()) tempErrors.eventLocation = "Location is required.";
    if (!formData.guestCount.trim()) tempErrors.guestCount = "Estimated guest count is required.";
    if (!formData.message.trim()) tempErrors.message = "Message is required.";
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    // 1. Save submission locally in db (localStorage)
    addInquiry({
      ...formData,
      type: 'Contact Inquiry'
    });

    setIsSubmitted(true);
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      eventType: 'Wedding',
      eventDate: '',
      eventLocation: '',
      guestCount: '',
      budgetRange: '₦1,000,000 to ₦3,000,000',
      serviceNeeded: 'Full Event Planning',
      message: ''
    });
    setErrors({});
    setIsSubmitted(false);
  };

  // Pre-fill WhatsApp message URL
  const getWhatsAppRedirectUrl = () => {
    const baseMsg = `Hello Riam Events! I just submitted an inquiry. Here are my details:
- Name: ${formData.name}
- Phone: ${formData.phone}
- Event Type: ${formData.eventType}
- Date: ${formData.eventDate}
- Location: ${formData.eventLocation}
- Guest Count: ${formData.guestCount}
- Service Needed: ${formData.serviceNeeded}
- Budget Range: ${formData.budgetRange}
- Message: ${formData.message}`;

    return `https://wa.me/2349034407556?text=${encodeURIComponent(baseMsg)}`;
  };

  return (
    <div className="animate-fade-in">
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <h1 className="page-hero-title">Contact Us</h1>
          <ul className="breadcrumbs">
            <li><a href="/">Home</a></li>
            <li>/</li>
            <li className="breadcrumb-active">Contact Us</li>
          </ul>
        </div>
      </section>

      {/* Main Grid */}
      <section className="section-padding">
        <div className="container contact-grid">
          {/* Sidebar info */}
          <div className="contact-info-sidebar">
            <div>
              <h2 className="contact-info-heading">Get in Touch</h2>
              <p className="contact-info-desc">
                Have questions about our availability, pricing tiers, or service lists? Reach out directly via phone, WhatsApp, or email, or drop your details in the contact form.
              </p>
            </div>

            <div className="contact-cards-list">
              <a href="tel:09034407556" className="contact-card-item glass-panel">
                <div className="contact-icon-box">
                  <Phone size={20} />
                </div>
                <div>
                  <div className="contact-item-title">Call Us</div>
                  <div className="contact-item-value">09034407556</div>
                </div>
              </a>

              <a href="https://wa.me/2349034407556" target="_blank" rel="noopener noreferrer" className="contact-card-item glass-panel">
                <div className="contact-icon-box">
                  <MessageSquare size={20} />
                </div>
                <div>
                  <div className="contact-item-title">WhatsApp Chat</div>
                  <div className="contact-item-value">09034407556</div>
                </div>
              </a>

              <div className="contact-card-item glass-panel">
                <div className="contact-icon-box">
                  <Instagram size={20} />
                </div>
                <div>
                  <div className="contact-item-title">Instagram</div>
                  <div className="contact-item-value" style={{ fontSize: '13px' }}>
                    <a href="https://instagram.com/riam_events" target="_blank" rel="noopener noreferrer" style={{ display: 'block', color: 'var(--primary-color)', fontWeight: '600' }}>Events: @riam_events</a>
                    <a href="https://instagram.com/riamfruits.andmore" target="_blank" rel="noopener noreferrer" style={{ display: 'block', color: '#2E7D32', fontWeight: '600', marginTop: '4px' }}>Fruits: @riamfruits.andmore</a>
                  </div>
                </div>
              </div>

              <a href="mailto:rikcakeandfruitdessert@gmail.com" className="contact-card-item glass-panel">
                <div className="contact-icon-box">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="contact-item-title">Email Us</div>
                  <div className="contact-item-value" style={{ wordBreak: 'break-all', fontSize: '13px' }}>
                    rikcakeandfruitdessert@gmail.com
                  </div>
                </div>
              </a>

              <div className="contact-card-item glass-panel">
                <div className="contact-icon-box">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                </div>
                <div>
                  <div className="contact-item-title">Main Office</div>
                  <div className="contact-item-value" style={{ fontSize: '13px' }}>
                    20, Ijeun Lukos, Abeokuta, Ogun State
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form panel */}
          <div className="form-panel glass-panel">
            {isSubmitted ? (
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <div className="success-toast">
                  <CheckCircle2 size={24} />
                  <span>Your Inquiry was Submitted Successfully!</span>
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', marginBottom: '16px' }}>
                  Thank you for reaching out, {formData.name}!
                </h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '32px', fontSize: '15px' }}>
                  Our planning team has logged your inquiry. To get a much faster response, click below to send your details directly to our WhatsApp support line.
                </p>
                <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <a 
                    href={getWhatsAppRedirectUrl()} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn btn-primary"
                    style={{ backgroundColor: '#25D366', boxShadow: '0 8px 20px -8px #25D366' }}
                  >
                    <MessageSquare size={16} />
                    Redirect to WhatsApp
                  </a>
                  <button onClick={handleReset} className="btn btn-secondary">
                    Send Another message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h2 className="form-title">Send a Message</h2>
                <p className="form-subtitle">Fill in the fields below and we'll reply shortly.</p>

                {/* Form fields */}
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input 
                      type="text" 
                      name="name" 
                      value={formData.name} 
                      onChange={handleInputChange} 
                      className={`form-control ${errors.name ? 'error' : ''}`}
                      placeholder="e.g. Lola Balogun" 
                    />
                    {errors.name && <span className="error-text">{errors.name}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Phone Number *</label>
                    <input 
                      type="tel" 
                      name="phone" 
                      value={formData.phone} 
                      onChange={handleInputChange} 
                      className={`form-control ${errors.phone ? 'error' : ''}`}
                      placeholder="e.g. 08012345678" 
                    />
                    {errors.phone && <span className="error-text">{errors.phone}</span>}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Email Address *</label>
                    <input 
                      type="email" 
                      name="email" 
                      value={formData.email} 
                      onChange={handleInputChange} 
                      className={`form-control ${errors.email ? 'error' : ''}`}
                      placeholder="e.g. lola@example.com" 
                    />
                    {errors.email && <span className="error-text">{errors.email}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Event Type</label>
                    <select 
                      name="eventType" 
                      value={formData.eventType} 
                      onChange={handleInputChange} 
                      className="form-control"
                    >
                      {eventTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Event Date *</label>
                    <input 
                      type="date" 
                      name="eventDate" 
                      value={formData.eventDate} 
                      onChange={handleInputChange} 
                      className={`form-control ${errors.eventDate ? 'error' : ''}`}
                    />
                    {errors.eventDate && <span className="error-text">{errors.eventDate}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Event Venue / Location *</label>
                    <input 
                      type="text" 
                      name="eventLocation" 
                      value={formData.eventLocation} 
                      onChange={handleInputChange} 
                      className={`form-control ${errors.eventLocation ? 'error' : ''}`}
                      placeholder="e.g. OOPL Event Center, Abeokuta" 
                    />
                    {errors.eventLocation && <span className="error-text">{errors.eventLocation}</span>}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Guest Count *</label>
                    <input 
                      type="number" 
                      name="guestCount" 
                      value={formData.guestCount} 
                      onChange={handleInputChange} 
                      className={`form-control ${errors.guestCount ? 'error' : ''}`}
                      placeholder="e.g. 500" 
                    />
                    {errors.guestCount && <span className="error-text">{errors.guestCount}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Service Needed</label>
                    <select 
                      name="serviceNeeded" 
                      value={formData.serviceNeeded} 
                      onChange={handleInputChange} 
                      className="form-control"
                    >
                      {servicesList.map(srv => (
                        <option key={srv} value={srv}>{srv}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Budget Range</label>
                  <select 
                    name="budgetRange" 
                    value={formData.budgetRange} 
                    onChange={handleInputChange} 
                    className="form-control"
                  >
                    {budgetRanges.map(b => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Additional Message / Details *</label>
                  <textarea 
                    name="message" 
                    rows="4" 
                    value={formData.message} 
                    onChange={handleInputChange} 
                    className={`form-control ${errors.message ? 'error' : ''}`}
                    placeholder="Tell us more about your event concept..."
                  />
                  {errors.message && <span className="error-text">{errors.message}</span>}
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }}>
                  <Send size={16} />
                  Send Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { FileText, Send, CheckCircle2, MessageSquare, PlusSquare } from 'lucide-react';
import { addInquiry } from '../db';

export default function RequestQuote() {
  const [searchParams] = useSearchParams();
  const [brandSelection, setBrandSelection] = useState('events'); // 'events' | 'fruits' | 'both'
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    eventType: 'Wedding',
    eventDate: '',
    eventLocation: '',
    guestCount: '',
    
    // Events planning specific
    hasVendors: 'No',
    planningNeed: 'Full Planning',
    inspirationTheme: '',
    
    // Fruits specific
    fruitProduct: 'Fruit cups',
    cupStyle: 'Square big cup',
    needFruitBar: 'No',
    needJuicing: 'No',
    needBrandedCups: 'No',
    deliveryLocation: '',
    
    budgetRange: '₦1,000,000 to ₦3,000,000',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Read query params on boot
  useEffect(() => {
    const serviceParam = searchParams.get('service');
    if (serviceParam) {
      if (serviceParam === 'fruits') {
        setBrandSelection('fruits');
      } else {
        setBrandSelection('events');
        let mappedPlanning = 'Full Planning';
        if (serviceParam === 'coordination') mappedPlanning = 'Coordination Only';
        if (serviceParam === 'consultation') mappedPlanning = 'Consultation Only';
        
        let mappedType = 'Wedding';
        if (serviceParam === 'ushers') mappedType = 'Others (Ushers)';
        if (serviceParam === 'bouncers') mappedType = 'Others (Bouncers)';

        setFormData(prev => ({
          ...prev,
          planningNeed: mappedPlanning,
          eventType: mappedType
        }));
      }
    }
  }, [searchParams]);

  const eventTypes = ['Wedding', 'Birthday', 'Naming Ceremony', 'House Party', 'Corporate Event', 'Others'];
  
  const fruitProducts = [
    'Fruit cups', 'Greek yoghurt parfait', 'Fresh fruit juice', 
    'Pineapple boat', 'Pineapple pud', 'Fruit tree', 
    'Fruit bar setup', 'Mini fruit basket', 'Disposable fruit cups', 'Custom order'
  ];
  
  const cupStylesList = [
    'Square big cup', 'Round medium cup', 'Long tall small cup', 
    'Short tall small cup', 'Premium big cup', 'Rose shape big cup', 
    'Spiral long tall big cup', 'Small cup', 'Ceramic small cup', 
    'Ceramic short cup', 'Disposable cup'
  ];

  const vendorStatuses = ['No - I need complete recommendations', 'Some - I have booked a few', 'Yes - I have all my vendors'];
  const planningNeedsList = ['Full Planning', 'Coordination Only', 'Consultation Only', 'Staffing / Ushers / Bouncers only', 'Not sure yet'];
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
    if (!formData.eventLocation.trim()) tempErrors.eventLocation = "Event location is required.";
    if (!formData.guestCount.trim()) tempErrors.guestCount = "Guest count is required.";
    
    // Conditionally validate fruits delivery location if fruits selected
    if (brandSelection !== 'events' && !formData.deliveryLocation.trim()) {
      tempErrors.deliveryLocation = "Delivery address is required for fruits setup.";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Save to localStorage Inquiries
    addInquiry({
      ...formData,
      brandType: brandSelection,
      type: brandSelection === 'events' 
        ? 'Riam Events Quote' 
        : brandSelection === 'fruits' 
          ? 'Riam Fruits Quote' 
          : 'Combined Proposal Request'
    });

    setIsSubmitted(true);
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  const handleReset = () => {
    setFormData({
      name: '', phone: '', email: '', eventType: 'Wedding', eventDate: '', eventLocation: '', guestCount: '',
      hasVendors: 'No', planningNeed: 'Full Planning', inspirationTheme: '',
      fruitProduct: 'Fruit cups', cupStyle: 'Square big cup', needFruitBar: 'No', needJuicing: 'No', needBrandedCups: 'No', deliveryLocation: '',
      budgetRange: '₦1,000,000 to ₦3,000,000', message: ''
    });
    setErrors({});
    setIsSubmitted(false);
  };

  const getWhatsAppMessage = () => {
    let quoteMsg = `Hello Riam! I just submitted an inquiry. Here are my details:
- Name: ${formData.name}
- Phone: ${formData.phone}
- Email: ${formData.email}
- Service Selection: ${brandSelection.toUpperCase()}
- Date: ${formData.eventDate}
- Venue: ${formData.eventLocation}
- Guest Count: ${formData.guestCount}
- Budget Range: ${formData.budgetRange}
`;

    if (brandSelection === 'events' || brandSelection === 'both') {
      quoteMsg += `
--- RIAM EVENTS DETAILS ---
- Has Vendors? ${formData.hasVendors}
- Need: ${formData.planningNeed}
- Theme: ${formData.inspirationTheme || 'None specified'}`;
    }

    if (brandSelection === 'fruits' || brandSelection === 'both') {
      quoteMsg += `
--- RIAM FRUITS & MORE DETAILS ---
- Product: ${formData.fruitProduct}
- Cup Style: ${formData.cupStyle}
- Fruit Bar Needed? ${formData.needFruitBar}
- Juicing at Venue? ${formData.needJuicing}
- Branded Cups? ${formData.needBrandedCups}
- Delivery Location: ${formData.deliveryLocation}`;
    }

    quoteMsg += `\n\n- Additional Notes: ${formData.message || 'None'}`;

    return `https://wa.me/2349034407556?text=${encodeURIComponent(quoteMsg)}`;
  };

  const isFruitsSelected = brandSelection === 'fruits' || brandSelection === 'both';
  const isEventsSelected = brandSelection === 'events' || brandSelection === 'both';

  return (
    <div className="animate-fade-in" style={isFruitsSelected && !isEventsSelected ? { '--primary-color': '#2E7D32', '--primary-hover': '#1B5E20', '--secondary-color': '#E6A100', '--accent-purple': '#F1F8E9' } : {}}>
      {/* Page Hero */}
      <section className="page-hero" style={isFruitsSelected && !isEventsSelected ? { background: "linear-gradient(rgba(46, 125, 50, 0.85), rgba(46, 125, 50, 0.85)), url('/images/fruit_bar_setup.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' } : {}}>
        <div className="container">
          <h1 className="page-hero-title">Request a Quote</h1>
          <ul className="breadcrumbs">
            <li><Link to="/">Home</Link></li>
            <li>/</li>
            <li className="breadcrumb-active">Request a Quote</li>
          </ul>
        </div>
      </section>

      {/* Form Container */}
      <section className="section-padding">
        <div className="container" style={{ maxWidth: '850px' }}>
          <div className="form-panel glass-panel" style={{ borderTop: `4px solid ${isFruitsSelected && !isEventsSelected ? '#2E7D32' : 'var(--secondary-color)'}` }}>
            {isSubmitted ? (
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <div className="success-toast" style={isFruitsSelected && !isEventsSelected ? { backgroundColor: '#E8F5E9', border: '1px solid #A5D6A7', color: '#2E7D32' } : {}}>
                  <CheckCircle2 size={24} />
                  <span>Thank you for reaching out to Riam!</span>
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', marginBottom: '16px' }}>
                  Your proposal request has been recorded.
                </h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '32px', fontSize: '15px', lineHeight: '1.7' }}>
                  Our team will review your specifications and contact you shortly. To accelerate the process and align on details immediately, you can redirect your details directly to our WhatsApp support line.
                </p>
                
                <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <a 
                    href={getWhatsAppMessage()} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn btn-primary"
                    style={{ backgroundColor: '#25D366', boxShadow: '0 8px 20px -8px #25D366' }}
                  >
                    <MessageSquare size={16} />
                    Submit via WhatsApp
                  </a>
                  <button onClick={handleReset} className="btn btn-secondary">
                    Fill New Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h2 className="form-title" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <PlusSquare size={28} color={isFruitsSelected && !isEventsSelected ? '#2E7D32' : 'var(--primary-color)'} />
                  Consultation & Proposal Request
                </h2>
                <p className="form-subtitle">
                  Please provide detailed specifications so we can design a precise cost proposal.
                </p>

                {/* Brand Selector Toggle */}
                <div className="form-group" style={{ marginBottom: '30px' }}>
                  <label className="form-label">Which Service are you interested in? *</label>
                  <select 
                    name="brandSelection" 
                    value={brandSelection} 
                    onChange={(e) => setBrandSelection(e.target.value)} 
                    className="form-control"
                    style={{ border: '2px solid var(--primary-color)', fontSize: '16px', fontWeight: '600' }}
                  >
                    <option value="events">Riam Events (Planning, Coordination, Staffing)</option>
                    <option value="fruits">Riam Fruits and More (Fresh Fruit Catering & parfaits)</option>
                    <option value="both">Both Services (Events Planning + Fruits catering)</option>
                  </select>
                </div>

                {/* Section 1: Contact Details */}
                <h3 style={{ fontSize: '16px', color: 'var(--primary-color)', marginBottom: '16px', borderBottom: '1px solid rgba(124, 16, 100, 0.08)', paddingBottom: '6px' }}>
                  1. Contact Information
                </h3>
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
                      placeholder="e.g. 09034407556" 
                    />
                    {errors.phone && <span className="error-text">{errors.phone}</span>}
                  </div>
                </div>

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

                {/* Section 2: Shared Event Details */}
                <h3 style={{ fontSize: '16px', color: 'var(--primary-color)', margin: '30px 0 16px 0', borderBottom: '1px solid rgba(124, 16, 100, 0.08)', paddingBottom: '6px' }}>
                  2. General Event Details
                </h3>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Event Category</label>
                    <select 
                      name="eventType" 
                      value={formData.eventType} 
                      onChange={handleInputChange} 
                      className="form-control"
                    >
                      {eventTypes.map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>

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
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Venue / Target Location *</label>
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
                </div>

                {/* Section 3: CONDITIONAL EVENTS FIELDS */}
                {isEventsSelected && (
                  <>
                    <h3 style={{ fontSize: '16px', color: 'var(--primary-color)', margin: '30px 0 16px 0', borderBottom: '1px solid rgba(124, 16, 100, 0.08)', paddingBottom: '6px' }}>
                      3. Events Planning & Coordination Details
                    </h3>
                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label">Do you already have vendors?</label>
                        <select 
                          name="hasVendors" 
                          value={formData.hasVendors} 
                          onChange={handleInputChange} 
                          className="form-control"
                        >
                          {vendorStatuses.map(status => (
                            <option key={status} value={status}>{status}</option>
                          ))}
                        </select>
                      </div>

                      <div className="form-group">
                        <label className="form-label">What planning level do you need?</label>
                        <select 
                          name="planningNeed" 
                          value={formData.planningNeed} 
                          onChange={handleInputChange} 
                          className="form-control"
                        >
                          {planningNeedsList.map(need => (
                            <option key={need} value={need}>{need}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Event Inspiration Theme (optional)</label>
                      <input 
                        type="text" 
                        name="inspirationTheme" 
                        value={formData.inspirationTheme} 
                        onChange={handleInputChange} 
                        className="form-control"
                        placeholder="e.g. Emerald green and champagne gold royalty" 
                      />
                    </div>
                  </>
                )}

                {/* Section 4: CONDITIONAL FRUITS FIELDS */}
                {isFruitsSelected && (
                  <>
                    <h3 style={{ fontSize: '16px', color: '#2E7D32', margin: '30px 0 16px 0', borderBottom: '1px solid rgba(46, 125, 50, 0.1)', paddingBottom: '6px' }}>
                      {isEventsSelected ? '4.' : '3.'} Riam Fruits & More Details
                    </h3>
                    
                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label" style={{ color: '#2E7D32' }}>Product Needed</label>
                        <select 
                          name="fruitProduct" 
                          value={formData.fruitProduct} 
                          onChange={handleInputChange} 
                          className="form-control"
                        >
                          {fruitProducts.map(fp => (
                            <option key={fp} value={fp}>{fp}</option>
                          ))}
                        </select>
                      </div>

                      <div className="form-group">
                        <label className="form-label" style={{ color: '#2E7D32' }}>Preferred Cup Style</label>
                        <select 
                          name="cupStyle" 
                          value={formData.cupStyle} 
                          onChange={handleInputChange} 
                          className="form-control"
                        >
                          {cupStylesList.map(cp => (
                            <option key={cp} value={cp}>{cp}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="form-row" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                      <div className="form-group">
                        <label className="form-label" style={{ color: '#2E7D32' }}>Need Fruit Bar Setup?</label>
                        <select name="needFruitBar" value={formData.needFruitBar} onChange={handleInputChange} className="form-control">
                          <option value="No">No</option>
                          <option value="Yes">Yes</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label className="form-label" style={{ color: '#2E7D32' }}>Juicing at Venue?</label>
                        <select name="needJuicing" value={formData.needJuicing} onChange={handleInputChange} className="form-control">
                          <option value="No">No</option>
                          <option value="Yes">Yes</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label className="form-label" style={{ color: '#2E7D32' }}>Need Branded Cups?</label>
                        <select name="needBrandedCups" value={formData.needBrandedCups} onChange={handleInputChange} className="form-control">
                          <option value="No">No</option>
                          <option value="Yes">Yes</option>
                        </select>
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label" style={{ color: '#2E7D32' }}>Delivery Address / Setup Location *</label>
                      <input 
                        type="text" 
                        name="deliveryLocation" 
                        value={formData.deliveryLocation} 
                        onChange={handleInputChange} 
                        className={`form-control ${errors.deliveryLocation ? 'error' : ''}`}
                        placeholder="e.g. 20, Ijeun Lukos, Abeokuta (or Event Venue)" 
                      />
                      {errors.deliveryLocation && <span className="error-text">{errors.deliveryLocation}</span>}
                    </div>
                  </>
                )}

                {/* Section 5: Budget & message */}
                <h3 style={{ fontSize: '16px', color: 'var(--primary-color)', margin: '30px 0 16px 0', borderBottom: '1px solid rgba(124, 16, 100, 0.08)', paddingBottom: '6px' }}>
                  {isFruitsSelected ? (isEventsSelected ? '5.' : '4.') : '4.'} Budget & Requirements
                </h3>

                <div className="form-group">
                  <label className="form-label">Estimated Budget Range</label>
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
                  <label className="form-label">Additional Event Details / Message</label>
                  <textarea 
                    name="message" 
                    rows="3" 
                    value={formData.message} 
                    onChange={handleInputChange} 
                    className="form-control"
                    placeholder="Provide any other styling instructions, guest demographics, or menu customizations..."
                  />
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary" 
                  style={{ width: '100%', marginTop: '20px', backgroundColor: isFruitsSelected && !isEventsSelected ? '#2E7D32' : 'var(--primary-color)' }}
                >
                  <Send size={16} />
                  Submit Proposal Request
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

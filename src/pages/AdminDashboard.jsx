import React, { useState, useEffect } from 'react';
import { 
  Lock, LogOut, MessageSquare, Folder, Heart, Settings, 
  Trash2, Plus, Calendar, Users, MapPin, CheckCircle2, Leaf, ClipboardList 
} from 'lucide-react';
import { 
  getInquiries, deleteInquiry, updateInquiryStatus,
  getPortfolio, addEvent, deleteEvent, 
  getTestimonials, addTestimonial, deleteTestimonial,
  getContactInfo, updateContactInfo,
  getPolicies, updatePolicies, getJuices, addJuice, deleteJuice
} from '../db';

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState('inquiries');
  
  // Dashboard lists state
  const [inquiries, setInquiries] = useState([]);
  const [portfolio, setPortfolio] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [contactInfo, setContactInfo] = useState({});
  const [policies, setPolicies] = useState([]);
  const [juices, setJuices] = useState([]);

  // Form states
  const [eventForm, setEventForm] = useState({
    title: '', hashtag: '', date: '', venue: '', location: '',
    client: '', nature: 'Full Planning, Wedding', guestCapacity: 500,
    coverImage: '/images/hero_wedding.png', category: 'Weddings', size: 'Large Events',
    summary: '', galleryInput: ''
  });
  
  const [testForm, setTestForm] = useState({
    clientName: '', role: '', rating: 5, eventDate: '', message: ''
  });

  const [settingsForm, setSettingsForm] = useState({
    phone: '', whatsapp: '', instagram: '', email: '', aboutShort: '', aboutLong: ''
  });

  // Fruits Form states
  const [juiceForm, setJuiceForm] = useState({
    name: '', desc: '', price: '₦2,000'
  });
  const [policyInput, setPolicyInput] = useState('');

  const [notif, setNotif] = useState('');

  // Check auth session on load
  useEffect(() => {
    const sessionAuth = sessionStorage.getItem('riam_events_admin_auth');
    if (sessionAuth === 'true') {
      setIsAuthenticated(true);
      loadDashboardData();
    }
  }, []);

  const loadDashboardData = () => {
    setInquiries(getInquiries());
    setPortfolio(getPortfolio());
    setTestimonials(getTestimonials());
    setPolicies(getPolicies());
    setJuices(getJuices());
    
    const info = getContactInfo();
    setContactInfo(info);
    setSettingsForm({
      phone: info.phone || '',
      whatsapp: info.whatsapp || '',
      instagram: info.instagram || '',
      email: info.email || '',
      aboutShort: info.aboutShort || '',
      aboutLong: info.aboutLong || ''
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'riam_events_2026' || password === 'admin') {
      setIsAuthenticated(true);
      setLoginError('');
      sessionStorage.setItem('riam_events_admin_auth', 'true');
      loadDashboardData();
    } else {
      setLoginError('Invalid password. Try "admin" or "riam_events_2026"');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('riam_events_admin_auth');
  };

  // Inquiry actions
  const handleDeleteInquiry = (id) => {
    if (window.confirm("Are you sure you want to delete this submission?")) {
      deleteInquiry(id);
      setInquiries(getInquiries());
      showNotif("Submission deleted successfully!");
    }
  };

  const handleStatusChange = (id, status) => {
    updateInquiryStatus(id, status);
    setInquiries(getInquiries());
    showNotif(`Inquiry status updated to ${status}!`);
  };

  // Portfolio actions
  const handleEventFormChange = (e) => {
    const { name, value } = e.target;
    setEventForm(prev => ({ ...prev, [name]: value }));
  };

  const handleAddEvent = (e) => {
    e.preventDefault();
    if (!eventForm.title || !eventForm.date || !eventForm.venue) {
      alert("Please fill in the required event details (Title, Date, Venue).");
      return;
    }

    const gallery = eventForm.galleryInput
      ? eventForm.galleryInput.split(',').map(s => s.trim())
      : [eventForm.coverImage];

    addEvent({
      title: eventForm.title,
      hashtag: eventForm.hashtag,
      date: eventForm.date,
      venue: eventForm.venue,
      location: eventForm.location,
      client: eventForm.client,
      nature: eventForm.nature,
      guestCapacity: parseInt(eventForm.guestCapacity) || 100,
      coverImage: eventForm.coverImage,
      gallery: gallery,
      summary: eventForm.summary,
      category: eventForm.category,
      size: eventForm.size,
      serviceType: eventForm.nature.includes('Full Planning') ? 'Full Planning' : 'Coordination'
    });

    setPortfolio(getPortfolio());
    setEventForm({
      title: '', hashtag: '', date: '', venue: '', location: '',
      client: '', nature: 'Full Planning, Wedding', guestCapacity: 500,
      coverImage: '/images/hero_wedding.png', category: 'Weddings', size: 'Large Events',
      summary: '', galleryInput: ''
    });
    showNotif("New portfolio event added successfully!");
  };

  const handleDeleteEvent = (id) => {
    if (window.confirm("Are you sure you want to delete this portfolio event?")) {
      deleteEvent(id);
      setPortfolio(getPortfolio());
      showNotif("Event deleted from portfolio.");
    }
  };

  // Testimonials actions
  const handleTestFormChange = (e) => {
    const { name, value } = e.target;
    setTestForm(prev => ({ ...prev, [name]: value }));
  };

  const handleAddTestimonial = (e) => {
    e.preventDefault();
    if (!testForm.clientName || !testForm.message) {
      alert("Name and message are required for testimonials.");
      return;
    }

    addTestimonial({
      clientName: testForm.clientName,
      role: testForm.role || 'Client',
      rating: parseInt(testForm.rating) || 5,
      eventDate: testForm.eventDate || '',
      message: testForm.message
    });

    setTestimonials(getTestimonials());
    setTestForm({ clientName: '', role: '', rating: 5, eventDate: '', message: '' });
    showNotif("New testimonial added successfully!");
  };

  const handleDeleteTestimonial = (id) => {
    if (window.confirm("Are you sure you want to delete this testimonial?")) {
      deleteTestimonial(id);
      setTestimonials(getTestimonials());
      showNotif("Testimonial removed.");
    }
  };

  // Settings actions
  const handleSettingsChange = (e) => {
    const { name, value } = e.target;
    setSettingsForm(prev => ({ ...prev, [name]: value }));
  };

  const handleUpdateSettings = (e) => {
    e.preventDefault();
    updateContactInfo(settingsForm);
    setContactInfo(getContactInfo());
    showNotif("Settings updated successfully!");
  };

  // Fruits Panel Actions
  const handleAddJuice = (e) => {
    e.preventDefault();
    if (!juiceForm.name || !juiceForm.price) return;
    addJuice(juiceForm);
    setJuices(getJuices());
    setJuiceForm({ name: '', desc: '', price: '₦2,000' });
    showNotif("Juice menu item added!");
  };

  const handleDeleteJuice = (name) => {
    if (window.confirm(`Delete ${name} from juice menu?`)) {
      deleteJuice(name);
      setJuices(getJuices());
      showNotif("Juice menu item deleted.");
    }
  };

  const handleAddPolicy = (e) => {
    e.preventDefault();
    if (!policyInput.trim()) return;
    const updated = [...policies, policyInput.trim()];
    updatePolicies(updated);
    setPolicies(getPolicies());
    setPolicyInput('');
    showNotif("Booking policy added.");
  };

  const handleDeletePolicy = (index) => {
    if (window.confirm("Delete this booking policy?")) {
      const updated = policies.filter((_, idx) => idx !== index);
      updatePolicies(updated);
      setPolicies(getPolicies());
      showNotif("Booking policy deleted.");
    }
  };

  const showNotif = (msg) => {
    setNotif(msg);
    setTimeout(() => setNotif(''), 4000);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return '#F57C00'; // Orange
      case 'Contacted': return '#1976D2'; // Blue
      case 'Booked': return '#7C1064'; // Purple
      case 'Completed': return '#2E7D32'; // Green
      default: return '#625960';
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="container animate-fade-in" style={{ padding: '160px 24px 100px 24px' }}>
        <div className="login-panel form-panel glass-panel" style={{ borderTop: '4px solid var(--primary-color)' }}>
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <div className="service-icon-box" style={{ margin: '0 auto 16px auto' }}>
              <Lock size={24} />
            </div>
            <h2>Admin Portal</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginTop: '6px' }}>
              Please enter the administrator password to manage inquiries and assets.
            </p>
          </div>

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                className="form-control" 
                placeholder="Enter password..."
                required 
              />
            </div>
            {loginError && <div className="error-text" style={{ marginBottom: '16px', textAlign: 'center' }}>{loginError}</div>}
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              Log In
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-layout animate-fade-in">
      <div className="container">
        {/* Toast Notif */}
        {notif && (
          <div className="success-toast" style={{ position: 'fixed', top: '100px', right: '30px', zIndex: 9999, boxShadow: 'var(--box-shadow-hover)' }}>
            <CheckCircle2 size={20} />
            <span>{notif}</span>
          </div>
        )}

        {/* Dashboard Header */}
        <div className="admin-header">
          <div>
            <span className="subtitle">Riam Events & Fruits</span>
            <h1 style={{ fontSize: '32px' }}>Admin Workspace</h1>
            <p className="admin-title-desc">Control content and review lead requests.</p>
          </div>
          <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '10px 20px', borderRadius: '8px' }}>
            <LogOut size={16} />
            Sign Out
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="admin-tabs">
          <button 
            className={`admin-tab-btn ${activeTab === 'inquiries' ? 'active' : ''}`}
            onClick={() => setActiveTab('inquiries')}
          >
            <MessageSquare size={16} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
            Inquiries ({inquiries.length})
          </button>
          <button 
            className={`admin-tab-btn ${activeTab === 'portfolio' ? 'active' : ''}`}
            onClick={() => setActiveTab('portfolio')}
          >
            <Folder size={16} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
            Portfolio ({portfolio.length})
          </button>
          <button 
            className={`admin-tab-btn ${activeTab === 'testimonials' ? 'active' : ''}`}
            onClick={() => setActiveTab('testimonials')}
          >
            <Heart size={16} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
            Testimonials ({testimonials.length})
          </button>
          <button 
            className={`admin-tab-btn ${activeTab === 'fruits' ? 'active' : ''}`}
            onClick={() => setActiveTab('fruits')}
          >
            <Leaf size={16} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
            Fruits Manager
          </button>
          <button 
            className={`admin-tab-btn ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            <Settings size={16} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
            Settings
          </button>
        </div>

        {/* Tab 1: INQUIRIES VIEW */}
        {activeTab === 'inquiries' && (
          <div className="admin-inquiry-list">
            <h2 className="sidebar-spec-title">Submitted Leads & Inquiries</h2>
            {inquiries.length > 0 ? (
              inquiries.map((inq) => (
                <div key={inq.id} className="admin-inquiry-card glass-panel" style={{ borderLeft: `6px solid ${getStatusColor(inq.status)}` }}>
                  <button 
                    className="inquiry-delete-btn" 
                    onClick={() => handleDeleteInquiry(inq.id)}
                    title="Delete inquiry"
                  >
                    <Trash2 size={18} />
                  </button>

                  <div className="admin-inquiry-card-header">
                    <div>
                      <span className="inquiry-client-name">{inq.name}</span>
                      <span style={{ fontSize: '11px', background: 'var(--primary-color)', color: 'var(--white)', padding: '3px 8px', borderRadius: '20px', marginLeft: '12px', fontWeight: '700', textTransform: 'uppercase' }}>
                        {inq.type}
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{inq.dateCreated}</span>
                      
                      {/* Status Selector Dropdown */}
                      <select 
                        value={inq.status || 'Pending'} 
                        onChange={(e) => handleStatusChange(inq.id, e.target.value)}
                        style={{ padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: '700', border: `1px solid ${getStatusColor(inq.status)}`, color: getStatusColor(inq.status), cursor: 'pointer' }}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Booked">Booked</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </div>
                  </div>

                  <div className="inquiry-meta-info">
                    <span><strong>Email:</strong> <a href={`mailto:${inq.email}`}>{inq.email}</a></span>
                    <span><strong>Phone:</strong> <a href={`tel:${inq.phone}`}>{inq.phone}</a></span>
                    <span><strong>Target Date:</strong> {inq.eventDate}</span>
                  </div>

                  <div className="inquiry-detail-grid">
                    <div>
                      <span className="inquiry-detail-label">Location:</span> {inq.eventLocation}
                    </div>
                    <div>
                      <span className="inquiry-detail-label">Guests:</span> {inq.guestCount}
                    </div>
                    <div>
                      <span className="inquiry-detail-label">Budget Range:</span> {inq.budgetRange}
                    </div>
                    {inq.serviceNeeded && (
                      <div>
                        <span className="inquiry-detail-label">Service:</span> {inq.serviceNeeded}
                      </div>
                    )}
                    {inq.planningNeed && (
                      <div>
                        <span className="inquiry-detail-label">Planning:</span> {inq.planningNeed}
                      </div>
                    )}
                    {inq.hasVendors && (
                      <div>
                        <span className="inquiry-detail-label">Has Vendors?</span> {inq.hasVendors}
                      </div>
                    )}

                    {/* Fruits details columns */}
                    {inq.fruitProduct && (
                      <div>
                        <span className="inquiry-detail-label" style={{ color: '#2E7D32' }}>Fruit Product:</span> {inq.fruitProduct}
                      </div>
                    )}
                    {inq.cupStyle && (
                      <div>
                        <span className="inquiry-detail-label" style={{ color: '#2E7D32' }}>Cup Style:</span> {inq.cupStyle}
                      </div>
                    )}
                    {inq.needFruitBar && (
                      <div>
                        <span className="inquiry-detail-label" style={{ color: '#2E7D32' }}>Setup Fruit Bar?</span> {inq.needFruitBar}
                      </div>
                    )}
                    {inq.needJuicing && (
                      <div>
                        <span className="inquiry-detail-label" style={{ color: '#2E7D32' }}>Juicing at Venue?</span> {inq.needJuicing}
                      </div>
                    )}
                    {inq.needBrandedCups && (
                      <div>
                        <span className="inquiry-detail-label" style={{ color: '#2E7D32' }}>Branded Cups?</span> {inq.needBrandedCups}
                      </div>
                    )}
                    {inq.deliveryLocation && (
                      <div>
                        <span className="inquiry-detail-label" style={{ color: '#2E7D32' }}>Delivery Address:</span> {inq.deliveryLocation}
                      </div>
                    )}
                  </div>

                  {inq.inspirationTheme && (
                    <div style={{ marginBottom: '12px', fontSize: '14px' }}>
                      <strong>Theme Inspiration:</strong> {inq.inspirationTheme}
                    </div>
                  )}

                  <div className="inquiry-message">
                    <strong>Client Message Notes:</strong>
                    <p style={{ marginTop: '4px', whiteSpace: 'pre-wrap', color: 'var(--text-muted)' }}>{inq.message}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-data-msg glass-panel">No inquiries submitted yet.</div>
            )}
          </div>
        )}

        {/* Tab 2: PORTFOLIO CRUD */}
        {activeTab === 'portfolio' && (
          <div className="admin-grid-layout">
            <div className="form-panel glass-panel" style={{ padding: '30px' }}>
              <h2 className="form-title" style={{ fontSize: '20px', marginBottom: '16px' }}>Add Portfolio Event</h2>
              <form onSubmit={handleAddEvent}>
                <div className="form-group">
                  <label className="form-label">Event Title *</label>
                  <input type="text" name="title" value={eventForm.title} onChange={handleEventFormChange} className="form-control" placeholder="e.g. Mabel & Stanley" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Event Hashtag</label>
                  <input type="text" name="hashtag" value={eventForm.hashtag} onChange={handleEventFormChange} className="form-control" placeholder="e.g. #okwutex" />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Category</label>
                    <select name="category" value={eventForm.category} onChange={handleEventFormChange} className="form-control">
                      <option value="Weddings">Weddings</option>
                      <option value="Birthdays">Birthdays</option>
                      <option value="Naming Ceremonies">Naming Ceremonies</option>
                      <option value="House Parties">House Parties</option>
                      <option value="Corporate Events">Corporate Events</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Event Size</label>
                    <select name="size" value={eventForm.size} onChange={handleEventFormChange} className="form-control">
                      <option value="Large Events">Large Events</option>
                      <option value="Small Events">Small Events</option>
                    </select>
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Event Date *</label>
                    <input type="text" name="date" value={eventForm.date} onChange={handleEventFormChange} className="form-control" placeholder="e.g. August 17th, 2024" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Guest Capacity</label>
                    <input type="number" name="guestCapacity" value={eventForm.guestCapacity} onChange={handleEventFormChange} className="form-control" />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Venue *</label>
                    <input type="text" name="venue" value={eventForm.venue} onChange={handleEventFormChange} className="form-control" placeholder="e.g. Milkson Event Center" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Location</label>
                    <input type="text" name="location" value={eventForm.location} onChange={handleEventFormChange} className="form-control" placeholder="Ikorodu, Lagos State" />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Client Name</label>
                    <input type="text" name="client" value={eventForm.client} onChange={handleEventFormChange} className="form-control" placeholder="Bride Mabel" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Service Nature</label>
                    <input type="text" name="nature" value={eventForm.nature} onChange={handleEventFormChange} className="form-control" placeholder="Full Planning, Wedding" />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Cover Image Path</label>
                  <input type="text" name="coverImage" value={eventForm.coverImage} onChange={handleEventFormChange} className="form-control" placeholder="/images/wedding_bride_back.jpg" />
                </div>
                <div className="form-group">
                  <label className="form-label">Gallery Images (comma separated URLs)</label>
                  <input type="text" name="galleryInput" value={eventForm.galleryInput} onChange={handleEventFormChange} className="form-control" placeholder="/images/wedding_bride_back.jpg, /images/wedding_dance.jpg" />
                </div>
                <div className="form-group">
                  <label className="form-label">Summary Overview</label>
                  <textarea name="summary" rows="3" value={eventForm.summary} onChange={handleEventFormChange} className="form-control" placeholder="Describe the wedding/event planning..." />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }}>
                  <Plus size={16} />
                  Add Event
                </button>
              </form>
            </div>
            
            <div>
              <h2 className="sidebar-spec-title" style={{ fontSize: '20px' }}>Active Portfolio Events</h2>
              {portfolio.map((evt) => (
                <div key={evt.id} className="admin-item-row">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <img src={evt.coverImage} alt={evt.title} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} />
                    <div>
                      <div className="admin-item-title">{evt.title}</div>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{evt.category} | {evt.date}</div>
                    </div>
                  </div>
                  <div className="admin-item-actions">
                    <button onClick={() => handleDeleteEvent(evt.id)} className="admin-item-action-btn delete" title="Delete event">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: TESTIMONIALS CRUD */}
        {activeTab === 'testimonials' && (
          <div className="admin-grid-layout">
            <div className="form-panel glass-panel" style={{ padding: '30px' }}>
              <h2 className="form-title" style={{ fontSize: '20px', marginBottom: '16px' }}>Add Testimonial</h2>
              <form onSubmit={handleAddTestimonial}>
                <div className="form-group">
                  <label className="form-label">Client Name *</label>
                  <input type="text" name="clientName" value={testForm.clientName} onChange={handleTestFormChange} className="form-control" placeholder="e.g. Bride Lola" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Client Role/Event Hashtag</label>
                  <input type="text" name="role" value={testForm.role} onChange={handleTestFormChange} className="form-control" placeholder="e.g. #LDAMOREAFFAIRS Bride" />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Date of Event</label>
                    <input type="text" name="eventDate" value={testForm.eventDate} onChange={handleTestFormChange} className="form-control" placeholder="e.g. August 2024" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Star Rating (1-5)</label>
                    <select name="rating" value={testForm.rating} onChange={handleTestFormChange} className="form-control">
                      <option value="5">5 Stars</option>
                      <option value="4">4 Stars</option>
                      <option value="3">3 Stars</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Client Quote / message *</label>
                  <textarea name="message" rows="4" value={testForm.message} onChange={handleTestFormChange} className="form-control" placeholder="Enter review quote..." required />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }}>
                  <Plus size={16} />
                  Add Review
                </button>
              </form>
            </div>

            <div>
              <h2 className="sidebar-spec-title" style={{ fontSize: '20px' }}>Current Reviews</h2>
              {testimonials.map((test) => (
                <div key={test.id} className="admin-item-row">
                  <div>
                    <div className="admin-item-title">{test.clientName}</div>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{test.role} | {test.eventDate}</div>
                    <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px', fontStyle: 'italic' }}>
                      "{test.message.slice(0, 80)}..."
                    </p>
                  </div>
                  <div className="admin-item-actions">
                    <button onClick={() => handleDeleteTestimonial(test.id)} className="admin-item-action-btn delete" title="Delete testimonial">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: FRUITS MANAGER TAB */}
        {activeTab === 'fruits' && (
          <div className="admin-grid-layout" style={{ '--primary-color': '#2E7D32', '--primary-hover': '#1B5E20' }}>
            {/* Left: Manage Juices Form & List */}
            <div className="form-panel glass-panel" style={{ padding: '30px' }}>
              <h2 className="form-title" style={{ fontSize: '20px', marginBottom: '16px', color: '#2E7D32', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Leaf size={20} />
                Fresh Juice Menu
              </h2>
              
              <form onSubmit={handleAddJuice} style={{ marginBottom: '30px', paddingBottom: '20px', borderBottom: '1px solid rgba(0,0,0,0.08)' }}>
                <div className="form-group">
                  <label className="form-label">Juice Name *</label>
                  <input type="text" value={juiceForm.name} onChange={(e) => setJuiceForm(prev => ({ ...prev, name: e.target.value }))} className="form-control" placeholder="e.g. Pineapple Twist" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Description</label>
                  <input type="text" value={juiceForm.desc} onChange={(e) => setJuiceForm(prev => ({ ...prev, desc: e.target.value }))} className="form-control" placeholder="e.g. Pineapple, ginger, and lemon blend" />
                </div>
                <div className="form-group">
                  <label className="form-label">Price *</label>
                  <input type="text" value={juiceForm.price} onChange={(e) => setJuiceForm(prev => ({ ...prev, price: e.target.value }))} className="form-control" required />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', backgroundColor: '#2E7D32' }}>
                  <Plus size={16} /> Add Juice
                </button>
              </form>

              <h3 style={{ fontSize: '15px', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '12px', fontWeight: '700' }}>Active Juice Menu:</h3>
              <div style={{ maxHeight: '300px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {juices.map((juice, idx) => (
                  <div key={idx} className="admin-item-row" style={{ padding: '12px', marginBottom: '0' }}>
                    <div>
                      <div className="admin-item-title" style={{ fontSize: '14px' }}>{juice.name}</div>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{juice.price} - {juice.desc}</div>
                    </div>
                    <button onClick={() => handleDeleteJuice(juice.name)} className="admin-item-action-btn delete">
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Manage Policies Form & List */}
            <div className="form-panel glass-panel" style={{ padding: '30px' }}>
              <h2 className="form-title" style={{ fontSize: '20px', marginBottom: '16px', color: '#2E7D32', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ClipboardList size={20} />
                Booking Policies
              </h2>
              
              <form onSubmit={handleAddPolicy} style={{ marginBottom: '30px' }}>
                <div className="form-group">
                  <label className="form-label">Add Booking Guideline / Policy Rule</label>
                  <textarea 
                    value={policyInput} 
                    onChange={(e) => setPolicyInput(e.target.value)} 
                    className="form-control" 
                    rows="2"
                    placeholder="e.g. 50% upfront payment is required..."
                    required 
                  />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', backgroundColor: '#2E7D32' }}>
                  <Plus size={16} /> Add Policy
                </button>
              </form>

              <h3 style={{ fontSize: '15px', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '12px', fontWeight: '700' }}>Current Guidelines:</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {policies.map((pol, idx) => (
                  <div key={idx} className="admin-item-row" style={{ padding: '12px', marginBottom: '0', alignItems: 'flex-start' }}>
                    <div style={{ fontSize: '13px', color: 'var(--text-muted)', paddingRight: '12px', flexGrow: '1', lineHeight: '1.5' }}>
                      <strong>{idx + 1}.</strong> {pol}
                    </div>
                    <button onClick={() => handleDeletePolicy(idx)} className="admin-item-action-btn delete">
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: SETTINGS EDIT */}
        {activeTab === 'settings' && (
          <div className="container" style={{ maxWidth: '700px' }}>
            <div className="form-panel glass-panel" style={{ padding: '35px' }}>
              <h2 className="form-title" style={{ fontSize: '22px', marginBottom: '20px' }}>Update Business & Contact Details</h2>
              <form onSubmit={handleUpdateSettings}>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Phone Line</label>
                    <input type="text" name="phone" value={settingsForm.phone} onChange={handleSettingsChange} className="form-control" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">WhatsApp Number</label>
                    <input type="text" name="whatsapp" value={settingsForm.whatsapp} onChange={handleSettingsChange} className="form-control" />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Instagram Events Handle</label>
                    <input type="text" name="instagram" value={settingsForm.instagram} onChange={handleSettingsChange} className="form-control" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Instagram Fruits Handle</label>
                    <input type="text" name="instagramFruits" value={settingsForm.instagramFruits || ''} onChange={handleSettingsChange} className="form-control" />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Admin Email</label>
                  <input type="email" name="email" value={settingsForm.email} onChange={handleSettingsChange} className="form-control" />
                </div>
                <div className="form-group">
                  <label className="form-label">Short Company Slogan</label>
                  <input type="text" name="aboutShort" value={settingsForm.aboutShort} onChange={handleSettingsChange} className="form-control" />
                </div>
                <div className="form-group">
                  <label className="form-label">Long Company Description (About page)</label>
                  <textarea name="aboutLong" rows="6" value={settingsForm.aboutLong} onChange={handleSettingsChange} className="form-control" />
                </div>
                
                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '20px' }}>
                  Save Business Settings
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getPortfolio } from '../db';
import { Eye, Calendar, Users, MapPin } from 'lucide-react';

export default function Portfolio() {
  const [portfolioList, setPortfolioList] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sizeFilter, setSizeFilter] = useState('All');

  useEffect(() => {
    setPortfolioList(getPortfolio());
  }, []);

  const categories = ['All', 'Weddings', 'Birthdays', 'Naming Ceremonies', 'House Parties', 'Corporate Events'];
  const sizes = ['All', 'Large Events', 'Small Events'];

  const filteredEvents = portfolioList.filter((event) => {
    const matchesCategory = categoryFilter === 'All' || event.category === categoryFilter;
    const matchesSize = sizeFilter === 'All' || event.size === sizeFilter;
    return matchesCategory && matchesSize;
  });

  return (
    <div className="animate-fade-in">
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <h1 className="page-hero-title">Our Portfolio</h1>
          <ul className="breadcrumbs">
            <li><a href="/">Home</a></li>
            <li>/</li>
            <li className="breadcrumb-active">Portfolio</li>
          </ul>
        </div>
      </section>

      {/* Portfolio Grid and Filters */}
      <section className="section-padding">
        <div className="container">
          <div className="section-title-wrapper reveal">
            <span className="subtitle">Our Archives</span>
            <h2 className="section-title">Past Celebrations & Events</h2>
            <p className="lead-text">
              Filter through our weddings, house parties, and naming ceremonies. We plan events ranging from intimate gatherings to massive, high-capacity settings.
            </p>
          </div>

          {/* Filtering Widgets */}
          <div className="portfolio-filters-wrapper glass-panel reveal" style={{ padding: '24px', borderRadius: 'var(--border-radius-md)' }}>
            <div>
              <div className="filter-label">Filter by Event Category</div>
              <div className="filter-group">
                {categories.map((cat) => (
                  <button 
                    key={cat} 
                    className={`filter-btn ${categoryFilter === cat ? 'active' : ''}`}
                    onClick={() => setCategoryFilter(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginTop: '16px' }}>
              <div className="filter-label">Filter by Guest Size</div>
              <div className="filter-group">
                {sizes.map((sz) => (
                  <button 
                    key={sz} 
                    className={`filter-btn ${sizeFilter === sz ? 'active' : ''}`}
                    onClick={() => setSizeFilter(sz)}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Grid Display */}
          {filteredEvents.length > 0 ? (
            <div className="portfolio-grid">
              {filteredEvents.map((event, idx) => (
                <div key={event.id} className={`portfolio-card img-zoom-hover reveal reveal-delay-${(idx % 3) + 1}`}>
                  <div className="portfolio-img-box">
                    <img src={event.coverImage} alt={event.title} className="portfolio-img" />
                    <span className="portfolio-tag">{event.category}</span>
                  </div>
                  <div className="portfolio-body">
                    <div className="portfolio-meta">
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Calendar size={12} />
                        {event.date}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Users size={12} />
                        {event.guestCapacity} Guests
                      </span>
                    </div>
                    
                    <h3 className="portfolio-card-title">{event.title}</h3>
                    <div className="portfolio-card-hashtag">{event.hashtag || '#RiamEvents'}</div>
                    
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '14px' }}>
                      <MapPin size={12} />
                      {event.location}
                    </div>

                    <p className="portfolio-card-summary">{event.summary}</p>
                    
                    <Link to={`/portfolio/${event.id}`} className="btn btn-primary" style={{ marginTop: 'auto', width: '100%' }}>
                      <Eye size={16} />
                      View Event Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-data-msg glass-panel">
              No events found matching the selected filters. Please adjust your categories.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

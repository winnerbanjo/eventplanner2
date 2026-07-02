import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, ArrowRight, Check, ListChecks, HelpCircle, Leaf, Coffee, Wine } from 'lucide-react';
import { getPolicies, getJuices } from '../db';
import { fruitCategories, fruitCupsMenu, otherFruitServices, yogurtParfait, cupOptions, displayOptions } from '../data';

export default function RiamFruits() {
  const [policies, setPolicies] = useState([]);
  const [juices, setJuices] = useState([]);

  useEffect(() => {
    setPolicies(getPolicies());
    setJuices(getJuices());
  }, []);

  const whatsappOrderUrl = "https://wa.me/2349034407556?text=Hello%20Riam%20Fruits%20and%20More!%20I%20would%20like%20to%20order%20some%20fresh%20fruits%2Fparfaits%20for%20my%20event.";

  return (
    <div className="animate-fade-in" style={{ '--primary-color': '#2E7D32', '--primary-hover': '#1B5E20', '--secondary-color': '#E6A100', '--accent-purple': '#F1F8E9' }}>
      {/* 1. HERO SECTION */}
      <section className="page-hero" style={{ background: "linear-gradient(rgba(46, 125, 50, 0.85), rgba(46, 125, 50, 0.85)), url('/images/fruit_bar_setup.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container">
          <span style={{ textTransform: 'uppercase', letterSpacing: '3px', fontSize: '13px', color: 'var(--secondary-color)', fontWeight: '700' }}>
            Healthy & Refreshing
          </span>
          <h1 className="page-hero-title" style={{ marginTop: '8px', fontSize: '48px', color: '#FFFFFF' }}>Riam Fruits and More</h1>
          <p style={{ color: 'rgba(255,255,255,0.9)', maxWidth: '600px', margin: '0 auto 24px auto', fontSize: '16px' }}>
            Add natural sweetness, vibrant color, and fresh energy to your celebrations with premium fruit cups, yoghurt parfaits, cold-pressed juices, and stunning event fruit bars.
          </p>
          <ul className="breadcrumbs">
            <li><Link to="/">Home</Link></li>
            <li>/</li>
            <li className="breadcrumb-active" style={{ color: 'var(--secondary-color)' }}>Riam Fruits & More</li>
          </ul>
        </div>
      </section>

      {/* 2. PRODUCT CATEGORIES */}
      <section className="section-padding">
        <div className="container">
          <div className="section-title-wrapper">
            <span className="subtitle" style={{ color: 'var(--primary-color)' }}>Sister Brand</span>
            <h2 className="section-title">Our Fruit Experiences</h2>
            <p className="lead-text">
              We provide premium, beautifully presented fruit catering to delight your guests and add a clean, wholesome refreshment alternative to your celebrations.
            </p>
          </div>

          <div className="services-grid">
            {fruitCategories.map((cat) => (
              <div key={cat.id} className="service-card glass-panel" style={{ borderTop: '4px solid var(--primary-color)' }}>
                <div className="portfolio-img-box" style={{ height: '180px', borderRadius: '8px', marginBottom: '20px' }}>
                  <img src={cat.image} alt={cat.title} className="portfolio-img" />
                </div>
                <h3 className="service-card-title">{cat.title}</h3>
                <p className="service-card-desc" style={{ fontSize: '14px' }}>{cat.description}</p>
                <div style={{ display: 'flex', justifyContent: 'between', alignItems: 'center', marginTop: 'auto', borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '12px' }}>
                  <span style={{ fontWeight: '700', color: 'var(--primary-color)' }}>Starts at {cat.startingPrice}</span>
                  <a href={whatsappOrderUrl} target="_blank" rel="noopener noreferrer" className="btn-text" style={{ marginLeft: 'auto', fontSize: '13px' }}>
                    Order Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FRUIT CUPS MENU */}
      <section id="cups" className="section-padding" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="container">
          <div className="section-title-wrapper">
            <span className="subtitle" style={{ color: 'var(--primary-color)' }}>Sweet & Diced</span>
            <h2 className="section-title">Fruit Cup Selection</h2>
            <p className="lead-text">
              Fresh seasonal fruits, carefully hand-diced and layered in hygienic glass cups.
            </p>
          </div>

          <div className="services-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            {fruitCupsMenu.map((cup, idx) => (
              <div key={idx} className="about-block-card glass-panel" style={{ padding: '30px', borderTop: '4px solid var(--secondary-color)', display: 'flex', flexDirection: 'column', height: '100%' }}>
                <h3 style={{ fontSize: '22px', color: 'var(--primary-color)', marginBottom: '8px' }}>{cup.name}</h3>
                <div style={{ fontSize: '24px', fontWeight: '800', color: 'var(--text-dark)', marginBottom: '20px' }}>
                  {cup.price} <span style={{ fontSize: '13px', fontWeight: '400', color: 'var(--text-muted)' }}>/ per cup</span>
                </div>
                
                <h4 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '12px', fontWeight: '700' }}>Fruits Included:</h4>
                <ul className="service-features-list" style={{ flexGrow: '1' }}>
                  {cup.fruits.map((fr, fIdx) => (
                    <li key={fIdx} className="service-feature-item" style={{ fontSize: '14px' }}>
                      <Check size={14} color="var(--primary-color)" />
                      <span>{fr}</span>
                    </li>
                  ))}
                </ul>
                
                <a 
                  href={`https://wa.me/2349034407556?text=Hello%20Riam%20Fruits%20and%20More!%20I%20would%20like%20to%20order%20the%20${encodeURIComponent(cup.name)}%20options.`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-secondary" 
                  style={{ marginTop: '20px', width: '100%', borderColor: 'var(--primary-color)', color: 'var(--primary-color)' }}
                >
                  Order Cup
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. GREEK YOGHURT PARFAIT SECTION */}
      <section id="parfaits" className="section-padding" style={{ backgroundColor: 'var(--accent-purple)' }}>
        <div className="container about-intro-grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '60px' }}>
          <div className="about-intro-image">
            <img src="/images/fruit_tree.jpg" alt="Greek Yoghurt Parfait Display" className="about-img-main" />
          </div>
          <div>
            <span className="subtitle" style={{ color: 'var(--primary-color)' }}>Creamy & Crunchy</span>
            <h2 className="section-title" style={{ textAlign: 'left', margin: '0 0 20px 0' }}>{yogurtParfait.title}</h2>
            <p className="lead-text" style={{ marginBottom: '24px', fontSize: '16px', lineHeight: '1.7' }}>
              {yogurtParfait.description}
            </p>

            <h3 style={{ fontSize: '15px', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '12px', color: 'var(--primary-color)', fontWeight: '700' }}>
              Premium Ingredients:
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px 20px', marginBottom: '30px' }}>
              {yogurtParfait.ingredients.map((ing, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}>
                  <Leaf size={14} color="var(--primary-color)" />
                  <span>{ing}</span>
                </div>
              ))}
            </div>

            <h3 style={{ fontSize: '15px', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '12px', color: 'var(--primary-color)', fontWeight: '700' }}>
              Available Sizes & Prices:
            </h3>
            <div className="inquiry-detail-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)', backgroundColor: 'var(--white)', padding: '20px', borderRadius: '12px', border: '1px solid rgba(46,125,50,0.08)' }}>
              {yogurtParfait.prices.map((pr, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: idx < 2 ? '1px solid rgba(0,0,0,0.05)' : 'none', fontSize: '14px' }}>
                  <span style={{ fontWeight: '600' }}>{pr.size}</span>
                  <span style={{ fontWeight: '700', color: 'var(--primary-color)' }}>{pr.price}</span>
                </div>
              ))}
            </div>

            <a href={whatsappOrderUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ marginTop: '24px' }}>
              Book Parfait Station
            </a>
          </div>
        </div>
      </section>

      {/* 5. FRESH FRUIT JUICE MENU */}
      <section id="juices" className="section-padding" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="container">
          <div className="section-title-wrapper">
            <span className="subtitle" style={{ color: 'var(--primary-color)' }}>100% Cold-Pressed</span>
            <h2 className="section-title">Fresh Fruit Juices</h2>
            <p className="lead-text">
              Completely organic, ice-cold fruit juices with no added sugar, water, or chemical preservatives.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '30px' }}>
            {/* Juice Column 1 */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {juices.slice(0, 5).map((juice, idx) => (
                <div key={idx} className="about-block-card glass-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 24px' }}>
                  <div>
                    <h3 style={{ fontSize: '18px', color: 'var(--primary-color)' }}>{juice.name}</h3>
                    <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>{juice.desc}</p>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
                    <span style={{ fontWeight: '800', fontSize: '16px', color: 'var(--text-dark)' }}>{juice.price}</span>
                    <a href={`https://wa.me/2349034407556?text=I%20want%20to%20order%20the%20juice%3A%20${encodeURIComponent(juice.name)}`} target="_blank" rel="noopener noreferrer" style={{ fontSize: '11px', color: 'var(--primary-color)', fontWeight: '700', textTransform: 'uppercase' }}>
                      Order
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Juice Column 2 */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {juices.slice(5, 10).map((juice, idx) => (
                <div key={idx} className="about-block-card glass-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 24px' }}>
                  <div>
                    <h3 style={{ fontSize: '18px', color: 'var(--primary-color)' }}>{juice.name}</h3>
                    <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>{juice.desc}</p>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
                    <span style={{ fontWeight: '800', fontSize: '16px', color: 'var(--text-dark)' }}>{juice.price}</span>
                    <a href={`https://wa.me/2349034407556?text=I%20want%20to%20order%20the%20juice%3A%20${encodeURIComponent(juice.name)}`} target="_blank" rel="noopener noreferrer" style={{ fontSize: '11px', color: 'var(--primary-color)', fontWeight: '700', textTransform: 'uppercase' }}>
                      Order
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. OTHER FRUIT SERVICES */}
      <section className="section-padding">
        <div className="container">
          <div className="section-title-wrapper">
            <span className="subtitle" style={{ color: 'var(--primary-color)' }}>Creative Platters</span>
            <h2 className="section-title">Other Fruit Services</h2>
            <p className="lead-text">
              Try our specialized presentations, customized baskets, and dessert accessories.
            </p>
          </div>

          <div className="portfolio-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
            {otherFruitServices.map((srv, idx) => (
              <div key={idx} className="portfolio-card" style={{ borderTop: '3px solid var(--primary-color)' }}>
                <div className="portfolio-img-box" style={{ height: '180px' }}>
                  <img src={srv.image} alt={srv.name} className="portfolio-img" />
                </div>
                <div className="portfolio-body" style={{ padding: '20px' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '8px' }}>{srv.name}</h3>
                  <div style={{ fontWeight: '700', color: 'var(--primary-color)', fontSize: '15px', marginBottom: '8px' }}>{srv.price}</div>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.5' }}>{srv.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CUP OPTIONS GALLERY */}
      <section className="section-padding" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="container">
          <div className="section-title-wrapper">
            <span className="subtitle" style={{ color: 'var(--primary-color)' }}>Bespoke Presentation</span>
            <h2 className="section-title">Choose Your Cup Style</h2>
            <p className="lead-text">
              Select from our 12 premium glass and ceramic cup styles. Mention the cup number in your quote request.
            </p>
          </div>

          <div className="portfolio-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
            {cupOptions.map((cup) => (
              <div key={cup.id} className="about-block-card glass-panel" style={{ padding: '20px', textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: '120px' }}>
                <div style={{ fontSize: '12px', fontWeight: '800', color: 'var(--secondary-color)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>
                  Style {cup.id}
                </div>
                <h3 style={{ fontSize: '16px', color: 'var(--primary-color)' }}>{cup.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. EVENT FRUIT BAR SETUPS */}
      <section id="setups" className="section-padding">
        <div className="container">
          <div className="section-title-wrapper">
            <span className="subtitle" style={{ color: 'var(--primary-color)' }}>Station Inspirations</span>
            <h2 className="section-title">Fruit Bar & Event Setups</h2>
            <p className="lead-text">
              Elevate your reception hall visual aesthetic with customized display units.
            </p>
          </div>

          <div className="portfolio-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            {displayOptions.map((opt, idx) => (
              <div key={idx} className="portfolio-card">
                <div className="portfolio-img-box" style={{ height: '240px' }}>
                  <img src={idx % 2 === 0 ? "/images/fruit_bar_setup.jpg" : "/images/fruit_tree.jpg"} alt={opt.name} className="portfolio-img" />
                </div>
                <div className="portfolio-body">
                  <h3 className="portfolio-card-title">{opt.name}</h3>
                  <p className="portfolio-card-summary" style={{ fontSize: '13px' }}>{opt.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. BOOKING POLICY SECTION */}
      <section className="section-padding" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="container" style={{ maxWidth: '850px' }}>
          <div className="form-panel glass-panel" style={{ borderTop: '4px solid var(--primary-color)', padding: '40px' }}>
            <h2 className="form-title" style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--primary-color)' }}>
              <ListChecks size={28} />
              Booking & Order Information
            </h2>
            <p className="form-subtitle">Please read through our terms and policies before placing orders.</p>

            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {policies.map((pol, idx) => (
                <li key={idx} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', fontSize: '14px', lineHeight: '1.6', color: 'var(--text-muted)' }}>
                  <span style={{ color: 'var(--primary-color)', fontWeight: '700', flexShrink: 0 }}>✓</span>
                  <span>{pol}</span>
                </li>
              ))}
            </ul>

            <div style={{ borderTop: '1px solid rgba(0,0,0,0.08)', marginTop: '30px', paddingTop: '20px', fontSize: '13px', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <div><strong>Brand Office:</strong> 20, Ijeun Lukos, Abeokuta, Ogun State</div>
              <div><strong>Instagram Fruits:</strong> @riamfruits.andmore</div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. CTA ORDER BANNER */}
      <section className="section-padding final-cta" style={{ background: "linear-gradient(rgba(46, 125, 50, 0.9), rgba(46, 125, 50, 0.9)), url('/images/fruit_bar_setup.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container">
          <h2 className="section-title">Ready to Book a Fruit Experience?</h2>
          <p className="lead-text">
            Add a healthy, gorgeous, and vibrant refreshment feature to your next celebration.
          </p>
          <div className="cta-buttons">
            <a 
              href={whatsappOrderUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-whatsapp-cta"
            >
              <ShoppingCart size={16} />
              Order via WhatsApp
            </a>
            <Link to="/request-quote?service=fruits" className="btn btn-primary" style={{ background: 'var(--secondary-color)', boxShadow: '0 8px 20px -8px var(--secondary-color)' }}>
              Request Fruit Proposal
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

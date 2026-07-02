import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, Instagram, MapPin, MessageSquare, ShieldAlert } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Info */}
          <div className="footer-brand">
            <Link to="/">
              <img src="/images/logo.png" alt="Riam Events Logo" className="footer-logo" />
            </Link>
            <p>
              Crafting Memories, One Event at a Time. Riam Events provides premium planning and coordination, while Riam Fruits & More delivers fresh healthy fruit experiences for your celebrations.
            </p>
          </div>

          {/* Riam Events Column */}
          <div>
            <h3 className="footer-title">Riam Events</h3>
            <ul className="footer-links-list">
              <li className="footer-link-item"><Link to="/services">Event Planning</Link></li>
              <li className="footer-link-item"><Link to="/services">Event Coordination</Link></li>
              <li className="footer-link-item"><Link to="/services">Event Consultation</Link></li>
              <li className="footer-link-item"><Link to="/services">Ushering Services</Link></li>
              <li className="footer-link-item"><Link to="/services">Bouncers & Security</Link></li>
              <li className="footer-link-item"><Link to="/services">Vendor Sourcing</Link></li>
            </ul>
          </div>

          {/* Riam Fruits and More Column */}
          <div>
            <h3 className="footer-title">Riam Fruits & More</h3>
            <ul className="footer-links-list">
              <li className="footer-link-item"><Link to="/fruits#cups">Fruit Cups</Link></li>
              <li className="footer-link-item"><Link to="/fruits#parfaits">Greek Yoghurt Parfait</Link></li>
              <li className="footer-link-item"><Link to="/fruits#juices">Fresh Juices</Link></li>
              <li className="footer-link-item"><Link to="/fruits#setups">Fruit Bar Setup</Link></li>
              <li className="footer-link-item"><Link to="/fruits">Pineapple Boat</Link></li>
              <li className="footer-link-item"><Link to="/fruits">Fruit Tree</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="footer-title">Get In Touch</h3>
            <ul className="footer-contact-list">
              <li className="footer-contact-item">
                <Phone size={18} className="footer-contact-icon" />
                <div>
                  <a href="tel:09034407556" className="hover:text-white">09034407556</a>
                </div>
              </li>
              <li className="footer-contact-item">
                <MessageSquare size={18} className="footer-contact-icon" />
                <div>
                  <a href="https://wa.me/2349034407556" target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp Chat</a>
                </div>
              </li>
              <li className="footer-contact-item">
                <Instagram size={18} className="footer-contact-icon" />
                <div>
                  <a href="https://instagram.com/riam_events" target="_blank" rel="noopener noreferrer" className="hover:text-white" style={{ display: 'block', marginBottom: '4px' }}>
                    Events: @riam_events
                  </a>
                  <a href="https://instagram.com/riamfruits.andmore" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    Fruits: @riamfruits.andmore
                  </a>
                </div>
              </li>
              <li className="footer-contact-item">
                <Mail size={18} className="footer-contact-icon" />
                <div style={{ wordBreak: 'break-all' }}>
                  <a href="mailto:rikcakeandfruitdessert@gmail.com" className="hover:text-white">rikcakeandfruitdessert@gmail.com</a>
                </div>
              </li>
              <li className="footer-contact-item">
                <MapPin size={18} className="footer-contact-icon" />
                <div>
                  Office: 20, Ijeun Lukos, Abeokuta, Ogun State
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>&copy; {currentYear} Riam Events & Riam Fruits. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

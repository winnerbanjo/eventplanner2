import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

// Styling resets & assets
import './index.css';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import EventDetails from './pages/EventDetails';
import Testimonials from './pages/Testimonials';
import Process from './pages/Process';
import Contact from './pages/Contact';
import RequestQuote from './pages/RequestQuote';
import AdminDashboard from './pages/AdminDashboard';
import NotFound from './pages/NotFound';
import RiamFruits from './pages/RiamFruits';


// DB Seed Loader
import { initializeDB } from './db';

// Scroll Restoration & Animation Observer Utility
function ScrollAndReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    // Wait a brief moment for components to render
    const timer = setTimeout(() => {
      const observerOptions = {
        threshold: 0.05,
        rootMargin: '0px 0px -40px 0px'
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      }, observerOptions);

      const targets = document.querySelectorAll('.reveal');
      targets.forEach(t => observer.observe(t));

      return () => {
        targets.forEach(t => observer.unobserve(t));
      };
    }, 150);

    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
}

export default function App() {
  // Initialize the LocalStorage database structure
  useEffect(() => {
    initializeDB();
  }, []);

  return (
    <Router>
      <ScrollAndReveal />
      
      {/* Premium Glass Header Navigation */}
      <Navbar />

      {/* Main Pages Switch */}
      <main style={{ minHeight: '80vh' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/portfolio/:id" element={<EventDetails />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/process" element={<Process />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/request-quote" element={<RequestQuote />} />
          <Route path="/fruits" element={<RiamFruits />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {/* Floating pulsing WhatsApp action button */}
      <FloatingWhatsApp />

      {/* Footer Branding & Social Shortcuts */}
      <Footer />
    </Router>
  );
}

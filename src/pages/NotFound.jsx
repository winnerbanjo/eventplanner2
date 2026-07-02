import React from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="container animate-fade-in" style={{ padding: '160px 24px 100px 24px', textAlign: 'center' }}>
      <div className="service-icon-box" style={{ margin: '0 auto 24px auto', width: '80px', height: '80px', fontSize: '32px' }}>
        <HelpCircle size={36} />
      </div>
      <h1 style={{ fontSize: '64px', fontFamily: 'var(--font-display)', color: 'var(--primary-color)', marginBottom: '16px' }}>404</h1>
      <h2 style={{ fontSize: '24px', marginBottom: '16px' }}>Page Not Found</h2>
      <p className="lead-text" style={{ marginBottom: '32px', maxWidth: '500px', marginLeft: 'auto', marginRight: 'auto' }}>
        The page you are trying to visit might have been renamed, removed, or is temporarily unavailable.
      </p>
      <Link to="/" className="btn btn-primary">
        <ArrowLeft size={16} />
        Return to Home Page
      </Link>
    </div>
  );
}

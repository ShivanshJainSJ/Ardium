import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ArdiumLogoSvg from './ArdiumLogoSvg';
import SocialLinks from './SocialLinks';

export default function Footer() {
  const [toast, setToast] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('hello@ardium.tech');
    } catch {
      // fallback silently
    }
    setToast('Copied hello@ardium.tech');
    window.setTimeout(() => setToast(''), 2500);
  };

  return (
    <footer className="footer">
      <div className="footer-watermark-wrap" aria-hidden="true">
        <span className="footer-watermark">ardium</span>
      </div>

      <div className="container footer-grid">
        {/* Brand Column */}
        <div>
          <Link to="/" className="nav-brand" aria-label="ardium home">
            <ArdiumLogoSvg size={24} />
            <span className="nav-wordmark">ardium</span>
          </Link>
          <p className="footer-tagline">
            Big ideas deserve affordable solutions. Founded in India.
          </p>
        </div>

        {/* Navigation Column */}
        <div>
          <span className="mono-label footer-col-title">NAVIGATION</span>
          <ul className="footer-nav-list">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/how-it-works">How It Works</Link></li>
            <li><Link to="/estimator">Project Estimator</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Direct Contact Column */}
        <div>
          <span className="mono-label footer-col-title">DIRECT CONTACT</span>
          <ul className="footer-nav-list">
            <li>
              <button
                type="button"
                className="footer-copy-email"
                onClick={handleCopyEmail}
                title="Click to copy hello@ardium.tech"
              >
                hello@ardium.tech
              </button>
            </li>
            <li>
              <a
                href="https://wa.me/917900921775?text=Hi%20Ardium%2C%20I%27d%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp &rarr;
              </a>
            </li>
          </ul>
          <SocialLinks className="footer-socials" />
        </div>
      </div>

      <div className="container footer-bottom">
        <span>&copy; 2026 ardium. All rights reserved.</span>
        <span className="mono-badge">DIGITAL SOLUTIONS &amp; SOFTWARE</span>
      </div>

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </footer>
  );
}

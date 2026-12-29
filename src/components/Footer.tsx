import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ArdiumLogoSvg from './ArdiumLogoSvg';
import SocialLinks from './SocialLinks';

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('hello@ardium.tech');
    } catch {
      // ignore clipboard errors
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" className="nav-brand" aria-label="Ardium home">
            <ArdiumLogoSvg size={24} />
            <span className="nav-wordmark">ardium</span>
          </Link>
          <p className="footer-tagline">
            Your Ideas. Our Expertise. Real Solutions. An independent software, AI, and digital solutions company founded in India.
          </p>
          <p className="footer-msme">
            MSME (Udyam) Registered: UDYAM-HR-05-0222018 &bull; Gurugram, Haryana, India
          </p>
        </div>

        <div>
          <span className="eyebrow-mono footer-col-title" style={{ color: 'var(--ink-light-muted)' }}>
            NAVIGATION
          </span>
          <ul className="footer-nav-list">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/work">Our Work</Link></li>
            <li><Link to="/audit">Free Audit</Link></li>
            <li><Link to="/how-it-works">How It Works</Link></li>
            <li><Link to="/estimator">Project Estimator</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/careers">Careers</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <span className="eyebrow-mono footer-col-title" style={{ color: 'var(--ink-light-muted)' }}>
            DIRECT CONTACT
          </span>
          <ul className="footer-nav-list">
            <li>
              <div className="footer-email-row">
                <a href="mailto:hello@ardium.tech">hello@ardium.tech</a>
                <button
                  type="button"
                  className={`footer-copy-btn${copied ? ' copied' : ''}`}
                  onClick={handleCopyEmail}
                  aria-label="Copy email address hello@ardium.tech"
                  title="Copy hello@ardium.tech"
                >
                  {copied ? (
                    <>
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                      </svg>
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </li>
            <li>
              <a
                href="https://wa.me/918920347603?text=Hi%20Ardium%2C%20I%27d%20like%20to%20discuss%20a%20project."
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
        <span className="eyebrow-mono" style={{ color: 'var(--ink-light-muted)' }}>
          SOFTWARE, AI &amp; DIGITAL SOLUTIONS
        </span>
      </div>
    </footer>
  );
}

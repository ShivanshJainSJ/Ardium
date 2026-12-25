import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import ArdiumLogoSvg from './ArdiumLogoSvg';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Our Work', to: '/#work' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setScrollProgress(pct);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  return (
    <header className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="container nav-inner">
        <Link to="/" className="nav-brand" aria-label="Ardium home">
          <ArdiumLogoSvg size={26} />
          <span className="nav-wordmark">ardium</span>
        </Link>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            if (item.to === '/#work') {
              const isWorkActive = location.pathname === '/' && location.hash === '#work';
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`nav-link${isWorkActive ? ' active' : ''}`}
                >
                  {item.label}
                  <span className="nav-active-bar" aria-hidden="true" />
                </Link>
              );
            }
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `nav-link${isActive && location.hash !== '#work' ? ' active' : ''}`
                }
              >
                {item.label}
                <span className="nav-active-bar" aria-hidden="true" />
              </NavLink>
            );
          })}
        </nav>

        <div className="nav-actions">
          <Link to="/contact" className="btn btn-sm btn-primary nav-cta-btn">
            Start a Project
          </Link>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className="nav-progress-track" aria-hidden="true">
        <div className="nav-progress-bar" style={{ width: `${scrollProgress}%` }} />
      </div>

      <div className={`mobile-drawer${mobileOpen ? ' open' : ''}`} aria-hidden={!mobileOpen}>
        <div className="mobile-drawer-inner">
          {NAV_ITEMS.map((item) =>
            item.to === '/#work' ? (
              <Link key={item.to} to={item.to} className="mobile-link">
                {item.label}
              </Link>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `mobile-link${isActive ? ' active' : ''}`}
              >
                {item.label}
              </NavLink>
            )
          )}
          <Link to="/contact" className="btn btn-accent btn-full" style={{ marginTop: '8px' }}>
            Start a Project &rarr;
          </Link>
        </div>
      </div>
    </header>
  );
}

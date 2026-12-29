import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import ArdiumLogoSvg from './ArdiumLogoSvg';
import { PillBase } from '@/components/ui/3d-adaptive-navigation-bar';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Our Work', to: '/work' },
  { label: 'Free Audit', to: '/audit' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const activePillId =
    location.pathname.startsWith('/work')
      ? '/work'
      : location.pathname.startsWith('/audit')
      ? '/audit'
      : location.pathname.startsWith('/services')
      ? '/services'
      : NAV_ITEMS.find((i) => i.to === location.pathname)?.to ?? '/';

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

        <div className="nav-links">
          <PillBase
            items={NAV_ITEMS.map((item) => ({ id: item.to, label: item.label }))}
            activeId={activePillId}
            onSelect={(to) => navigate(to)}
            collapsedWidth={136}
            expandedWidth={560}
            height={42}
          />
        </div>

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

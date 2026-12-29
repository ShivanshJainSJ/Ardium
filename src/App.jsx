import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import HowItWorksPage from './pages/HowItWorksPage';
import EstimatorPage from './pages/EstimatorPage';
import AboutPage from './pages/AboutPage';
import CareersPage from './pages/CareersPage';
import ContactPage from './pages/ContactPage';
import WorkPage from './pages/Work';
import AuditPage from './pages/Audit';
import { SERVICE_CATEGORIES } from './data/services';

function useRouteMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    let title = 'Ardium — Digital Solutions, Software, AI & Creative Services';
    let description =
      'Ardium helps individuals, startups, and businesses turn ideas into affordable websites, mobile apps, custom software, AI solutions, automation, and creative work.';

    if (pathname === '/services') {
      title = 'Services — Ardium';
      description =
        'Explore Ardium services: Websites, Mobile Apps, Custom Software, AI Solutions, Business Automation, Graphic Design, Video Production, and Audio & Voice.';
    } else if (pathname.startsWith('/services/')) {
      const slug = pathname.replace('/services/', '');
      const match = SERVICE_CATEGORIES.find((c) => c.id === slug);
      if (match) {
        title = `${match.title} — Ardium`;
        description = match.summary;
      }
    } else if (pathname === '/how-it-works') {
      title = 'How It Works — Ardium';
      description =
        'Step-by-step project journey, plain-English scoping, ownership terms, and transparent quotations at Ardium.';
    } else if (pathname === '/estimator') {
      title = 'Project Estimator — Ardium';
      description =
        'Outline your service, features, complexity, and timeline to prepare a preliminary project scope for consultation.';
    } else if (pathname === '/about') {
      title = 'About — Ardium';
      description =
        'Ardium is an independent, founder-led software and AI company based in Gurugram, India.';
    } else if (pathname === '/careers') {
      title = 'Careers & Internships — Ardium';
      description =
        'Explore remote internship opportunities in Digital Marketing and Business Development at Ardium.';
    } else if (pathname === '/work') {
      title = 'Interactive Demo Studio (/work) — Ardium';
      description =
        'Explore 12 live interactive Ardium systems across custom websites, Flutter mobile apps, WhatsApp AI bots, bilingual audits, and brand kits.';
    } else if (pathname === '/audit') {
      title = 'Free 111-Point Website Audit — Ardium';
      description =
        'Run an instant speed, security, mobile UX, and WhatsApp conversion check with a bilingual English & Hindi PDF report.';
    } else if (pathname === '/contact') {
      title = 'Start a Project — Ardium';
      description =
        'Tell us what you want to build or automate. Submit a short inquiry or chat directly on WhatsApp.';
    }

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', description);
  }, [pathname]);
}

const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID;

function useGoogleAnalytics() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'page_view',
      page_path: `${pathname}${search}`,
      page_title: document.title,
    });

    if (GA_ID && GA_ID.startsWith('G-') && !document.getElementById('ardium-gtag-js')) {
      window.gtag = function gtag() {
        window.dataLayer.push(arguments);
      };
      window.gtag('js', new Date());
      window.gtag('config', GA_ID, { send_page_view: false });

      const script = document.createElement('script');
      script.id = 'ardium-gtag-js';
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
      document.head.appendChild(script);
    }

    if (GA_ID && typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', {
        page_path: `${pathname}${search}`,
        page_title: document.title,
      });
    }
  }, [pathname, search]);
}

function AnimatedRoutes() {
  const location = useLocation();
  useRouteMeta();
  useGoogleAnalytics();

  return (
    <div key={location.pathname} className="page-transition">
      <Routes location={location}>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/design" element={<Navigate to="/services/design-creative" replace />} />
        <Route path="/services/:serviceId" element={<ServicesPage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route path="/estimator" element={<EstimatorPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/work" element={<WorkPage />} />
        <Route path="/audit" element={<AuditPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/solutions" element={<Navigate to="/services" replace />} />
        <Route path="/studio" element={<Navigate to="/services" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default function App() {
  useEffect(() => {
    const onContextMenu = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      e.preventDefault();
    };

    const onDragStart = (e) => {
      if (e.target?.tagName?.toLowerCase() === 'img') {
        e.preventDefault();
      }
    };

    const onKeyDown = (e) => {
      const key = e.key?.toLowerCase();
      if (
        e.key === 'F12' ||
        ((e.ctrlKey || e.metaKey) && ['u', 's'].includes(key)) ||
        ((e.ctrlKey || e.metaKey) && e.shiftKey && ['i', 'j', 'c'].includes(key))
      ) {
        e.preventDefault();
      }
    };

    document.addEventListener('contextmenu', onContextMenu);
    document.addEventListener('dragstart', onDragStart);
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('contextmenu', onContextMenu);
      document.removeEventListener('dragstart', onDragStart);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <BrowserRouter>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Preloader />
      <ScrollToTop />

      <Navbar />

      <main id="main-content" className="main-content">
        <AnimatedRoutes />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </BrowserRouter>
  );
}

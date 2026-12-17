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
import ContactPage from './pages/ContactPage';
import { SERVICE_CATEGORIES } from './data/services';

function useRouteMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    let title = 'ardium — Digital Solutions, Software, AI & Creative Services';
    let description =
      'Ardium helps individuals, startups, and businesses turn ideas into affordable websites, mobile apps, custom software, AI solutions, automation, and creative work.';

    if (pathname === '/services') {
      title = 'Services — ardium';
      description =
        'Explore Ardium services: Websites, Mobile Apps, Custom Software, AI Solutions, Business Automation, Graphic Design, Video Production, and Audio & Voice.';
    } else if (pathname.startsWith('/services/')) {
      const slug = pathname.replace('/services/', '');
      const match = SERVICE_CATEGORIES.find((c) => c.id === slug);
      if (match) {
        title = `${match.title} — ardium`;
        description = match.summary;
      }
    } else if (pathname === '/how-it-works') {
      title = 'How It Works — ardium';
      description =
        'Step-by-step project journey, plain-English scoping, ownership terms, and transparent quotations at Ardium.';
    } else if (pathname === '/estimator') {
      title = 'Project Estimator — ardium';
      description =
        'Outline your service, features, complexity, and timeline to prepare a preliminary project scope for consultation.';
    } else if (pathname === '/about') {
      title = 'About — ardium';
      description =
        'Ardium is an independent, founder-operated technology and digital solutions startup founded in India.';
    } else if (pathname === '/contact') {
      title = 'Start a Project — ardium';
      description =
        'Tell us what you want to build or automate. Submit a short inquiry or chat directly on WhatsApp.';
    }

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', description);
  }, [pathname]);
}

function AnimatedRoutes() {
  const location = useLocation();
  useRouteMeta();

  return (
    <div key={location.pathname} className="page-transition">
      <Routes location={location}>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:serviceId" element={<ServicesPage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route path="/estimator" element={<EstimatorPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/solutions" element={<Navigate to="/services" replace />} />
        <Route path="/studio" element={<Navigate to="/services" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Preloader />
      <ScrollToTop />
      <div className="ambient-bg" aria-hidden="true">
        <div className="ambient-glow" />
        <div className="ambient-grid" />
      </div>

      <Navbar />

      <main id="main-content" className="main-content">
        <AnimatedRoutes />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </BrowserRouter>
  );
}

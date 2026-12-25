import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ArdiumLogoSvg from '../components/ArdiumLogoSvg';
import HeroBrandDisplay from '../components/HeroBrandDisplay';
import ServiceAnimationShowcase from '../components/ServiceAnimationShowcase';
import PortfolioSection from '../components/PortfolioSection';
import Reveal from '../components/Reveal';

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Tell us your idea.',
    desc: 'Share what you want to build, automate, or design in everyday language. You do not need technical specifications or a formal brief to start.',
  },
  {
    num: '02',
    title: 'We understand your requirements.',
    desc: 'We ask the right questions on a quick call or chat to clarify who it is for, what problem it solves, and what features actually matter.',
  },
  {
    num: '03',
    title: 'We plan scope, budget, and timeline.',
    desc: 'Before any work begins, you receive a plain-English breakdown of deliverables, honest feasibility notes, timeline, and pricing.',
  },
  {
    num: '04',
    title: 'We design and build.',
    desc: 'Our team designs the interface and engineers the solution in focused milestones—keeping you updated with real progress along the way.',
  },
  {
    num: '05',
    title: 'You review the work.',
    desc: 'You test the live build, review the creatives, and share feedback so we can refine the details within the agreed scope.',
  },
  {
    num: '06',
    title: 'We deliver the solution.',
    desc: 'We launch, hand over your agreed source code, accounts, and assets, and walk you through how everything works.',
  },
];

const HOME_FAQS = [
  {
    q: 'What can Ardium build?',
    a: 'We design and build websites, web applications, Android and iOS mobile apps, custom internal software (billing, inventory, CRM), practical AI solutions, business automation workflows, graphic & brand design, video production, and audio & voice work.',
  },
  {
    q: 'How do I start a project?',
    a: 'Use the "Start a Project" form on our Contact page or message us directly on WhatsApp. Tell us what you have in mind in plain language, and we will reply to schedule a short discussion.',
  },
  {
    q: 'How much does a project cost?',
    a: 'Cost depends on what you need—a single landing page or design kit is very different from a custom mobile app or ERP system. After understanding your requirements, we share a clear, itemized quote before you commit.',
  },
  {
    q: 'How long does development take?',
    a: 'Timelines vary with scope and complexity. Focused design work or landing pages typically take days to a couple of weeks, while custom web platforms or mobile apps take longer. We share an estimated schedule alongside your quote.',
  },
  {
    q: 'Can I request changes?',
    a: 'Yes. Each project includes agreed review checkpoints so you can request refinements. If you decide to add major new features mid-way, we discuss the scope and cost impact transparently before proceeding.',
  },
  {
    q: 'Who owns the delivered source code?',
    a: 'For custom client software, websites, and creative deliverables, agreed source code and final assets are handed over to you upon project completion and final settlement.',
  },
  {
    q: 'Are hosting and third-party services included?',
    a: 'Domain names, cloud hosting, app store developer accounts, paid APIs, and third-party SaaS subscriptions are typically billed directly in your own accounts so you retain full ownership, though we help configure and deploy everything.',
  },
  {
    q: 'Do you work with small businesses and individuals?',
    a: 'Yes. We work with individuals, creators, students, local businesses, startups, and growing companies—tailoring the scope so it makes practical sense for your stage and budget.',
  },
];

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [wordmarkTilt, setWordmarkTilt] = useState({ rx: 0, ry: 0 });

  const handleWordmarkMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setWordmarkTilt({
      rx: Number((-y * 18).toFixed(2)),
      ry: Number((x * 22).toFixed(2)),
    });
  };

  const resetWordmarkTilt = () => setWordmarkTilt({ rx: 0, ry: 0 });

  return (
    <>
      {/* 1. SIGNATURE SERVICE ANIMATION HERO (Warm Off-White) */}
      <section className="studio-hero">
        <div className="container">
          <div className="hero-sig-grid">
            <div className="hero-sig-left">
              <div
                className="hero-wordmark-lockup hero-wordmark-3d-stage"
                onMouseMove={handleWordmarkMove}
                onMouseLeave={resetWordmarkTilt}
              >
                <ArdiumLogoSvg size={64} className="hero-logo-anim" animateTrace />
                <div
                  className="hero-wordmark-3d-root"
                  style={{
                    transform: `rotateX(${wordmarkTilt.rx}deg) rotateY(${wordmarkTilt.ry}deg)`,
                  }}
                >
                  {[1, 2, 3, 4, 5, 6, 7].map((layer) => (
                    <span
                      key={layer}
                      aria-hidden="true"
                      className="hero-wordmark-xl hero-wordmark-3d-layer"
                      style={{
                        transform: `translateZ(${-layer * 2.2}px)`,
                        opacity: Number((0.36 - layer * 0.042).toFixed(3)),
                      }}
                    >
                      ardium
                    </span>
                  ))}
                  <h1 className="hero-wordmark-xl hero-wordmark-3d-front">ardium</h1>
                </div>
              </div>

              <p className="hero-sig-sub">
                Independent software and AI company. We build custom web &amp; mobile apps, business automations, AI systems, and digital media—alongside our own software products.
              </p>

              <div className="hero-cta-row">
                <Link to="/contact" className="btn btn-primary">
                  Start a Project &rarr;
                </Link>
                <Link to="/services" className="btn btn-outline">
                  Explore Services
                </Link>
              </div>
            </div>

            <HeroBrandDisplay />
          </div>
        </div>
      </section>

      {/* 2. SERVICES ANIMATION SHOWCASE (Deep Charcoal) */}
      <ServiceAnimationShowcase />

      {/* 3. SELECTED WORK (Midnight Navy) */}
      <PortfolioSection />

      {/* 4. HOW WE WORK (Warm Off-White 6-Step Editorial Timeline) */}
      <section className="section-light" id="process">
        <div className="container">
          <div className="process-split">
            <Reveal>
              <div className="process-sticky">
                <span className="eyebrow-mono accent">HOW WE WORK</span>
                <h2 className="section-heading">
                  Clear steps from <span className="serif-italic">first call</span> to handover.
                </h2>
                <p className="editorial-lead" style={{ marginTop: '18px' }}>
                  No agency jargon or black-box development. You always know what is being built, why it costs what it does, and when you will see it.
                </p>
                <div style={{ marginTop: '28px', display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                  <Link to="/estimator" className="btn btn-primary">
                    Try Project Estimator &rarr;
                  </Link>
                  <Link to="/how-it-works" className="btn btn-outline">
                    Detailed Process
                  </Link>
                </div>
              </div>
            </Reveal>

            <div className="process-timeline">
              {PROCESS_STEPS.map((step, idx) => (
                <Reveal key={step.num} delay={idx * 45}>
                  <div className="process-step-row">
                    <span className="process-num">{step.num}</span>
                    <div>
                      <h3 className="process-title">{step.title}</h3>
                      <p className="process-desc">{step.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. ABOUT ARDIUM (Warm Stone + Real Leadership) */}
      <section className="section-stone" id="about">
        <div className="container">
          <div className="about-editorial-grid">
            <Reveal>
              <div>
                <span className="eyebrow-mono accent">ABOUT ARDIUM</span>
                <h2 className="section-heading">
                  A founder-led software and AI company built for <span className="serif-italic">real</span> problems.
                </h2>
                <div className="about-prose" style={{ marginTop: '24px' }}>
                  <p>
                    We combine full-stack engineering, practical AI workflows, and creative production under one roof—with direct founder communication, transparent pricing, and clean code handover.
                  </p>
                  <p>
                    Ardium is an independent technology company founded in Gurugram, India. Getting dependable digital work built often feels either overpriced by large agencies or fragmented across disconnected freelancers—we bridge that gap with practical, founder-led execution.
                  </p>
                </div>
                <div style={{ marginTop: '26px' }}>
                  <Link to="/about" className="editorial-link">
                    Read more about Ardium &rarr;
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="founders-stack">
                <div className="founder-card">
                  <img
                    src="/images/shivansh-jain.jpg"
                    alt="Shivansh Jain, Founder of Ardium"
                    className="founder-avatar"
                    loading="lazy"
                  />
                  <div>
                    <h3 className="founder-name">Shivansh Jain</h3>
                    <span className="founder-role">Founder</span>
                    <p className="founder-scope">
                      Product architecture, full-stack software, and AI implementation.
                    </p>
                  </div>
                </div>

                <div className="founder-card">
                  <img
                    src="/images/aagam-jain.jpg"
                    alt="Aagam Jain, Co-Founder of Ardium"
                    className="founder-avatar"
                    loading="lazy"
                  />
                  <div>
                    <h3 className="founder-name">Aagam Jain</h3>
                    <span className="founder-role">Co-Founder</span>
                    <p className="founder-scope">
                      Operations, client strategy, and project delivery.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. FAQ (Warm Off-White) */}
      <section className="section-light" id="faq">
        <div className="container">
          <div className="faq-layout">
            <Reveal>
              <div>
                <span className="eyebrow-mono accent">COMMON QUESTIONS</span>
                <h2 className="section-heading">
                  Straight answers before we <span className="serif-italic">begin</span>.
                </h2>
                <p className="editorial-lead" style={{ marginTop: '16px' }}>
                  Still unsure how your idea fits? Send us a short note and we&apos;ll give you an honest look at feasibility and next steps.
                </p>
              </div>
            </Reveal>

            <div className="faq-list">
              {HOME_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className={`faq-item${isOpen ? ' open' : ''}`}>
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                    >
                      <span className="faq-q">{item.q}</span>
                      <span className="faq-plus" aria-hidden="true">
                        +
                      </span>
                    </button>
                    {isOpen && <p className="faq-answer">{item.a}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA (Full-Width Deep Charcoal) */}
      <section className="final-cta-section">
        <svg
          viewBox="0 0 600 260"
          fill="none"
          aria-hidden="true"
          style={{
            position: 'absolute',
            right: '-60px',
            bottom: '-40px',
            width: '440px',
            height: 'auto',
            opacity: 0.14,
            pointerEvents: 'none',
          }}
        >
          <path
            d="M40 220 C120 40, 290 25, 360 155 C410 240, 520 220, 560 110"
            stroke="#A7A2FF"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M90 240 C165 80, 315 65, 380 175"
            stroke="#5950FC"
            strokeWidth="1"
            strokeDasharray="5 6"
          />
        </svg>
        <div className="container final-cta-inner" style={{ position: 'relative', zIndex: 1 }}>
          <Reveal>
            <div>
              <span className="eyebrow-mono accent">START A CONVERSATION</span>
              <h2 className="final-cta-title">
                Have something in <span className="serif-italic">mind</span>?
              </h2>
              <p className="editorial-lead" style={{ marginTop: '18px' }}>
                Tell us what you&apos;re imagining. Let&apos;s figure out how to build it.
              </p>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn btn-accent">
                Start a Project &rarr;
              </Link>
              <a
                href="https://wa.me/918920347603?text=Hi%20Ardium%2C%20I%27d%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Chat on WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

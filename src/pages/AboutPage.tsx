import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';

const COMPARISON_ROWS = [
  {
    criterion: 'Speed to Launch',
    vendors: 'Months of meetings before seeing a working screen',
    ardium: 'Working version in Week 1; live launch in weeks',
  },
  {
    criterion: 'Direct Execution',
    vendors: 'Layers of managers between you and the builders',
    ardium: 'Direct access to the founders and engineers building your product',
  },
  {
    criterion: 'Practical AI',
    vendors: 'AI buzzwords added just to inflate the price',
    ardium: 'Smart automation used only where it saves real time or money',
  },
  {
    criterion: 'Ownership',
    vendors: 'Locked contracts and rigid templates',
    ardium: 'Full ownership of your source code, designs, and accounts',
  },
];

const LEADERSHIP = [
  {
    name: 'Shivansh Jain',
    role: 'Founder',
    scope: 'Product architecture, full-stack & AI engineering',
  },
  {
    name: 'Aagam Jain',
    role: 'Co-Founder',
    scope: 'Operations, strategy & business partnerships',
  },
];

const FAQS = [
  {
    q: 'How quickly can we get started?',
    a: 'Typically within 2–3 days after a short 15-minute call to align on what you need.',
  },
  {
    q: 'Do I own the code and designs once finished?',
    a: 'Yes. Upon completion, all source code, repositories, domains, and accounts belong completely to you.',
  },
  {
    q: "What if I don't have a technical background?",
    a: "You don't need one. Tell us what your business needs or where your team is losing time, and we handle the design, tech, and launch.",
  },
  {
    q: 'Do you offer support after launch?',
    a: 'Yes—every build includes post-launch handover and support, plus optional ongoing updates as your business grows.',
  },
];

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      {/* 1. Editorial Hero Section */}
      <section className="page-hero">
        <div className="container">
          <span className="mono-badge section-eyebrow">ABOUT ARDIUM</span>
          <h1 className="page-title">
            A software and AI company built for real-world speed.
          </h1>
          <p className="page-subtitle" style={{ maxWidth: '640px' }}>
            Most software companies move too slowly, overcomplicate simple problems, and drown businesses in technical jargon. Ardium builds practical, fast software—creating our own everyday products while engineering custom apps and AI systems for growing companies.
          </p>
        </div>
      </section>

      {/* 2. Two-Track Company Model (01 / WHAT WE DO) */}
      <section className="section-editorial section-bordered">
        <div className="container">
          <Reveal>
            <div className="about-split">
              <div className="about-sticky-label">
                <span className="mono-label" style={{ color: '#5950fc' }}>01 / OUR FOCUS</span>
              </div>
              <div className="about-narrative">
                <p>
                  Ardium is built around two clear pillars. First, we build standalone software products—like TradePulse, Speak-to-Bill, and StayOS—designed to solve everyday operational bottlenecks in trading, billing, and property management.
                </p>
                <p>
                  Second, we partner directly with business owners and founders to design, build, and launch custom websites, mobile apps, and WhatsApp/AI automations that replace hours of manual work.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Clean Contrast Grid (02 / THE ARDIUM DIFFERENCE) */}
      <section className="section-editorial section-bordered">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="mono-badge section-eyebrow" style={{ color: '#5950fc' }}>
                02 / THE ARDIUM DIFFERENCE
              </span>
              <h2 className="section-title">Typical Software Vendors vs. Ardium</h2>
            </div>
          </Reveal>

          <div className="contrast-table" role="table" aria-label="Typical Software Vendors vs. Ardium">
            <div className="contrast-row contrast-head" role="row">
              <div className="contrast-cell" role="columnheader">
                <span className="mono-label">DIMENSION</span>
              </div>
              <div className="contrast-cell" role="columnheader">
                <span className="mono-label">TYPICAL VENDORS</span>
              </div>
              <div className="contrast-cell" role="columnheader">
                <span className="mono-label" style={{ color: '#5950fc' }}>ARDIUM</span>
              </div>
            </div>

            {COMPARISON_ROWS.map((row, idx) => (
              <Reveal key={row.criterion} delay={idx * 50}>
                <div className="contrast-row" role="row">
                  <div className="contrast-cell contrast-criterion" role="cell">
                    {row.criterion}
                  </div>
                  <div className="contrast-cell contrast-vendor" role="cell">
                    {row.vendors}
                  </div>
                  <div className="contrast-cell contrast-ardium" role="cell">
                    {row.ardium}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Leadership Section (03 / LEADERSHIP) */}
      <section className="section-editorial section-bordered">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="mono-badge section-eyebrow" style={{ color: '#5950fc' }}>
                03 / LEADERSHIP
              </span>
              <h2 className="section-title">Led by builders.</h2>
            </div>
          </Reveal>

          <div className="exec-list">
            {LEADERSHIP.map((leader, idx) => (
              <Reveal key={leader.name} delay={idx * 70}>
                <div className="exec-row">
                  <div className="exec-identity">
                    <h3 className="exec-name">{leader.name}</h3>
                    <span className="mono-badge" style={{ color: '#5950fc' }}>{leader.role}</span>
                  </div>
                  <p className="exec-scope">{leader.scope}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="exec-meta-bar">
            <span className="mono-badge">
              Headquartered in India (IST / UTC+5:30) &bull; Building for businesses everywhere.
            </span>
          </div>
        </div>
      </section>

      {/* 5. Industry Partnerships Callout (04 / JOINT VENTURES) */}
      <section className="section-editorial section-bordered" id="ventures">
        <div className="container">
          <Reveal>
            <div className="jv-callout">
              <span className="mono-badge" style={{ color: '#5950fc', display: 'inline-block', marginBottom: '12px' }}>
                04 / JOINT VENTURES
              </span>
              <h2 className="section-title" style={{ maxWidth: '680px' }}>
                Know an industry inside-out? Let&apos;s build the software for it.
              </h2>
              <p className="hairline-desc" style={{ maxWidth: '640px' }}>
                If you have deep domain experience in fields like trading, logistics, education, or healthcare and see a clear software gap, we partner with operators to build and scale the product together.
              </p>
              <Link
                to="/contact"
                state={{ presetCategory: 'Product Early Access / Co-Build' }}
                className="editorial-link"
              >
                Discuss a Partnership &rarr;
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Interactive 4-Question FAQ Accordion (05 / COMMON QUESTIONS) */}
      <section className="section-editorial section-bordered">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="mono-badge section-eyebrow" style={{ color: '#5950fc' }}>
                05 / COMMON QUESTIONS
              </span>
              <h2 className="section-title">Common questions.</h2>
            </div>
          </Reveal>

          <div className="faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="faq-item">
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="faq-icon" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && <div className="faq-content">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Bottom Conversion Strip */}
      <section className="section-editorial">
        <div className="container">
          <Reveal>
            <div className="closing-cta">
              <h2 className="closing-cta-title">Ready to build something real?</h2>
              <div className="hero-actions" style={{ marginBottom: 0 }}>
                <Link to="/contact" className="btn btn-mono">
                  Start a Project &rarr;
                </Link>
                <a
                  href="https://wa.me/917900921775?text=Hi%20Ardium%2C%20I%27d%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  Message on WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

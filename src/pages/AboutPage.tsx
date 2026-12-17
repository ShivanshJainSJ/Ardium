import React from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';

const LEADERSHIP = [
  {
    name: 'Shivansh Jain',
    role: 'Founder',
    scope: 'Product architecture, full-stack software, and AI implementation',
  },
  {
    name: 'Aagam Jain',
    role: 'Co-Founder',
    scope: 'Operations, client strategy, and project delivery',
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Editorial Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="mono-badge section-eyebrow">ABOUT ARDIUM</span>
          <h1 className="page-title">
            Making quality digital solutions accessible, practical, and straightforward.
          </h1>
          <p className="page-subtitle" style={{ maxWidth: '640px' }}>
            Ardium is an independent, founder-operated technology and digital solutions startup founded in India. We help individuals, students, entrepreneurs, startups, and businesses turn real-world requirements into finished digital work.
          </p>
        </div>
      </section>

      {/* Why Ardium Was Started & Mission */}
      <section className="section-editorial section-bordered">
        <div className="container">
          <Reveal>
            <div className="about-split">
              <div className="about-sticky-label">
                <span className="mono-label" style={{ color: '#6E72FF' }}>01 / OUR STORY &amp; MISSION</span>
              </div>
              <div className="about-narrative">
                <p>
                  Getting a clean website, mobile app, custom business tool, or creative campaign built often feels either overpriced by large agencies or unreliable when pieced together across disconnected freelancers.
                </p>
                <p>
                  Ardium was started to bridge that gap: combining modern software engineering, AI-assisted productivity, automation, and creative production so customers can get dependable, professional work at accessible prices.
                </p>
                <p>
                  Internally, we use modern AI tools and workflows to speed up research, coding, and creative exploration—while keeping every project human-guided, reviewed, and tailored to what the client actually needs.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Long-Term Vision */}
      <section className="section-editorial section-bordered">
        <div className="container">
          <Reveal>
            <div className="about-split">
              <div className="about-sticky-label">
                <span className="mono-label" style={{ color: '#6E72FF' }}>02 / LONG-TERM VISION</span>
              </div>
              <div className="about-narrative">
                <p>
                  Today, our primary focus is delivering custom client solutions—from websites and mobile applications to billing systems, automation workflows, and brand media.
                </p>
                <p>
                  Over the long term, we also plan to build and launch Ardium&apos;s own standalone software products whenever we identify worthwhile problems worth solving at scale.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Leadership */}
      <section className="section-editorial section-bordered">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="mono-badge section-eyebrow">03 / LEADERSHIP</span>
              <h2 className="section-title">Founder-operated from day one.</h2>
            </div>
          </Reveal>

          <div className="exec-list">
            {LEADERSHIP.map((leader, idx) => (
              <Reveal key={leader.name} delay={idx * 70}>
                <div className="exec-row">
                  <div className="exec-identity">
                    <h3 className="exec-name">{leader.name}</h3>
                    <span className="mono-badge" style={{ color: '#6E72FF' }}>{leader.role}</span>
                  </div>
                  <p className="exec-scope">{leader.scope}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="exec-meta-bar">
            <span className="mono-badge">
              Founded in India &bull; Working with clients everywhere.
            </span>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="section-editorial">
        <div className="container">
          <Reveal>
            <div className="closing-cta">
              <div>
                <h2 className="closing-cta-title">Have an idea or requirement to discuss?</h2>
                <p className="section-desc">
                  Tell us what you are trying to build—we&apos;ll give you an honest look at scope and next steps.
                </p>
              </div>
              <div className="hero-actions" style={{ marginBottom: 0 }}>
                <Link to="/contact" className="btn btn-mono">
                  Start a Project &rarr;
                </Link>
                <Link to="/services" className="btn btn-secondary">
                  Explore Services
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

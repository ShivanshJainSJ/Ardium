import React from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';

const LEADERSHIP = [
  {
    name: 'Shivansh Jain',
    role: 'Founder',
    photo: '/images/shivansh-jain.jpg',
    scope: 'Product architecture, full-stack software, and AI implementation',
  },
  {
    name: 'Aagam Jain',
    role: 'Co-Founder',
    photo: '/images/aagam-jain.jpg',
    scope: 'Operations, client strategy, and project delivery',
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="page-header-light">
        <div className="container">
          <span className="eyebrow-mono accent">ABOUT ARDIUM</span>
          <h1 className="page-title-xl">
            Making quality digital solutions <span className="serif-italic">practical</span> and accessible.
          </h1>
          <p className="editorial-lead">
            A founder-led software and AI company built for real problems. We combine full-stack engineering, practical AI workflows, and creative production under one roof—with direct founder communication, transparent pricing, and clean code handover.
          </p>
        </div>
      </section>

      <section className="section-stone">
        <div className="container">
          <div className="about-editorial-grid">
            <Reveal>
              <div className="about-prose">
                <span className="eyebrow-mono accent">01 / OUR STORY &amp; APPROACH</span>
                <h2 className="display-title" style={{ fontSize: 'clamp(26px, 3vw, 36px)', color: 'var(--ink-dark)' }}>
                  Focused engineering without agency bloat.
                </h2>
                <p>
                  Getting a clean website, mobile app, custom business tool, or creative campaign built often feels either overpriced by large agencies or unreliable when pieced together across disconnected freelancers.
                </p>
                <p>
                  Ardium was started to bridge that gap: combining modern software engineering, practical AI workflows, automation, and creative production so customers can get dependable, professional work at realistic prices.
                </p>
                <p>
                  Internally, we use modern AI tools to speed up research, engineering, and creative exploration—while keeping every project human-guided, reviewed, and tailored to what you actually need.
                </p>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="founders-stack">
                <span className="eyebrow-mono accent">02 / LEADERSHIP</span>
                {LEADERSHIP.map((leader) => (
                  <div key={leader.name} className="founder-card">
                    <img
                      src={leader.photo}
                      alt={`${leader.name}, ${leader.role} of Ardium`}
                      className="founder-avatar"
                      loading="lazy"
                    />
                    <div>
                      <h3 className="founder-name">{leader.name}</h3>
                      <span className="founder-role">{leader.role}</span>
                      <p className="founder-scope">{leader.scope}</p>
                    </div>
                  </div>
                ))}
                <p className="eyebrow-mono" style={{ marginTop: '6px' }}>
                  Founded in India &bull; Working with clients everywhere.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="final-cta-section">
        <div className="container final-cta-inner">
          <div>
            <span className="eyebrow-mono accent">WORK WITH US</span>
            <h2 className="final-cta-title">
              Have something in <span className="serif-italic">mind</span>?
            </h2>
            <p className="editorial-lead" style={{ marginTop: '14px' }}>
              Tell us what you are trying to build—we&apos;ll give you an honest look at scope and next steps.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn-accent">
              Start a Project &rarr;
            </Link>
            <Link to="/services" className="btn btn-outline">
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

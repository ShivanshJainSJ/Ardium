import React from 'react';
import { Link } from 'react-router-dom';
import HeroBrandDisplay from '../components/HeroBrandDisplay';
import Reveal from '../components/Reveal';

const HOW_WE_HELP = [
  {
    num: '01',
    title: 'Save Hours Every Week',
    desc: 'Turn repetitive WhatsApp replies, manual billing, and spreadsheet tracking into automatic workflows.',
  },
  {
    num: '02',
    title: 'Launch Products Fast',
    desc: 'Go from a rough business idea to a live website or mobile app in weeks—without bloated agency delays.',
  },
  {
    num: '03',
    title: 'Built Around Your Business',
    desc: 'No rigid templates. Everything is designed around how your team and customers actually work.',
  },
];

const WHY_WORK_WITH_US = [
  {
    num: '01',
    title: 'Fast Turnaround',
    desc: 'See a working version of your project in the first week, not three months later.',
  },
  {
    num: '02',
    title: 'Simple & Practical',
    desc: 'We only use AI where it genuinely saves time or money—never just for hype.',
  },
  {
    num: '03',
    title: 'You Own Everything',
    desc: 'Full ownership of your code, designs, and accounts from day one.',
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-flagship">
        <div className="container">
          <HeroBrandDisplay />

          <div className="hero-copy-block">
            <h1 className="hero-headline">
              We build software and AI that take busywork off your plate.
            </h1>
            <p className="hero-subheadline">
              Ardium builds fast websites, mobile apps, and smart WhatsApp &amp; AI automations for growing businesses—while creating simple software products people use every day.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-mono">
                Start a Project &rarr;
              </Link>
              <Link to="/solutions" className="btn btn-secondary">
                See What We Build
              </Link>
            </div>
          </div>

          {/* How We Help (3 Simple Outcomes) */}
          <div className="arch-strip" role="region" aria-label="How We Help">
            <div className="arch-strip-top">
              <span className="mono-badge">HOW WE HELP</span>
            </div>

            <div className="arch-diagram-wrap" style={{ borderBottom: 'none' }}>
              <div className="arch-nodes-3">
                {HOW_WE_HELP.map((item) => (
                  <div key={item.num} className="arch-node" style={{ cursor: 'default' }}>
                    <span className="mono-label" style={{ color: '#6E72FF' }}>
                      {item.num}
                    </span>
                    <span className="arch-node-title">{item.title}</span>
                    <span className="arch-node-summary">{item.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Two Core Engines Section */}
      <section className="section-editorial section-bordered">
        <div className="container">
          <Reveal>
            <div className="hairline-grid-2">
              <div className="hairline-cell">
                <span className="mono-label" style={{ color: '#6E72FF' }}>
                  01 / CUSTOM SOLUTIONS (FOR BUSINESSES &amp; FOUNDERS)
                </span>
                <h2 className="hairline-title">Custom Software &amp; AI</h2>
                <p className="hairline-desc">
                  Need a custom website, mobile app, or AI assistant for your business? We design, build, and launch it end-to-end.
                </p>
                <Link to="/solutions" className="editorial-link">
                  Explore Solutions &rarr;
                </Link>
              </div>

              <div className="hairline-cell">
                <span className="mono-label" style={{ color: '#6E72FF' }}>
                  02 / ARDIUM PRODUCTS (OUR OWN SOFTWARE)
                </span>
                <h2 className="hairline-title">Ardium Products</h2>
                <p className="hairline-desc">
                  We also build our own focused apps to solve everyday problems in billing, trading, and property management.
                </p>
                <Link to="/products" className="editorial-link">
                  View Our Products &rarr;
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why Work With Us (3 Short Points) */}
      <section className="section-editorial section-bordered">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="mono-badge section-eyebrow">WHY WORK WITH US</span>
              <h2 className="section-title">Clear timelines, practical software.</h2>
            </div>
          </Reveal>

          <div className="principles-row">
            {WHY_WORK_WITH_US.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 70}>
                <div className="principle-col">
                  <span className="mono-label" style={{ color: '#6E72FF' }}>{item.num}</span>
                  <h3 className="principle-title">{item.title}</h3>
                  <p className="principle-desc">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="section-editorial">
        <div className="container">
          <Reveal>
            <div className="closing-cta">
              <div>
                <h2 className="closing-cta-title">
                  Got an idea or a manual process you want to automate?
                </h2>
                <p className="section-desc">
                  Tell us what you&apos;re trying to solve. We&apos;ll reply within 24 hours with a clear plan.
                </p>
              </div>
              <div className="hero-actions" style={{ marginBottom: 0 }}>
                <Link to="/contact" className="btn btn-mono">
                  Get in Touch
                </Link>
                <a
                  href="https://wa.me/917900921775?text=Hi%20Ardium%2C%20I%27d%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

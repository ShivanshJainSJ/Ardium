import React from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { SERVICE_CATEGORIES } from '../data/services';

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="mono-badge section-eyebrow">ARDIUM SERVICES // COMPLETE CATALOGUE</span>
          <h1 className="page-title">
            Everything you need to build, automate, and present your idea.
          </h1>
          <p className="page-subtitle">
            Explore our eight service categories below. Final scope, timeline, and pricing depend on your specific requirements and selected package.
          </p>

          {/* Category Jump Links */}
          <nav className="service-jump-nav" aria-label="Service categories">
            {SERVICE_CATEGORIES.map((cat) => (
              <a key={cat.id} href={`#${cat.id}`} className="service-jump-pill">
                <span className="mono-label" style={{ display: 'inline', color: '#6E72FF', marginRight: '6px' }}>
                  {cat.num}
                </span>
                {cat.shortTitle}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Detailed Service Categories */}
      {SERVICE_CATEGORIES.map((cat) => (
        <section key={cat.id} id={cat.id} className="section-editorial section-bordered">
          <div className="container">
            <Reveal>
              <div className="service-detail-layout">
                {/* Left Column: Overview + CTA */}
                <div className="service-detail-intro">
                  <span className="mono-badge section-eyebrow">
                    {cat.num} // {cat.shortTitle.toUpperCase()}
                  </span>
                  <h2 className="section-title">{cat.title}</h2>
                  <p className="hairline-desc" style={{ marginBottom: '20px' }}>
                    {cat.description}
                  </p>
                  <p className="service-scope-note">
                    Note: Final deliverables and timeline depend on your selected scope and feasibility review.
                  </p>
                  <Link
                    to="/contact"
                    state={{ presetCategory: cat.contactCategory }}
                    className="btn btn-mono"
                    style={{ marginTop: '24px' }}
                  >
                    Inquire about {cat.shortTitle} &rarr;
                  </Link>
                </div>

                {/* Right Column: Offerings, Deliverables, Suitable For & FAQ */}
                <div className="service-detail-specs">
                  <div className="spec-block">
                    <span className="mono-label" style={{ color: '#6E72FF', marginBottom: '10px' }}>
                      WHAT WE CAN BUILD
                    </span>
                    <ul className="engagement-list">
                      {cat.offerings.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="spec-two-col">
                    <div className="spec-block">
                      <span className="mono-label" style={{ marginBottom: '10px' }}>
                        POSSIBLE DELIVERABLES
                      </span>
                      <ul className="engagement-list">
                        {cat.deliverables.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="spec-block">
                      <span className="mono-label" style={{ marginBottom: '10px' }}>
                        WHO IT IS FOR
                      </span>
                      <ul className="engagement-list">
                        {cat.suitableFor.map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="service-faq-box">
                    <span className="mono-label" style={{ color: '#6E72FF', marginBottom: '6px' }}>
                      COMMON QUESTION
                    </span>
                    <strong className="service-faq-q">{cat.faq.q}</strong>
                    <p className="service-faq-a">{cat.faq.a}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      ))}

      {/* Closing Guidance CTA */}
      <section className="section-editorial">
        <div className="container">
          <Reveal>
            <div className="closing-cta">
              <div>
                <h2 className="closing-cta-title">
                  Not sure which service you need? Tell us your idea.
                </h2>
                <p className="section-desc">
                  Describe your goal in simple words—we will recommend the most practical approach.
                </p>
              </div>
              <div className="hero-actions" style={{ marginBottom: 0 }}>
                <Link to="/contact" className="btn btn-mono">
                  Start a Project &rarr;
                </Link>
                <a
                  href="https://wa.me/917900921775?text=Hi%20Ardium%2C%20I%27d%20like%20help%20choosing%20the%20right%20service."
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

import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Reveal from '../components/Reveal';
import ServiceGraphic from '../components/ServiceGraphic';
import { SERVICE_CATEGORIES } from '../data/services';

export default function ServicesPage() {
  const { serviceId } = useParams<{ serviceId?: string }>();
  const [activeSection, setActiveSection] = useState<string>(serviceId || SERVICE_CATEGORIES[0].id);

  useEffect(() => {
    if (!serviceId) return;
    setActiveSection(serviceId);
    const target = document.getElementById(serviceId);
    if (target) {
      window.setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    }
  }, [serviceId]);

  useEffect(() => {
    const sections = SERVICE_CATEGORIES.map((c) => document.getElementById(c.id)).filter(
      Boolean
    ) as HTMLElement[];
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-140px 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section className="page-hero" style={{ borderBottom: 'none', paddingBottom: '40px' }}>
        <div className="container">
          <span className="mono-badge section-eyebrow">ARDIUM SERVICES // COMPLETE CATALOGUE</span>
          <h1 className="page-title">
            Everything you need to build, automate, and present your idea.
          </h1>
          <p className="page-subtitle">
            Explore our eight service categories below. Final scope, timeline, and pricing depend on your specific requirements and selected package.
          </p>
        </div>
      </section>

      {/* Sticky Category Bar */}
      <div className="service-sticky-bar">
        <div className="container">
          <nav className="service-jump-nav" aria-label="Service categories">
            {SERVICE_CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to={`/services/${cat.id}`}
                className={`service-jump-pill${activeSection === cat.id ? ' active' : ''}`}
              >
                <span className="mono-label" style={{ display: 'inline', color: '#6E72FF', marginRight: '6px' }}>
                  {cat.num}
                </span>
                {cat.shortTitle}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Detailed Service Categories */}
      {SERVICE_CATEGORIES.map((cat) => (
        <section
          key={cat.id}
          id={cat.id}
          className={`section-editorial section-bordered${activeSection === cat.id ? ' service-section-focused' : ''}`}
        >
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
                  <div className="hero-actions" style={{ marginTop: '24px' }}>
                    <Link
                      to={`/contact?service=${encodeURIComponent(cat.contactCategory)}`}
                      state={{ presetCategory: cat.contactCategory }}
                      className="btn btn-mono"
                    >
                      Inquire about {cat.shortTitle} &rarr;
                    </Link>
                  </div>

                  <ServiceGraphic categoryId={cat.id} />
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
                  Describe your goal in simple words—or use our quick Project Estimator to outline your requirements.
                </p>
              </div>
              <div className="hero-actions" style={{ marginBottom: 0 }}>
                <Link to="/contact" className="btn btn-mono">
                  Start a Project &rarr;
                </Link>
                <Link to="/estimator" className="btn btn-secondary">
                  Try Project Estimator
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

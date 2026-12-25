import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Reveal from '../components/Reveal';
import ServiceGraphic from '../components/ServiceGraphic';
import { SERVICE_CATEGORIES } from '../data/services';

export default function ServicesPage() {
  const { serviceId } = useParams<{ serviceId?: string }>();
  const [activeSection, setActiveSection] = useState<string>(serviceId || '');

  useEffect(() => {
    if (!serviceId) {
      setActiveSection('');
      return;
    }
    setActiveSection(serviceId);
    const target = document.getElementById(serviceId);
    if (target) {
      window.setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    }
  }, [serviceId]);

  useEffect(() => {
    const sections = SERVICE_CATEGORIES.map((cat) => document.getElementById(cat.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section className="page-header-light">
        <div className="container">
          <span className="eyebrow-mono accent">CAPABILITIES &amp; SERVICES</span>
          <h1 className="page-title-xl">
            Everything you need to <span className="serif-italic">build</span>, automate, and present.
          </h1>
          <p className="editorial-lead">
            Explore our eight client service disciplines below. Final scope, timeline, and pricing depend on your specific requirements.
          </p>

          <nav className="services-filter-bar" aria-label="Jump to service category" style={{ marginTop: '32px', marginBottom: 0 }}>
            {SERVICE_CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to={`/services/${cat.id}`}
                className={`filter-pill${activeSection === cat.id ? ' active' : ''}`}
                onClick={() => setActiveSection(cat.id)}
              >
                {cat.num} &middot; {cat.shortTitle}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="section-light" style={{ paddingTop: '0', paddingBottom: '0' }}>
        {SERVICE_CATEGORIES.map((cat, idx) => (
          <div
            key={cat.id}
            id={cat.id}
            className="service-section-band"
            style={{
              backgroundColor: idx % 2 === 0 ? 'var(--bg-light)' : 'var(--bg-stone)',
              padding: 'clamp(48px, 6vw, 76px) 0',
              borderTop: '1px solid var(--border-light)',
            }}
          >
            <div className="container">
              <Reveal>
                <article className="service-detail-block" style={{ borderTop: 'none', padding: 0 }}>
                  <div>
                    <span className="eyebrow-mono accent">
                      {cat.num} // {cat.shortTitle}
                    </span>
                    <h2
                      className="display-title"
                      style={{ fontSize: 'clamp(26px, 3vw, 36px)', marginTop: '10px', marginBottom: '14px' }}
                    >
                      {cat.title}
                    </h2>
                    <p style={{ fontSize: '16px', color: 'var(--ink-secondary)', lineHeight: 1.68, marginBottom: '20px' }}>
                      {cat.description}
                    </p>

                    <div style={{ marginBottom: '22px' }}>
                      <span className="eyebrow-mono">WHAT WE CAN BUILD</span>
                      <ul className="spotlight-list" style={{ marginTop: '10px' }}>
                        {cat.offerings.map((item) => (
                          <li key={item} style={{ color: 'var(--ink-secondary)', fontSize: '14.5px' }}>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div style={{ marginBottom: '24px' }}>
                      <span className="eyebrow-mono">TYPICAL DELIVERABLES</span>
                      <ul className="spotlight-list" style={{ marginTop: '10px' }}>
                        {cat.deliverables.map((item) => (
                          <li key={item} style={{ color: 'var(--ink-secondary)', fontSize: '14.5px' }}>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
                      <Link
                        to={`/contact?service=${encodeURIComponent(cat.contactCategory)}`}
                        state={{ presetCategory: cat.contactCategory }}
                        className="btn btn-primary"
                      >
                        Inquire about {cat.shortTitle} &rarr;
                      </Link>
                      <Link to="/estimator" className="btn btn-outline">
                        Estimate Scope
                      </Link>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                    <ServiceGraphic categoryId={cat.id} />

                    <div
                      style={{
                        padding: '20px',
                        borderRadius: 'var(--radius-md)',
                        backgroundColor: idx % 2 === 0 ? 'var(--bg-stone)' : 'var(--bg-light)',
                        border: '1px solid var(--border-light)',
                      }}
                    >
                      <span className="eyebrow-mono accent">COMMON QUESTION</span>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '17px', fontWeight: 700, marginTop: '8px' }}>
                        {cat.faq.q}
                      </h3>
                      <p style={{ fontSize: '14px', color: 'var(--ink-secondary)', marginTop: '6px' }}>
                        {cat.faq.a}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            </div>
          </div>
        ))}
      </section>

      <section className="final-cta-section">
        <div className="container final-cta-inner">
          <div>
            <span className="eyebrow-mono accent">NOT SURE WHERE TO START?</span>
            <h2 className="final-cta-title">
              Tell us what you&apos;re <span className="serif-italic">imagining</span>.
            </h2>
            <p className="editorial-lead" style={{ marginTop: '14px' }}>
              Share your goal in plain language—we&apos;ll recommend the simplest practical path.
            </p>
          </div>
          <Link to="/contact" className="btn btn-accent">
            Start a Project &rarr;
          </Link>
        </div>
      </section>
    </>
  );
}

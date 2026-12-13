import React from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';

const SERVICES = [
  {
    num: '01',
    title: 'Business Websites & Web Apps',
    desc: 'Fast, modern websites, customer portals, and booking or ordering platforms built to convert visitors.',
  },
  {
    num: '02',
    title: 'Android & iOS Mobile Apps',
    desc: 'Smooth, easy-to-use mobile apps for your customers, delivery teams, or field staff.',
  },
  {
    num: '03',
    title: 'WhatsApp & Lead Automation',
    desc: 'Auto-reply to customer inquiries, qualify leads, send payment links, and update your records 24/7.',
  },
  {
    num: '04',
    title: 'Custom AI Assistants',
    desc: 'Smart assistants trained on your own price lists, catalogs, and FAQs to answer customer or team questions accurately.',
  },
  {
    num: '05',
    title: 'Admin Dashboards & Billing Tools',
    desc: 'Replace messy Excel sheets with one clean dashboard to track orders, inventory, staff, and payments.',
  },
  {
    num: '06',
    title: 'Startup MVP Launches',
    desc: 'Turn your app idea into a real, working product ready for your first customers and investors.',
  },
];

const WAYS_TO_WORK = [
  {
    tag: '2–3 WEEKS • FIXED PRICE',
    title: 'Quick Sprint (2–3 Weeks)',
    desc: 'Best for automating a workflow, setting up a WhatsApp bot, or launching a focused website/MVP. Fixed price, fast delivery.',
  },
  {
    tag: '6–12 WEEKS • END-TO-END',
    title: 'Full Product Build (6–12 Weeks)',
    desc: 'Best for complete web and mobile platforms built from scratch with custom dashboards and integrations.',
  },
];

export default function StudioPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="mono-badge section-eyebrow">CUSTOM SOLUTIONS // WHAT WE BUILD</span>
          <h1 className="page-title">
            Custom apps, websites, and automations built to grow your business.
          </h1>
          <p className="page-subtitle">
            Whether you are launching a new startup or modernizing daily operations, we build clean software that works reliably.
          </p>
        </div>
      </section>

      {/* 6 Clear Services (Plain English) */}
      <section className="section-editorial section-bordered">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="mono-badge section-eyebrow">WHAT WE BUILD</span>
              <h2 className="section-title">Services built around real business outcomes.</h2>
            </div>
          </Reveal>

          <div className="hairline-grid-3">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.title} delay={idx * 50}>
                <div className="hairline-cell-3">
                  <span className="mono-label" style={{ color: '#6E72FF' }}>{service.num}</span>
                  <h3 className="hairline-title" style={{ fontSize: '18.5px' }}>{service.title}</h3>
                  <p className="hairline-desc" style={{ fontSize: '14.5px' }}>{service.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Ways to Work Together */}
      <section className="section-editorial">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="mono-badge section-eyebrow">WAYS TO WORK TOGETHER</span>
              <h2 className="section-title">Two clear options.</h2>
            </div>
          </Reveal>

          <div className="hairline-grid-2">
            {WAYS_TO_WORK.map((option, idx) => (
              <Reveal key={option.title} delay={idx * 80}>
                <div className="hairline-cell">
                  <span className="mono-label" style={{ color: '#6E72FF' }}>{option.tag}</span>
                  <h3 className="hairline-title">{option.title}</h3>
                  <p className="hairline-desc">{option.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="closing-cta" style={{ paddingTop: '56px' }}>
              <div>
                <h2 className="closing-cta-title">Ready to get started?</h2>
                <p className="section-desc">
                  Tell us what you need built and we&apos;ll send over a clear timeline and quote.
                </p>
              </div>
              <Link
                to="/contact"
                state={{ presetCategory: 'Web / Mobile App' }}
                className="btn btn-mono"
              >
                Start a Project &rarr;
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

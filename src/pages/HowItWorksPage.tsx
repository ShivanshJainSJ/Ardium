import React from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import TransparencySection from '../components/TransparencySection';

const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Requirement Submission',
    desc: 'Send us a short note through our project form or WhatsApp. Explain what you want to achieve in everyday language.',
  },
  {
    step: '02',
    title: 'Initial Discussion',
    desc: 'We review your message and schedule a brief call or chat to clarify your goals, target audience, and examples you like.',
  },
  {
    step: '03',
    title: 'Scope & Feasibility',
    desc: 'We evaluate what is technically and creatively required, identify the simplest practical path, and define clear deliverables.',
  },
  {
    step: '04',
    title: 'Quotation & Timeline',
    desc: 'You receive a transparent quote and an estimated timeline tailored to the agreed scope—with no hidden surprises.',
  },
  {
    step: '05',
    title: 'Approval',
    desc: 'Once you review and approve the scope, quote, and schedule, we kick off the project.',
  },
  {
    step: '06',
    title: 'Development or Creative Production',
    desc: 'We build your website, app, automation, software, or creative assets while sharing clear progress updates.',
  },
  {
    step: '07',
    title: 'Review & Revisions as Agreed',
    desc: 'You test and review the work, and we complete refinements within the agreed revision scope.',
  },
  {
    step: '08',
    title: 'Final Delivery & Handover',
    desc: 'Your completed website, app, codebase, or media files are delivered and handed over cleanly to you.',
  },
];

const PRICING_FACTORS = [
  {
    title: 'Number of Pages, Screens, or Assets',
    desc: 'A single landing page or logo takes far less effort than a multi-page e-commerce store or mobile app.',
  },
  {
    title: 'Custom Logic & Integrations',
    desc: 'Connecting payment gateways, WhatsApp APIs, custom dashboards, or AI document search adds engineering scope.',
  },
  {
    title: 'Design & Production Depth',
    desc: 'Custom illustrations, motion graphics, multi-language voiceovers, or complex revisions influence production time.',
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="mono-badge section-eyebrow">HOW IT WORKS</span>
          <h1 className="page-title">
            A clear, step-by-step path from your idea to finished work.
          </h1>
          <p className="page-subtitle">
            You do not need any technical background to work with Ardium. Describe what you need in ordinary language—we guide you through every step.
          </p>
        </div>
      </section>

      {/* 8-Step Customer Journey */}
      <section className="section-editorial section-bordered">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="mono-badge section-eyebrow">THE CUSTOMER JOURNEY</span>
              <h2 className="section-title">Eight transparent stages.</h2>
            </div>
          </Reveal>

          <div className="hairline-grid-2">
            {JOURNEY_STEPS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 40}>
                <div className="hairline-cell">
                  <span className="mono-label" style={{ color: '#6E72FF' }}>{item.step}</span>
                  <h3 className="hairline-title">{item.title}</h3>
                  <p className="hairline-desc">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Plain Language & How Quotations Work */}
      <section className="section-editorial section-bordered">
        <div className="container">
          <Reveal>
            <div className="about-split">
              <div className="about-sticky-label">
                <span className="mono-label" style={{ color: '#6E72FF' }}>NO JARGON</span>
              </div>
              <div className="about-narrative">
                <h2 className="section-title">You don&apos;t need to know the tech.</h2>
                <p>
                  Customers often hesitate to start a project because they don&apos;t know which framework, database, or AI model to ask for. At Ardium, you never need to figure that out yourself. Simply explain the problem you want solved or the outcome you want for your customers—we evaluate feasibility and recommend the most practical way to build it.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* How Quotations Work */}
      <section className="section-editorial section-bordered">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="mono-badge section-eyebrow">QUOTATIONS &amp; PRICING</span>
              <h2 className="section-title">Why pricing depends on scope and complexity.</h2>
              <p className="section-desc">
                We avoid misleading one-price-fits-all promises. Instead, every quote is based on what your specific project requires:
              </p>
            </div>
          </Reveal>

          <div className="principles-row">
            {PRICING_FACTORS.map((factor, idx) => (
              <Reveal key={factor.title} delay={idx * 60}>
                <div className="principle-col">
                  <span className="mono-label" style={{ color: '#6E72FF' }}>0{idx + 1}</span>
                  <h3 className="principle-title">{factor.title}</h3>
                  <p className="principle-desc">{factor.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Credibility & Transparency */}
      <TransparencySection />

      {/* Closing CTA */}
      <section className="section-editorial">
        <div className="container">
          <Reveal>
            <div className="closing-cta">
              <div>
                <h2 className="closing-cta-title">Ready to share your requirements?</h2>
                <p className="section-desc">
                  Send us a short brief and we will review feasibility and next steps with you.
                </p>
              </div>
              <Link to="/contact" className="btn btn-mono">
                Start a Project &rarr;
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

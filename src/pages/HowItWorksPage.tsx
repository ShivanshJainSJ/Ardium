import React from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import TransparencySection from '../components/TransparencySection';

const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Tell us your idea.',
    desc: 'Send us a short note through our project form or WhatsApp. Explain what you want to achieve in everyday language.',
  },
  {
    step: '02',
    title: 'We understand your requirements.',
    desc: 'We review your message and schedule a brief call or chat to clarify your goals, audience, and examples you like.',
  },
  {
    step: '03',
    title: 'We plan scope, budget, and timeline.',
    desc: 'You receive a transparent breakdown of deliverables, honest feasibility notes, timeline, and pricing before work starts.',
  },
  {
    step: '04',
    title: 'We design and build.',
    desc: 'We build your website, app, automation, software, or creative assets while sharing clear progress updates.',
  },
  {
    step: '05',
    title: 'You review the work.',
    desc: 'You test and review the work, and we complete refinements within the agreed revision scope.',
  },
  {
    step: '06',
    title: 'We deliver the solution.',
    desc: 'Your completed website, app, codebase, or media files are launched and handed over cleanly to you.',
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <section className="page-header-light">
        <div className="container">
          <span className="eyebrow-mono accent">HOW IT WORKS</span>
          <h1 className="page-title-xl">
            From your first idea to a <span className="serif-italic">finished</span> solution.
          </h1>
          <p className="editorial-lead">
            You do not need any technical background to work with Ardium. Describe what you need in ordinary language—we guide you through every step.
          </p>
        </div>
      </section>

      <section className="section-light">
        <div className="container">
          <div className="process-timeline">
            {JOURNEY_STEPS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 45}>
                <div className="process-step-row">
                  <span className="process-num">{item.step}</span>
                  <div>
                    <h2 className="process-title">{item.title}</h2>
                    <p className="process-desc">{item.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <TransparencySection />

      <section className="final-cta-section">
        <div className="container final-cta-inner">
          <div>
            <span className="eyebrow-mono accent">READY TO START?</span>
            <h2 className="final-cta-title">
              Let&apos;s scope your <span className="serif-italic">project</span>.
            </h2>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn-accent">
              Start a Project &rarr;
            </Link>
            <Link to="/estimator" className="btn btn-outline">
              Try Project Estimator
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

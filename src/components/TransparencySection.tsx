import React from 'react';
import Reveal from './Reveal';

const TRANSPARENCY_ITEMS = [
  {
    title: 'What You Receive',
    desc: 'Every project begins with a written scope listing the exact deliverables—pages, screens, automations, or creative exports—before work starts.',
  },
  {
    title: 'Source Code & Ownership',
    desc: 'Upon agreed completion and final payment, you receive full ownership of your custom source code, designs, and deliverables.',
  },
  {
    title: 'Hosting & Domain Responsibilities',
    desc: 'Domains, cloud hosting, and app store accounts are set up under your own name or organization so you retain full control.',
  },
  {
    title: 'Maintenance & Support',
    desc: 'Handover includes initial post-launch support for agreed deliverables. Ongoing updates or feature additions can be arranged separately.',
  },
  {
    title: 'Revision Policy',
    desc: 'Reasonable revision rounds are agreed upon in the project scope so refinements stay clear, fair, and predictable for both sides.',
  },
  {
    title: 'Third-Party Subscriptions & APIs',
    desc: 'Any external costs—such as domains, hosting, WhatsApp Business API fees, or AI API usage—are paid directly by you and clearly noted upfront.',
  },
  {
    title: 'Payment & Milestones',
    desc: 'Payments are structured around clear milestones (for example, kickoff and agreed delivery stages) rather than vague open-ended billing.',
  },
  {
    title: 'Scope Changes',
    desc: 'If new features or ideas come up mid-project, we evaluate their impact on timeline and cost together before adding them.',
  },
];

export default function TransparencySection() {
  return (
    <section className="section-editorial section-bordered" id="transparency">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="mono-badge section-eyebrow">CREDIBILITY &amp; TRANSPARENCY</span>
            <h2 className="section-title">Clear expectations before we start.</h2>
            <p className="section-desc">
              No hidden clauses, locked accounts, or vague promises. Here is how we handle ownership, costs, revisions, and scope.
            </p>
          </div>
        </Reveal>

        <div className="hairline-grid-2">
          {TRANSPARENCY_ITEMS.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 35}>
              <div className="hairline-cell">
                <span className="mono-label" style={{ color: '#6E72FF' }}>0{idx + 1}</span>
                <h3 className="hairline-title" style={{ fontSize: '18.5px' }}>{item.title}</h3>
                <p className="hairline-desc" style={{ fontSize: '14.5px' }}>{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

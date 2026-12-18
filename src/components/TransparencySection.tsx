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
];

export default function TransparencySection() {
  return (
    <section className="section-stone" id="transparency">
      <div className="container">
        <Reveal>
          <div className="section-head-split">
            <div>
              <span className="eyebrow-mono accent">CREDIBILITY &amp; TRANSPARENCY</span>
              <h2 className="section-heading">
                Clear expectations <span className="serif-italic">before</span> we start.
              </h2>
            </div>
            <p className="editorial-lead">
              No hidden clauses, locked accounts, or vague promises. Here is how we handle ownership, costs, revisions, and scope.
            </p>
          </div>
        </Reveal>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '20px',
          }}
        >
          {TRANSPARENCY_ITEMS.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 40}>
              <div
                style={{
                  padding: '24px',
                  backgroundColor: 'var(--bg-light)',
                  border: '1px solid var(--border-light)',
                  borderRadius: 'var(--radius-md)',
                  height: '100%',
                }}
              >
                <span className="eyebrow-mono accent">0{idx + 1}</span>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '19px',
                    fontWeight: 700,
                    marginTop: '10px',
                    marginBottom: '8px',
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ fontSize: '14.5px', color: 'var(--ink-secondary)', lineHeight: 1.65 }}>
                  {item.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

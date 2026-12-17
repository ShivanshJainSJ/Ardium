import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import HeroBrandDisplay from '../components/HeroBrandDisplay';
import PortfolioSection from '../components/PortfolioSection';
import Reveal from '../components/Reveal';
import { SERVICE_CATEGORIES } from '../data/services';

const HUB_NODES = [
  {
    id: 'web',
    label: 'Websites & Apps',
    detail: 'Business sites, e-commerce, portals, and Android/iOS apps.',
  },
  {
    id: 'software',
    label: 'Custom Software',
    detail: 'Billing, inventory, CRM, and internal management dashboards.',
  },
  {
    id: 'ai',
    label: 'AI & Automation',
    detail: 'WhatsApp auto-replies, document chatbots, and workflow sync.',
  },
  {
    id: 'creative',
    label: 'Design, Video & Audio',
    detail: 'Logos, ad creatives, promo reels, explainer videos, and voiceovers.',
  },
];

const VALUE_PROPS = [
  {
    title: 'Affordable Solutions',
    desc: 'Quality digital work priced fairly for individuals, startups, and businesses without agency overhead.',
  },
  {
    title: 'Custom-Built Around Requirements',
    desc: 'No rigid one-size-fits-all templates. Every build starts from what you actually need.',
  },
  {
    title: 'One Place for Multiple Services',
    desc: 'Websites, apps, custom software, automation, design, video, and audio under one roof.',
  },
  {
    title: 'Direct Communication',
    desc: 'Speak directly with the founders and builders working on your project—no middlemen.',
  },
  {
    title: 'Practical, Modern Technology',
    desc: 'We use modern tools and AI behind the scenes to deliver faster without complicating your experience.',
  },
  {
    title: 'Transparent Project Scope',
    desc: 'Clear deliverables, honest feasibility checks, and agreed milestones before work begins.',
  },
];

const AUDIENCES = [
  {
    group: 'Individuals',
    example: 'Personal websites, custom tools, or turning a standalone idea into a working project.',
  },
  {
    group: 'Students',
    example: 'Clean portfolio websites, academic or hackathon project builds, and presentation decks.',
  },
  {
    group: 'Freelancers & Creators',
    example: 'Promotional graphics, social reels, voiceovers, and personal booking or showcase sites.',
  },
  {
    group: 'Small Businesses',
    example: 'Shop billing software, business websites, WhatsApp lead replies, and marketing banners.',
  },
  {
    group: 'Startups & Entrepreneurs',
    example: 'Clickable MVPs, web & mobile apps, pitch decks, and launch videos to test with real users.',
  },
  {
    group: 'Growing Companies',
    example: 'Custom dashboards, ERP/CRM tools, document Q&A assistants, and workflow automation.',
  },
];

const PROBLEMS_SOLVED = [
  {
    problem: '"I need a website for my business."',
    solution: 'We design and launch a fast, mobile-ready site with clear inquiry or booking flows.',
  },
  {
    problem: '"I have an app idea but don\'t know how to build it."',
    solution: 'Share your idea in plain English—we scope, design, and build a working MVP.',
  },
  {
    problem: '"My team spends too much time on manual work."',
    solution: 'We automate spreadsheets, data entry, reports, and repetitive follow-ups.',
  },
  {
    problem: '"I need a custom billing or management system."',
    solution: 'We replace scattered Excel files with a tailored billing, inventory, or CRM dashboard.',
  },
  {
    problem: '"I need professional advertising creatives."',
    solution: 'We design cohesive brand kits, social graphics, posters, and promotional banners.',
  },
  {
    problem: '"I want to automate customer communication."',
    solution: 'We set up WhatsApp and AI-assisted reply flows that capture leads 24/7.',
  },
  {
    problem: '"I need a promotional video."',
    solution: 'We produce and edit crisp product ads, explainer videos, reels, and voiceovers.',
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Share your requirement',
    desc: 'Tell us what you want to build or automate in ordinary language—no technical terms needed.',
  },
  {
    step: '02',
    title: 'Discuss scope & get a quote',
    desc: 'We review feasibility, clarify details on a quick call or chat, and send a clear quote.',
  },
  {
    step: '03',
    title: 'Approve & start building',
    desc: 'Once you approve the scope, we begin development or creative production with regular updates.',
  },
  {
    step: '04',
    title: 'Review & receive your work',
    desc: 'You review the work, request agreed refinements, and receive full handover of your deliverables.',
  },
];

const WHY_ARDIUM = [
  {
    title: 'Accessible Pricing',
    desc: 'Built to make professional software, AI, and creative work realistic for smaller budgets.',
  },
  {
    title: 'Flexible Solutions',
    desc: 'Start with a single logo, landing page, or automation—or combine multiple services.',
  },
  {
    title: 'Multiple Capabilities',
    desc: 'Engineering, automation, design, video, and audio coordinated seamlessly in one place.',
  },
  {
    title: 'Clear Communication',
    desc: 'Plain-English updates and honest answers on what is feasible and what makes sense.',
  },
  {
    title: 'Practical Implementation',
    desc: 'Focused on solving your real problem rather than adding unnecessary complexity.',
  },
  {
    title: 'Ownership & Handover',
    desc: 'You receive full ownership and handover of your agreed code, designs, and assets.',
  },
];

const HOME_FAQS = [
  {
    q: 'What services does Ardium offer?',
    a: 'Ardium offers Website Development, Mobile App Development, Custom Software, AI Solutions, Business Automation, Graphic & Creative Design, Video Production & Editing, and Audio & Voice Solutions.',
  },
  {
    q: 'Can I approach Ardium with just an idea?',
    a: 'Yes. Many clients come to us with only a rough idea or a problem they want solved. We help shape it into a practical scope before any work starts.',
  },
  {
    q: 'Do you work with individuals and students?',
    a: 'Yes. We work with students, individuals, freelancers, and creators as well as startups and established businesses.',
  },
  {
    q: 'Are your services affordable?',
    a: 'Making digital solutions accessible is central to Ardium. We keep overhead low and tailor scope to match your budget where feasible.',
  },
  {
    q: 'How much does a website or app cost?',
    a: 'Pricing depends on your specific requirements, number of screens or features, and complexity. After a short discussion, we provide a transparent quote before you commit.',
  },
  {
    q: 'Do you build custom applications?',
    a: 'Yes. We build custom web applications, mobile apps, and internal management, billing, or CRM software tailored to how your team operates.',
  },
  {
    q: 'Can I request only graphic or video work?',
    a: 'Yes. You can hire Ardium purely for branding, social media creatives, posters, promotional videos, reels, or voiceovers.',
  },
  {
    q: 'How long does a project take?',
    a: 'Timelines depend on the scope—smaller creative tasks or landing pages take much less time than full mobile apps or custom software. We share an estimated timeline alongside your quote.',
  },
  {
    q: 'Can you modify an existing website?',
    a: 'Yes. Depending on how your existing site is built, we can update designs, fix issues, add new pages, or connect forms and automations.',
  },
  {
    q: 'How do I get started?',
    a: 'Click "Start a Project" to submit a quick brief or message us directly on WhatsApp. We will review your note and reply to schedule a short discussion.',
  },
  {
    q: 'Do I need technical knowledge to explain my requirements?',
    a: 'Not at all. Just describe what you want your website, app, automation, or creative piece to achieve in everyday language.',
  },
];

function ServiceIcon({ index }: { index: number }) {
  const icons = [
    // 01 Websites
    <svg key="web" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="16" rx="2" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="8" y1="14" x2="16" y2="14" /></svg>,
    // 02 Mobile
    <svg key="mob" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="6" y="2" width="12" height="20" rx="2" /><line x1="11" y1="18" x2="13" y2="18" /></svg>,
    // 03 Custom Software
    <svg key="soft" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="8" height="8" rx="1.5" /><rect x="13" y="3" width="8" height="8" rx="1.5" /><rect x="3" y="13" width="8" height="8" rx="1.5" /><path d="M13 17h8M17 13v8" /></svg>,
    // 04 AI Solutions
    <svg key="ai" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" /><circle cx="12" cy="12" r="3.5" /></svg>,
    // 05 Automation
    <svg key="auto" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" /></svg>,
    // 06 Design
    <svg key="des" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z" /><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" /></svg>,
    // 07 Video
    <svg key="vid" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="14" height="14" rx="2" /><polygon points="16 10 22 7 22 17 16 14 16 10" /></svg>,
    // 08 Audio
    <svg key="aud" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" /><path d="M19 10v2a7 7 0 0 1-14 0v-2" /><line x1="12" y1="19" x2="12" y2="22" /></svg>,
  ];
  return icons[index % icons.length];
}

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState(0);
  const [activeHubIdx, setActiveHubIdx] = useState(0);
  const [hubPaused, setHubPaused] = useState(false);

  useEffect(() => {
    if (hubPaused) return;
    const timer = window.setInterval(() => {
      setActiveHubIdx((prev) => (prev + 1) % HUB_NODES.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [hubPaused]);

  const activeHubNode = HUB_NODES[activeHubIdx];

  return (
    <>
      {/* 1. Hero Section */}
      <section className="hero-flagship">
        <div className="container">
          <HeroBrandDisplay />

          <div className="hero-grid-split">
            <div className="hero-copy-block" style={{ marginBottom: 0 }}>
              <span className="mono-badge hero-eyebrow">
                YOUR IDEAS. OUR EXPERTISE. REAL SOLUTIONS.
              </span>
              <h1 className="hero-headline">
                Have an Idea? Let&apos;s Build It.
              </h1>
              <p className="hero-subheadline">
                From websites and mobile apps to custom software, AI solutions, automation, and creative work — Ardium helps individuals and businesses turn their requirements into reality at affordable prices.
              </p>
              <div className="hero-actions">
                <Link to="/contact" className="btn btn-mono">
                  Start a Project &rarr;
                </Link>
                <Link to="/services" className="btn btn-secondary">
                  Explore Our Services
                </Link>
                <Link to="/estimator" className="editorial-link" style={{ marginTop: 0, marginLeft: '6px' }}>
                  Project Estimator &rarr;
                </Link>
              </div>
            </div>

            {/* Animated Connected Digital Services Diagram */}
            <div
              className="hero-visual-panel"
              aria-label="Connected digital services overview"
              onMouseEnter={() => setHubPaused(true)}
              onMouseLeave={() => setHubPaused(false)}
            >
              <div className="hero-visual-top">
                <span className="mono-badge">BIG IDEAS DESERVE AFFORDABLE SOLUTIONS</span>
                <span className="hub-live-dot" aria-hidden="true" />
              </div>

              <div className="connected-hub-v2">
                <div className="hub-row">
                  {HUB_NODES.slice(0, 2).map((node, i) => {
                    const isActive = activeHubIdx === i;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        className={`hub-pill-btn${isActive ? ' active' : ''}`}
                        onMouseEnter={() => setActiveHubIdx(i)}
                        onClick={() => setActiveHubIdx(i)}
                      >
                        <span className="hub-pill-dot" aria-hidden="true" />
                        <span>{node.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Animated Top SVG Signal Paths */}
                <svg className="hub-svg-bridge" viewBox="0 0 360 44" fill="none" aria-hidden="true">
                  <path
                    d="M 90 0 C 90 24, 180 18, 180 44"
                    className={`hub-trace-base${activeHubIdx === 0 ? ' active' : ''}`}
                  />
                  <path
                    d="M 90 0 C 90 24, 180 18, 180 44"
                    className={`hub-trace-pulse${activeHubIdx === 0 ? ' active' : ''}`}
                  />
                  <path
                    d="M 270 0 C 270 24, 180 18, 180 44"
                    className={`hub-trace-base${activeHubIdx === 1 ? ' active' : ''}`}
                  />
                  <path
                    d="M 270 0 C 270 24, 180 18, 180 44"
                    className={`hub-trace-pulse${activeHubIdx === 1 ? ' active' : ''}`}
                  />
                </svg>

                <div className="hub-core-v2">
                  <div className="hub-core-aura" aria-hidden="true" />
                  <span className="mono-label" style={{ color: '#8B8EFF' }}>ONE PARTNER</span>
                  <strong>From Idea to Delivery</strong>
                  <p className="hub-core-caption">{activeHubNode.detail}</p>
                </div>

                {/* Animated Bottom SVG Signal Paths */}
                <svg className="hub-svg-bridge" viewBox="0 0 360 44" fill="none" aria-hidden="true">
                  <path
                    d="M 180 0 C 180 26, 90 20, 90 44"
                    className={`hub-trace-base${activeHubIdx === 2 ? ' active' : ''}`}
                  />
                  <path
                    d="M 180 0 C 180 26, 90 20, 90 44"
                    className={`hub-trace-pulse${activeHubIdx === 2 ? ' active' : ''}`}
                  />
                  <path
                    d="M 180 0 C 180 26, 270 20, 270 44"
                    className={`hub-trace-base${activeHubIdx === 3 ? ' active' : ''}`}
                  />
                  <path
                    d="M 180 0 C 180 26, 270 20, 270 44"
                    className={`hub-trace-pulse${activeHubIdx === 3 ? ' active' : ''}`}
                  />
                </svg>

                <div className="hub-row">
                  {HUB_NODES.slice(2, 4).map((node, offset) => {
                    const idx = offset + 2;
                    const isActive = activeHubIdx === idx;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        className={`hub-pill-btn${isActive ? ' active' : ''}`}
                        onMouseEnter={() => setActiveHubIdx(idx)}
                        onClick={() => setActiveHubIdx(idx)}
                      >
                        <span className="hub-pill-dot" aria-hidden="true" />
                        <span>{node.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust & Value Proposition */}
      <section className="section-editorial section-bordered">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="mono-badge section-eyebrow">WHY APPROACH ARDIUM</span>
              <h2 className="section-title">Practical digital work, built around your goals.</h2>
            </div>
          </Reveal>

          <div className="hairline-grid-3">
            {VALUE_PROPS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 45}>
                <div className="hairline-cell-3">
                  <span className="mono-label" style={{ color: '#6E72FF' }}>0{idx + 1}</span>
                  <h3 className="hairline-title" style={{ fontSize: '18.5px' }}>{item.title}</h3>
                  <p className="hairline-desc" style={{ fontSize: '14.5px' }}>{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Can Build (8 Service Categories) */}
      <section className="section-editorial section-bordered">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="mono-badge section-eyebrow">WHAT WE CAN BUILD</span>
              <h2 className="section-title">Eight capabilities under one roof.</h2>
              <p className="section-desc">
                Choose a single service or combine software, automation, and creative production into one cohesive project.
              </p>
            </div>
          </Reveal>

          <div className="services-overview-grid">
            {SERVICE_CATEGORIES.map((cat, idx) => (
              <Reveal key={cat.id} delay={idx * 40}>
                <Link to={`/services/${cat.id}`} className="service-overview-card">
                  <div>
                    <div className="service-card-head">
                      <span className="service-icon-box" aria-hidden="true">
                        <ServiceIcon index={idx} />
                      </span>
                      <span className="mono-label">{cat.num}</span>
                    </div>
                    <h3 className="hairline-title" style={{ fontSize: '18.5px', marginTop: '14px' }}>
                      {cat.title}
                    </h3>
                    <p className="hairline-desc" style={{ fontSize: '14px' }}>
                      {cat.summary}
                    </p>
                    <p className="service-example">
                      <span>Example:</span> {cat.exampleUseCase}
                    </p>
                  </div>
                  <span className="editorial-link" style={{ marginTop: '16px' }}>
                    View details &rarr;
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>

          {/* Prominent Project Estimator Callout */}
          <Reveal delay={120}>
            <div className="estimator-banner">
              <div>
                <span className="mono-badge" style={{ color: '#6E72FF' }}>
                  INTERACTIVE PROJECT ESTIMATOR
                </span>
                <h3 className="hairline-title" style={{ fontSize: '22px', marginTop: '8px', marginBottom: '6px' }}>
                  Not sure how to scope your project? Build a quick estimate in 2 minutes.
                </h3>
                <p className="hairline-desc" style={{ fontSize: '14.5px', maxWidth: '620px' }}>
                  Pick your service, add optional features, check effort level, and get a structured scope summary with suggested milestones.
                </p>
              </div>
              <Link to="/estimator" className="btn btn-mono">
                Open Project Estimator &rarr;
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Who We Help */}
      <section className="section-editorial section-bordered">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="mono-badge section-eyebrow">WHO WE HELP</span>
              <h2 className="section-title">Built for individuals, startups, and businesses alike.</h2>
            </div>
          </Reveal>

          <div className="hairline-grid-3">
            {AUDIENCES.map((aud, idx) => (
              <Reveal key={aud.group} delay={idx * 45}>
                <div className="hairline-cell-3">
                  <h3 className="hairline-title" style={{ fontSize: '18px', marginTop: 0 }}>{aud.group}</h3>
                  <p className="hairline-desc" style={{ fontSize: '14.5px' }}>{aud.example}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Problems We Solve */}
      <section className="section-editorial section-bordered">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="mono-badge section-eyebrow">PROBLEMS WE SOLVE</span>
              <h2 className="section-title">Start with what you need—we handle the rest.</h2>
            </div>
          </Reveal>

          <div className="problems-list">
            {PROBLEMS_SOLVED.map((row, idx) => (
              <Reveal key={row.problem} delay={idx * 35}>
                <div className="problem-row">
                  <div className="problem-quote">{row.problem}</div>
                  <div className="problem-solution">{row.solution}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. How It Works (4 Simple Steps) */}
      <section className="section-editorial section-bordered">
        <div className="container">
          <Reveal>
            <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', maxWidth: '100%', flexWrap: 'wrap', gap: '16px' }}>
              <div>
                <span className="mono-badge section-eyebrow">HOW IT WORKS</span>
                <h2 className="section-title" style={{ marginBottom: 0 }}>Four simple steps from idea to delivery.</h2>
              </div>
              <Link to="/how-it-works" className="editorial-link" style={{ marginTop: 0 }}>
                Read full process &rarr;
              </Link>
            </div>
          </Reveal>

          <div className="process-strip">
            {HOW_IT_WORKS_STEPS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 60}>
                <div className="process-col">
                  <span className="mono-badge" style={{ color: '#6E72FF' }}>{item.step}</span>
                  <h3 className="hairline-title" style={{ fontSize: '18px' }}>{item.title}</h3>
                  <p className="hairline-desc" style={{ fontSize: '14px' }}>{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why Ardium? */}
      <PortfolioSection />

      <section className="section-editorial section-bordered">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="mono-badge section-eyebrow">WHY ARDIUM</span>
              <h2 className="section-title">Honest execution without unnecessary complexity.</h2>
            </div>
          </Reveal>

          <div className="principles-row">
            {WHY_ARDIUM.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 45}>
                <div className="principle-col">
                  <span className="mono-label" style={{ color: '#6E72FF' }}>0{idx + 1}</span>
                  <h3 className="principle-title">{item.title}</h3>
                  <p className="principle-desc">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <section className="section-editorial section-bordered">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="mono-badge section-eyebrow">FAQ</span>
              <h2 className="section-title">Frequently asked questions.</h2>
            </div>
          </Reveal>

          <div className="faq-list">
            {HOME_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="faq-item">
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="faq-icon" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  <div className={`faq-collapse${isOpen ? ' open' : ''}`} aria-hidden={!isOpen}>
                    <div className="faq-collapse-inner">
                      <div className="faq-content">{item.a}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Strong Closing CTA */}
      <section className="section-editorial">
        <div className="container">
          <Reveal>
            <div className="closing-cta">
              <div>
                <h2 className="closing-cta-title">
                  Have Something in Mind? Let&apos;s Make It Happen.
                </h2>
                <p className="section-desc">
                  Share your requirements in plain English. We will review them and get back to you with a clear plan.
                </p>
              </div>
              <div className="hero-actions" style={{ marginBottom: 0 }}>
                <Link to="/contact" className="btn btn-mono">
                  Start a Project &rarr;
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

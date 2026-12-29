import React from 'react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import { PORTFOLIO_PROJECTS, PRODUCT_AND_DEMO_CARDS } from '../data/portfolio';

export default function PortfolioSection() {
  return (
    <section className="section-navy" id="work">
      <div className="container">
        <Reveal>
          <div className="section-head-split">
            <div>
              <span className="eyebrow-mono accent">SELECTED WORK</span>
              <h2 className="section-heading">
                Real builds, <span className="serif-italic">honestly</span> presented.
              </h2>
            </div>
            <p className="editorial-lead">
              We only publish projects we have built and are permitted to share. No fabricated case studies, inflated metrics, or stock mockups.
            </p>
          </div>
        </Reveal>

        {PORTFOLIO_PROJECTS.map((project, idx) => (
          <Reveal key={project.id} delay={idx * 70}>
            <article className="work-feature-grid">
              {/* Visual / Screenshot Frame */}
              <div className="work-preview-frame">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="eyebrow-mono">{project.category}</span>
                  <span className="eyebrow-mono" style={{ color: 'var(--ardium-lavender)' }}>
                    {project.year}
                  </span>
                </div>

                <div className="work-platform-preview" aria-hidden="true">
                  <div className="work-preview-chrome">
                    <div className="sv-win-dots"><i /><i /><i /></div>
                    <span className="work-preview-url">https://ardium.tech</span>
                    <span className="sv-mono-xs" style={{ color: '#4ADE80' }}>LIVE</span>
                  </div>

                  <div className="work-preview-hero">
                    <span className="sv-mono-xs" style={{ color: 'var(--ardium-lavender)' }}>
                      PLATFORM ARCHITECTURE
                    </span>
                    <h3
                      className="display-title"
                      style={{ fontSize: 'clamp(22px, 2.4vw, 28px)', marginTop: '8px' }}
                    >
                      {project.name}
                    </h3>
                    <p style={{ fontSize: '13px', color: 'var(--ink-light-secondary)', marginTop: '6px' }}>
                      Multi-page React &amp; TypeScript frontend backed by Cloudflare Workers.
                    </p>
                  </div>

                  <div className="work-preview-modules">
                    <div className="work-preview-module">
                      <span className="sv-mono-xs" style={{ color: 'var(--ardium-lavender)' }}>01 / CATALOG</span>
                      <strong>8 Service Disciplines</strong>
                      <span>Interactive previews &amp; specs</span>
                    </div>
                    <div className="work-preview-module">
                      <span className="sv-mono-xs" style={{ color: 'var(--ardium-lavender)' }}>02 / SCOPING</span>
                      <strong>Project Estimator</strong>
                      <span>Guided scope &amp; effort tier</span>
                    </div>
                    <div className="work-preview-module">
                      <span className="sv-mono-xs" style={{ color: 'var(--ardium-lavender)' }}>03 / PIPELINE</span>
                      <strong>/api/contact Worker</strong>
                      <span>Server-validated lead flow</span>
                    </div>
                    <div className="work-preview-module">
                      <span className="sv-mono-xs" style={{ color: 'var(--ardium-lavender)' }}>04 / HANDOVER</span>
                      <strong>Client-Ready UI</strong>
                      <span>Accessible &amp; responsive</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Project Details */}
              <div className="work-details-panel">
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                    <h3 className="display-title" style={{ fontSize: 'clamp(24px, 2.6vw, 32px)' }}>
                      {project.name}
                    </h3>
                    {project.note && (
                      <span className="eyebrow-mono accent">{project.note}</span>
                    )}
                  </div>

                  <p style={{ marginTop: '14px', fontSize: '16px', color: 'var(--ink-light-secondary)' }}>
                    {project.whatItDoes}
                  </p>

                  <div className="work-qa-block">
                    <div>
                      <span className="eyebrow-mono">PROBLEM BEING SOLVED</span>
                      <p style={{ marginTop: '6px', fontSize: '14.5px', color: 'var(--ink-light-secondary)' }}>
                        {project.problem}
                      </p>
                    </div>
                    <div>
                      <span className="eyebrow-mono">SOLUTION DEVELOPED</span>
                      <p style={{ marginTop: '6px', fontSize: '14.5px', color: 'var(--ink-light-secondary)' }}>
                        {project.solution}
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="tech-chip-row" aria-label="Technologies used">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="tech-chip">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link"
                    >
                      Visit {project.liveUrl.replace('https://', '')} &rarr;
                    </a>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}

        <Reveal delay={100}>
          <div className="work-demos-grid" aria-label="Product builds and working demos">
            {PRODUCT_AND_DEMO_CARDS.map((item) => (
              <article key={item.id} className="work-demo-card">
                <div className="work-demo-head">
                  <span className="work-demo-tag">{item.tag}</span>
                </div>
                <h3 className="display-title" style={{ fontSize: '21px', marginTop: '12px' }}>
                  {item.name}
                </h3>
                <p style={{ fontSize: '14px', color: 'var(--ink-light-secondary)', lineHeight: 1.6, marginTop: '10px', flex: 1 }}>
                  {item.summary}
                </p>
                <div className="tech-chip-row" style={{ marginTop: '18px', marginBottom: 0 }} aria-label="Technology stack">
                  {item.stack.map((tech) => (
                    <span key={tech} className="tech-chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="work-honest-note">
            <div>
              <span className="eyebrow-mono accent">CLIENT PRIVACY FIRST</span>
              <p style={{ marginTop: '6px', fontSize: '15px', color: 'var(--ink-light-secondary)', maxWidth: '58ch' }}>
                Client projects are published only with explicit written permission. Want to see relevant examples for your industry? Message us and we&apos;ll walk you through what we can build for you.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link to="/work" className="btn btn-primary">
                Open Live Demo Studio &rarr;
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Start a Project
              </Link>
              <Link to="/estimator" className="btn btn-outline">
                Project Estimator
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

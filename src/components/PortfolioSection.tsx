import React from 'react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import { PORTFOLIO_PROJECTS } from '../data/portfolio';

export default function PortfolioSection() {
  return (
    <section className="section-editorial section-bordered" id="work">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="mono-badge section-eyebrow">WORK SHOWCASE</span>
            <h2 className="section-title">Selected work &amp; live builds.</h2>
            <p className="section-desc">
              We only showcase genuine builds we are permitted to share publicly—never fabricated case studies or inflated numbers.
            </p>
          </div>
        </Reveal>

        <div className="portfolio-grid">
          {PORTFOLIO_PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 60}>
              <article className="portfolio-card">
                <div className="portfolio-preview-box" aria-hidden="true">
                  <div className="preview-bar-dots">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="portfolio-preview-inner">
                    <span className="mono-badge" style={{ color: '#6E72FF' }}>
                      {project.category}
                    </span>
                    <div className="portfolio-preview-title">{project.name}</div>
                  </div>
                </div>

                <div className="portfolio-body">
                  <div className="portfolio-meta-row">
                    <span className="mono-label">{project.category}</span>
                    {project.note && <span className="mono-badge">{project.note}</span>}
                  </div>

                  <h3 className="hairline-title" style={{ marginTop: '8px' }}>
                    {project.name}
                  </h3>

                  <div className="portfolio-qa">
                    <div>
                      <span className="mono-label">PROBLEM</span>
                      <p className="hairline-desc" style={{ fontSize: '14px', marginTop: '4px' }}>
                        {project.problem}
                      </p>
                    </div>
                    <div>
                      <span className="mono-label">SOLUTION DELIVERED</span>
                      <p className="hairline-desc" style={{ fontSize: '14px', marginTop: '4px' }}>
                        {project.solution}
                      </p>
                    </div>
                  </div>

                  <div className="portfolio-tech-list" aria-label="Technologies used">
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
              </article>
            </Reveal>
          ))}

          {/* Honest invitation card */}
          <Reveal delay={100}>
            <div className="portfolio-card portfolio-invite-card">
              <div>
                <span className="mono-label" style={{ color: '#6E72FF' }}>YOUR PROJECT NEXT</span>
                <h3 className="hairline-title" style={{ marginTop: '12px' }}>
                  Need a website, app, automation, or creative launch?
                </h3>
                <p className="hairline-desc" style={{ fontSize: '14.5px' }}>
                  Client case studies are published only with explicit permission. If you want to see relevant examples for your industry, message us and we will walk you through what we can build.
                </p>
              </div>
              <div className="hero-actions" style={{ marginTop: '24px' }}>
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
      </div>
    </section>
  );
}

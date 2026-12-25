import React from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';

interface OpenRole {
  id: string;
  num: string;
  title: string;
  mode: string;
  compensation: string;
  summary: string;
  responsibilities: string[];
  perks: string[];
}

const OPEN_ROLES: OpenRole[] = [
  {
    id: 'digital-marketing-intern',
    num: '01',
    title: 'Digital Marketing Intern',
    mode: 'Remote',
    compensation: 'Unpaid + Completion Certificate, LinkedIn Recommendation & Portfolio Credit',
    summary:
      'Own our day-to-day social presence across LinkedIn, Instagram, and X—turning our engineering builds, AI demos, and software work into clear stories and short-form content.',
    responsibilities: [
      'Plan and publish regular LinkedIn, Instagram, and X posts aligned with Ardium launches and services',
      'Create short reels, product walkthrough clips, and visual carousels',
      'Support basic on-page SEO, content formatting, and search visibility',
    ],
    perks: [
      'Official Internship Completion Certificate',
      'LinkedIn recommendation from founders upon successful completion',
      'Full portfolio credit on published campaigns and content',
    ],
  },
  {
    id: 'bde-intern',
    num: '02',
    title: 'Business Development Executive (BDE) Intern',
    mode: 'Remote',
    compensation: 'Unpaid Base + 10%–15% Commission on Cleared Client Invoices',
    summary:
      'Identify businesses, startups, and founders who need websites, custom software, or AI automation, run structured outreach, and book qualified discovery calls with our founders.',
    responsibilities: [
      'Research B2B prospects and build targeted lead lists across industries',
      'Run cold email, LinkedIn, and WhatsApp outreach with clear value propositions',
      'Qualify inbound/outbound interest and schedule discovery calls for the founding team',
    ],
    perks: [
      '10%–15% commission on every cleared client invoice sourced by you',
      'Direct mentorship on B2B scoping, pitching, and software sales',
      'Completion Certificate and LinkedIn recommendation based on performance',
    ],
  },
];

export default function CareersPage() {
  return (
    <>
      <section className="page-header-light">
        <div className="container">
          <span className="eyebrow-mono accent">CAREERS &amp; INTERNSHIPS</span>
          <h1 className="page-title-xl">
            Grow with an <span className="serif-italic">independent</span> software &amp; AI team.
          </h1>
          <p className="editorial-lead">
            We are an MSME-registered, founder-led software and AI company based in Gurugram, India. Explore our open remote internship roles below and apply directly.
          </p>
        </div>
      </section>

      <section className="section-light">
        <div className="container">
          <div className="careers-grid">
            {OPEN_ROLES.map((role, idx) => {
              const emailSubject = `Application: ${role.title} — Ardium`;
              const emailBody = `Hi Ardium team,\n\nI would like to apply for the ${role.title} (${role.mode}) role.\n\nName:\nLinkedIn / Portfolio URL:\nWhy I'm a good fit:\n`;
              const mailtoHref = `mailto:hello@ardium.tech?subject=${encodeURIComponent(
                emailSubject
              )}&body=${encodeURIComponent(emailBody)}`;
              const whatsappHref = `https://wa.me/919616817576?text=${encodeURIComponent(
                `Hi Ardium, I'd like to apply for the ${role.title} (${role.mode}) internship.`
              )}`;

              return (
                <Reveal key={role.id} delay={idx * 60}>
                  <article className="career-card">
                    <div className="career-card-top">
                      <span className="eyebrow-mono accent">
                        {role.num} // {role.mode.toUpperCase()}
                      </span>
                      <span className="career-badge">{role.mode}</span>
                    </div>

                    <h2 className="display-title" style={{ fontSize: 'clamp(22px, 2.4vw, 28px)', marginTop: '12px' }}>
                      {role.title}
                    </h2>

                    <p className="career-comp">{role.compensation}</p>

                    <p style={{ fontSize: '15px', color: 'var(--ink-secondary)', lineHeight: 1.65, marginTop: '14px' }}>
                      {role.summary}
                    </p>

                    <div className="career-lists">
                      <div>
                        <span className="eyebrow-mono">WHAT YOU&apos;LL DO</span>
                        <ul className="spotlight-list" style={{ marginTop: '10px' }}>
                          {role.responsibilities.map((item) => (
                            <li key={item} style={{ fontSize: '14px', color: 'var(--ink-secondary)' }}>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <span className="eyebrow-mono">COMPENSATION &amp; BENEFITS</span>
                        <ul className="spotlight-list" style={{ marginTop: '10px' }}>
                          {role.perks.map((item) => (
                            <li key={item} style={{ fontSize: '14px', color: 'var(--ink-secondary)' }}>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="career-actions">
                      <Link
                        to="/contact"
                        state={{
                          presetCategory: 'Not Sure Yet / Other',
                          presetDescription: `Role Application: ${role.title} (${role.mode})\n\nLinkedIn / Portfolio:\nBrief note on relevant experience:`,
                        }}
                        className="btn btn-primary"
                      >
                        Apply Now &rarr;
                      </Link>
                      <a href={mailtoHref} className="btn btn-outline">
                        Email hello@ardium.tech
                      </a>
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link"
                        style={{ marginLeft: 'auto' }}
                      >
                        Apply via WhatsApp &rarr;
                      </a>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="final-cta-section">
        <div className="container final-cta-inner">
          <div>
            <span className="eyebrow-mono accent">DON&apos;T SEE YOUR ROLE?</span>
            <h2 className="final-cta-title">
              Send us your <span className="serif-italic">work</span> anyway.
            </h2>
            <p className="editorial-lead" style={{ marginTop: '14px' }}>
              Share your portfolio, GitHub, or background at hello@ardium.tech—we always read thoughtful notes.
            </p>
          </div>
          <a
            href={`mailto:hello@ardium.tech?subject=${encodeURIComponent('General Application — Ardium')}`}
            className="btn btn-accent"
          >
            Email hello@ardium.tech &rarr;
          </a>
        </div>
      </section>
    </>
  );
}

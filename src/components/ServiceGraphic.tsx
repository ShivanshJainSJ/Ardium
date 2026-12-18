import React from 'react';

interface ServiceGraphicProps {
  categoryId: string;
}

export default function ServiceGraphic({ categoryId }: ServiceGraphicProps) {
  switch (categoryId) {
    case 'websites':
      return (
        <div className="sv-stage sv-websites" aria-hidden="true">
          {/* Desktop Browser Frame */}
          <div className="sv-browser">
            <div className="sv-browser-bar">
              <div className="sv-win-dots"><i /><i /><i /></div>
              <span className="sv-address">https://yourbrand.in</span>
              <span className="sv-vp-tag">1440px</span>
            </div>
            <div className="sv-site-body">
              <div className="sv-site-nav">
                <span className="sv-site-logo">Studio&trade;</span>
                <div className="sv-site-links">
                  <span>Work</span>
                  <span>Services</span>
                  <span className="sv-site-cta">Book Call</span>
                </div>
              </div>
              <div className="sv-site-hero">
                <span className="sv-site-kicker">BESPOKE WEB EXPERIENCE</span>
                <div className="sv-site-h1">Designed to convert visitors into clients.</div>
                <div className="sv-site-cols">
                  <div className="sv-site-block">
                    <span className="sv-block-num">01</span>
                    <strong>Fast Architecture</strong>
                  </div>
                  <div className="sv-site-block">
                    <span className="sv-block-num">02</span>
                    <strong>Mobile-First UI</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Overlapping Responsive Mobile Viewport */}
          <div className="sv-mobile-insert">
            <div className="sv-mobile-notch" />
            <div className="sv-mobile-mini-nav">
              <span>Studio</span>
              <span className="sv-burger"><i /><i /></span>
            </div>
            <div className="sv-mobile-mini-hero">
              <span>390px</span>
              <strong>Responsive</strong>
              <div className="sv-mini-btn">Start &rarr;</div>
            </div>
          </div>
        </div>
      );

    case 'mobile-apps':
      return (
        <div className="sv-stage sv-mobile" aria-hidden="true">
          {/* Primary App Screen: Dashboard / Booking */}
          <div className="sv-phone sv-phone-primary">
            <div className="sv-phone-speaker" />
            <div className="sv-app-top">
              <div>
                <span className="sv-app-sub">GOOD MORNING</span>
                <strong className="sv-app-title">Active Orders</strong>
              </div>
              <span className="sv-app-avatar">AJ</span>
            </div>
            <div className="sv-app-card featured">
              <div className="sv-app-card-row">
                <span className="sv-pill-live">IN TRANSIT</span>
                <span className="sv-mono-xs">#ORD-408</span>
              </div>
              <strong className="sv-app-card-name">Express Dispatch</strong>
              <span className="sv-app-card-meta">ETA 18 mins &bull; 2.4 km away</span>
            </div>
            <div className="sv-app-quick-grid">
              <div className="sv-app-quick">New Order</div>
              <div className="sv-app-quick">Invoices</div>
            </div>
            <div className="sv-app-tabbar">
              <span className="active">Home</span>
              <span>Track</span>
              <span>Profile</span>
            </div>
          </div>

          {/* Secondary Overlapping Screen: Live Tracking */}
          <div className="sv-phone sv-phone-secondary">
            <div className="sv-phone-speaker" />
            <span className="sv-app-sub">LIVE STATUS</span>
            <strong className="sv-app-title" style={{ marginBottom: '12px' }}>Order #408</strong>
            <div className="sv-track-steps">
              <div className="sv-track-step done">
                <span className="sv-step-dot" />
                <div>
                  <strong>Confirmed</strong>
                  <span>10:14 AM</span>
                </div>
              </div>
              <div className="sv-track-step active">
                <span className="sv-step-dot" />
                <div>
                  <strong>Out for Delivery</strong>
                  <span>10:32 AM</span>
                </div>
              </div>
              <div className="sv-track-step">
                <span className="sv-step-dot" />
                <div>
                  <strong>Delivered</strong>
                  <span>Pending</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'custom-software':
      return (
        <div className="sv-stage sv-software" aria-hidden="true">
          <div className="sv-erp-shell">
            {/* Left Sidebar */}
            <div className="sv-erp-sidebar">
              <span className="sv-erp-brand">OPS // ERP</span>
              <span className="sv-erp-nav active">Invoices</span>
              <span className="sv-erp-nav">Inventory</span>
              <span className="sv-erp-nav">Staff Roles</span>
              <span className="sv-erp-nav">GST Export</span>
            </div>

            {/* Main Operational Workspace */}
            <div className="sv-erp-main">
              <div className="sv-erp-toolbar">
                <strong>Billing &amp; Stock Ledger</strong>
                <span className="sv-erp-filter">Filter: All Active</span>
              </div>
              <div className="sv-erp-table">
                <div className="sv-erp-row head">
                  <span>ITEM / ID</span>
                  <span>STATUS</span>
                  <span>AMOUNT</span>
                </div>
                <div className="sv-erp-row">
                  <span>#INV-1042 &middot; Retail</span>
                  <span className="sv-status-ok">PAID</span>
                  <span>&#8377;18,400</span>
                </div>
                <div className="sv-erp-row">
                  <span>#INV-1043 &middot; Wholesale</span>
                  <span className="sv-status-ok">SYNCED</span>
                  <span>&#8377;42,900</span>
                </div>
                <div className="sv-erp-row">
                  <span>SKU-882 &middot; Warehouse B</span>
                  <span className="sv-status-warn">LOW STOCK</span>
                  <span>14 units</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'ai-solutions':
      return (
        <div className="sv-stage sv-ai" aria-hidden="true">
          <div className="sv-ai-workspace">
            {/* Indexed Knowledge Sources */}
            <div className="sv-ai-sources">
              <span className="sv-mono-xs" style={{ color: 'var(--ardium-lavender)' }}>INDEXED DOCS</span>
              <div className="sv-doc-item active">
                <strong>price-list-2026.pdf</strong>
                <span>24 pages &middot; Grounded</span>
              </div>
              <div className="sv-doc-item">
                <strong>sop-handbook.docx</strong>
                <span>18 sections</span>
              </div>
              <div className="sv-doc-item">
                <strong>sku-catalog.csv</strong>
                <span>340 rows</span>
              </div>
            </div>

            {/* Grounded Q&A Interface */}
            <div className="sv-ai-chat">
              <div className="sv-ai-msg user">
                &ldquo;What is the bulk discount for 50+ units and dispatch SLA?&rdquo;
              </div>
              <div className="sv-ai-msg assistant">
                <p>
                  For 50+ units, wholesale pricing is <strong>&#8377;420/unit</strong> with a standard <strong>48-hour dispatch</strong> from Jaipur warehouse.
                </p>
                <span className="sv-citation">Source: price-list-2026.pdf &middot; p.4</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'business-automation':
      return (
        <div className="sv-stage sv-automation" aria-hidden="true">
          <div className="sv-auto-compare">
            <div className="sv-auto-before">
              <span className="sv-mono-xs">BEFORE</span>
              <span>45 min/day manual copy-paste</span>
            </div>
            <div className="sv-auto-after">
              <span className="sv-mono-xs">AUTOMATED</span>
              <span>&lt; 2 sec end-to-end sync</span>
            </div>
          </div>

          <div className="sv-auto-pipeline">
            <div className="sv-pipe-node">
              <span className="sv-pipe-type">TRIGGER</span>
              <strong>WhatsApp Lead</strong>
              <span>Inbound message parsed</span>
            </div>
            <div className="sv-pipe-connector" aria-hidden="true">
              <span />
            </div>
            <div className="sv-pipe-node active">
              <span className="sv-pipe-type">ACTION 01</span>
              <strong>Sheet / CRM</strong>
              <span>Row created &amp; tagged</span>
            </div>
            <div className="sv-pipe-connector" aria-hidden="true">
              <span />
            </div>
            <div className="sv-pipe-node">
              <span className="sv-pipe-type">ACTION 02</span>
              <strong>Instant Reply</strong>
              <span>Catalog + owner alert</span>
            </div>
          </div>
        </div>
      );

    case 'design-creative':
      return (
        <div className="sv-stage sv-design" aria-hidden="true">
          <div className="sv-artboard-wrap">
            {/* Crop Marks */}
            <span className="sv-crop tl" /><span className="sv-crop tr" />
            <span className="sv-crop bl" /><span className="sv-crop br" />

            <div className="sv-design-grid">
              {/* Type Specimen */}
              <div className="sv-type-specimen">
                <span className="sv-mono-xs">TYPOGRAPHY SYSTEM</span>
                <div className="sv-aa-display">
                  Aa <span className="serif-italic">Bb</span>
                </div>
                <span className="sv-type-meta">Syne / Instrument Serif</span>
              </div>

              {/* Poster / Social Composition */}
              <div className="sv-poster-mock">
                <span className="sv-mono-xs" style={{ color: 'var(--ardium-lavender)' }}>CAMPAIGN 01</span>
                <strong>Launch With Clarity.</strong>
                <div className="sv-poster-rule" />
                <span className="sv-mono-xs">1080 &times; 1350px</span>
              </div>
            </div>

            {/* Brand Palette Strip */}
            <div className="sv-palette-strip">
              <div className="sv-swatch-chip">
                <i style={{ backgroundColor: '#5950FC' }} />
                <span>#5950FC</span>
              </div>
              <div className="sv-swatch-chip">
                <i style={{ backgroundColor: '#A7A2FF' }} />
                <span>#A7A2FF</span>
              </div>
              <div className="sv-swatch-chip">
                <i style={{ backgroundColor: '#F7F5F0' }} />
                <span>#F7F5F0</span>
              </div>
              <div className="sv-swatch-chip">
                <i style={{ backgroundColor: '#111115', border: '1px solid rgba(255,255,255,0.2)' }} />
                <span>#111115</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'video-production':
      return (
        <div className="sv-stage sv-video" aria-hidden="true">
          {/* 16:9 NLE Monitor Frame */}
          <div className="sv-nle-monitor">
            <div className="sv-safe-guides" />
            <div className="sv-nle-overlay-top">
              <span className="sv-rec-badge">16:9 &middot; 60FPS</span>
              <span className="sv-mono-xs">00:18:14 / 00:45:00</span>
            </div>
            <div className="sv-nle-center">
              <span className="sv-play-icon">&#9654;</span>
              <strong>Product Launch Cut_v4</strong>
            </div>
          </div>

          {/* Multi-Track Timeline */}
          <div className="sv-nle-timeline">
            <div className="sv-playhead-line" />
            <div className="sv-track-row">
              <span className="sv-track-label">V2</span>
              <div className="sv-clip offset-1 accent">Motion Titles &amp; Callouts</div>
            </div>
            <div className="sv-track-row">
              <span className="sv-track-label">V1</span>
              <div className="sv-clip full">A-Roll &amp; Screen Capture</div>
            </div>
            <div className="sv-track-row">
              <span className="sv-track-label">A1</span>
              <div className="sv-clip audio">Voiceover + Mastered Bed</div>
            </div>
          </div>
        </div>
      );

    case 'audio-voice':
    default:
      return (
        <div className="sv-stage sv-audio" aria-hidden="true">
          <div className="sv-daw-header">
            <div>
              <span className="sv-mono-xs" style={{ color: 'var(--ardium-lavender)' }}>MASTER TRACK</span>
              <strong style={{ display: 'block', fontSize: '14px', marginTop: '2px' }}>VO_Take_03_Clean.wav</strong>
            </div>
            <span className="sv-lufs-badge">-14 LUFS</span>
          </div>

          <div className="sv-daw-waveform">
            {[28, 52, 84, 44, 92, 66, 36, 78, 96, 58, 40, 88, 70, 48, 82, 60, 34, 74, 50, 30].map(
              (height, idx) => (
                <span
                  key={idx}
                  className={`sv-daw-bar${idx >= 6 && idx <= 13 ? ' peak' : ''}`}
                  style={{ height: `${height}%` }}
                />
              )
            )}
          </div>

          <div className="sv-daw-footer">
            <span>48 kHz / 24-bit</span>
            <span>Noise Floor: -68 dB</span>
            <span>WAV + TTS API</span>
          </div>
        </div>
      );
  }
}

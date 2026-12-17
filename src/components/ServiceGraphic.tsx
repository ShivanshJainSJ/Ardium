import React from 'react';

interface ServiceGraphicProps {
  categoryId: string;
}

export default function ServiceGraphic({ categoryId }: ServiceGraphicProps) {
  switch (categoryId) {
    case 'websites':
      return (
        <div className="sg-canvas sg-websites" aria-hidden="true">
          <div className="sg-browser">
            <div className="sg-topbar">
              <span className="sg-dots"><i /><i /><i /></span>
              <span className="sg-url">yourbusiness.in</span>
            </div>
            <div className="sg-browser-body">
              <div className="sg-hero-lines">
                <div className="sg-bar w-40 accent" />
                <div className="sg-bar w-75" />
                <div className="sg-bar w-55" />
              </div>
              <div className="sg-mini-cards">
                <div className="sg-mini-card" />
                <div className="sg-mini-card" />
                <div className="sg-mini-card" />
              </div>
            </div>
          </div>
          <div className="sg-caption-tag">
            <span className="mono-label">EXAMPLE PREVIEW</span>
            <span>Responsive business site &amp; booking portal</span>
          </div>
        </div>
      );

    case 'mobile-apps':
      return (
        <div className="sg-canvas sg-mobile" aria-hidden="true">
          <div className="sg-phone-row">
            <div className="sg-phone">
              <div className="sg-notch" />
              <div className="sg-phone-head accent" />
              <div className="sg-phone-card">
                <span className="sg-bar w-60" />
                <span className="sg-bar w-40 accent" />
              </div>
              <div className="sg-phone-card">
                <span className="sg-bar w-75" />
                <span className="sg-bar w-50" />
              </div>
            </div>
            <div className="sg-phone sg-phone-offset">
              <div className="sg-notch" />
              <div className="sg-status-step active">Order Confirmed</div>
              <div className="sg-status-step">Out for Delivery</div>
              <div className="sg-status-step">Delivered</div>
            </div>
          </div>
          <div className="sg-caption-tag">
            <span className="mono-label">EXAMPLE PREVIEW</span>
            <span>Android &amp; iOS customer / delivery app</span>
          </div>
        </div>
      );

    case 'custom-software':
      return (
        <div className="sg-canvas sg-software" aria-hidden="true">
          <div className="sg-table-mock">
            <div className="sg-table-head">
              <span>Invoice #1042</span>
              <span className="sg-badge-green">PAID</span>
            </div>
            <div className="sg-table-row">
              <span>Stock &amp; Billing Sync</span>
              <span>₹12,400</span>
            </div>
            <div className="sg-table-row">
              <span>GST Summary Export</span>
              <span>Ready</span>
            </div>
            <div className="sg-table-row">
              <span>Staff Access</span>
              <span>3 Roles</span>
            </div>
          </div>
          <div className="sg-caption-tag">
            <span className="mono-label">EXAMPLE PREVIEW</span>
            <span>Billing, stock &amp; staff management dashboard</span>
          </div>
        </div>
      );

    case 'ai-solutions':
      return (
        <div className="sg-canvas sg-ai" aria-hidden="true">
          <div className="sg-ai-flow">
            <div className="sg-doc-pill">
              <span className="mono-label" style={{ color: '#6E72FF' }}>SOURCE</span>
              <span>catalog-prices.pdf</span>
            </div>
            <div className="sg-ai-arrow">&darr;</div>
            <div className="sg-chat-bubble user">
              &ldquo;What&apos;s the wholesale rate for 50 units?&rdquo;
            </div>
            <div className="sg-chat-bubble bot">
              &ldquo;For 50+ units, the rate is ₹420/unit with 2-day dispatch.&rdquo;
            </div>
          </div>
          <div className="sg-caption-tag">
            <span className="mono-label">EXAMPLE PREVIEW</span>
            <span>Assistant answering from your own docs</span>
          </div>
        </div>
      );

    case 'business-automation':
      return (
        <div className="sg-canvas sg-automation" aria-hidden="true">
          <div className="sg-auto-chain">
            <div className="sg-auto-node">
              <span className="sg-auto-dot" />
              <span>New WhatsApp Inquiry</span>
            </div>
            <div className="sg-auto-line" />
            <div className="sg-auto-node active">
              <span className="sg-auto-dot" />
              <span>Saved to Sheet / CRM</span>
            </div>
            <div className="sg-auto-line" />
            <div className="sg-auto-node">
              <span className="sg-auto-dot" />
              <span>Instant Follow-Up Sent</span>
            </div>
          </div>
          <div className="sg-caption-tag">
            <span className="mono-label">EXAMPLE PREVIEW</span>
            <span>Hands-free WhatsApp &amp; spreadsheet workflow</span>
          </div>
        </div>
      );

    case 'design-creative':
      return (
        <div className="sg-canvas sg-design" aria-hidden="true">
          <div className="sg-artboard">
            <div className="sg-type-card">
              <span className="sg-aa">Aa</span>
              <span className="mono-label">BRAND KIT</span>
            </div>
            <div className="sg-swatches">
              <span style={{ backgroundColor: '#5950FC' }} />
              <span style={{ backgroundColor: '#FAFAFA' }} />
              <span style={{ backgroundColor: '#121215', border: '1px solid #3F3F46' }} />
            </div>
            <div className="sg-poster-preview">
              <div className="sg-bar w-60 accent" />
              <div className="sg-bar w-80" />
            </div>
          </div>
          <div className="sg-caption-tag">
            <span className="mono-label">EXAMPLE PREVIEW</span>
            <span>Brand identity, posters &amp; ad creatives</span>
          </div>
        </div>
      );

    case 'video-production':
      return (
        <div className="sg-canvas sg-video" aria-hidden="true">
          <div className="sg-video-player">
            <div className="sg-play-btn">&#9654;</div>
            <span className="mono-badge">00:45 REEL / AD</span>
          </div>
          <div className="sg-timeline-tracks">
            <div className="sg-track-bar w-75 accent" />
            <div className="sg-track-bar w-90" />
            <div className="sg-playhead" />
          </div>
          <div className="sg-caption-tag">
            <span className="mono-label">EXAMPLE PREVIEW</span>
            <span>Promo ads, reels &amp; explainer edits</span>
          </div>
        </div>
      );

    case 'audio-voice':
    default:
      return (
        <div className="sg-canvas sg-audio" aria-hidden="true">
          <div className="sg-waveform">
            {[38, 64, 92, 54, 86, 46, 78, 96, 60, 42, 74, 52].map((h, i) => (
              <span
                key={i}
                className="sg-wave-bar"
                style={{ '--h': `${h}%`, '--d': `${i * 90}ms` } as React.CSSProperties}
              />
            ))}
          </div>
          <div className="sg-caption-tag">
            <span className="mono-label">EXAMPLE PREVIEW</span>
            <span>Studio-clean voiceovers &amp; audio edits</span>
          </div>
        </div>
      );
  }
}

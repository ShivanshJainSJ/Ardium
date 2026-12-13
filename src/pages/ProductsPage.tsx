import React, { useState, useEffect } from 'react';
import Reveal from '../components/Reveal';

interface Product {
  id: string;
  name: string;
  status: string;
  statusClass: string;
  summary: string;
  problem: string;
  howItHelps: string;
}

const PRODUCTS: Product[] = [
  {
    id: 'tradepulse',
    name: 'TradePulse',
    status: 'IN DEVELOPMENT',
    statusClass: 'status-indigo',
    summary:
      'Live market rates, scrap price updates, and dealer portfolios built for industrial and commodity traders.',
    problem:
      'Industrial and scrap traders rely on scattered WhatsApp forwards and phone calls to track daily rate changes, leading to delayed quotes and missed margins.',
    howItHelps:
      'Brings verified supplier rates, live price updates, and dealer margin calculations into one fast, easy-to-check workspace.',
  },
  {
    id: 'speak-to-bill',
    name: 'Speak-to-Bill',
    status: 'EARLY ACCESS',
    statusClass: 'status-green',
    summary:
      'Speak your items out loud and generate a clean GST or retail bill ready to share on WhatsApp in seconds.',
    problem:
      'Shopkeepers and field distributors spend hours manually typing item names, quantities, and GST splits into clunky billing software.',
    howItHelps:
      'Just speak naturally—Speak-to-Bill turns your voice into a formatted GST or retail receipt ready to send on WhatsApp right away.',
  },
  {
    id: 'stayos',
    name: 'StayOS',
    status: 'COMING SOON',
    statusClass: 'status-slate',
    summary:
      'Effortless rent collection, tenant onboarding, and issue tracking for PG and hostel owners.',
    problem:
      'PG and hostel owners juggle paper registers, manual UPI screenshots, and scattered maintenance messages across WhatsApp groups.',
    howItHelps:
      'Automates monthly rent reminders, digital tenant onboarding, bed tracking, and maintenance requests in one simple dashboard.',
  },
];

export default function ProductsPage() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [waitlistInput, setWaitlistInput] = useState('');
  const [waitlistFeedback, setWaitlistFeedback] = useState('');

  useEffect(() => {
    if (!selectedProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProduct(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProduct]);

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!waitlistInput.trim()) {
      setWaitlistFeedback('Please enter your email or WhatsApp number.');
      return;
    }
    setWaitlistFeedback(`Thanks! We added ${waitlistInput.trim()} to the early access list.`);
    setWaitlistInput('');
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="mono-badge section-eyebrow">ARDIUM PRODUCTS</span>
          <h1 className="page-title">Simple software products built in-house.</h1>
          <p className="page-subtitle">
            Alongside client projects, we build our own tools for everyday operators. Here is what we are actively building.
          </p>
        </div>
      </section>

      <section className="section-editorial">
        <div className="container">
          <div className="products-interactive-grid">
            {PRODUCTS.map((product, idx) => (
              <Reveal key={product.id} delay={idx * 70}>
                <button
                  type="button"
                  className="product-brief-card"
                  onClick={() => setSelectedProduct(product)}
                >
                  <div>
                    <div className="product-card-meta">
                      <span className={`status-badge ${product.statusClass}`}>{product.status}</span>
                    </div>
                    <h2 className="hairline-title" style={{ marginTop: '14px' }}>{product.name}</h2>
                    <p className="hairline-desc">{product.summary}</p>
                  </div>
                  <span className="editorial-link">Learn more &rarr;</span>
                </button>
              </Reveal>
            ))}
          </div>

          {/* Early Access Request Strip */}
          <Reveal>
            <div className="signup-strip">
              <div>
                <span className="mono-badge" style={{ color: '#6E72FF' }}>EARLY ACCESS</span>
                <h3 className="hairline-title" style={{ fontSize: '20px', marginTop: '6px', marginBottom: '4px' }}>
                  Want to try one of our products early?
                </h3>
                <p className="hairline-desc" style={{ fontSize: '14px' }}>
                  Leave your email or WhatsApp number and we&apos;ll message you as soon as early access opens.
                </p>
                {waitlistFeedback && (
                  <p className="form-feedback success" style={{ marginTop: '8px' }}>
                    {waitlistFeedback}
                  </p>
                )}
              </div>

              <form className="signup-form-inline" onSubmit={handleWaitlistSubmit}>
                <input
                  type="text"
                  className="form-input"
                  placeholder="you@company.com or +91..."
                  value={waitlistInput}
                  onChange={(e) => setWaitlistInput(e.target.value)}
                  aria-label="Email or WhatsApp number for early access"
                />
                <button type="submit" className="btn btn-mono">
                  Request Beta
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Product Brief Modal (#121215) */}
      {selectedProduct && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-product-title"
          onClick={() => setSelectedProduct(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <div>
                <div style={{ marginBottom: '10px' }}>
                  <span className={`status-badge ${selectedProduct.statusClass}`}>
                    {selectedProduct.status}
                  </span>
                </div>
                <h2 id="modal-product-title" style={{ fontSize: '26px', fontWeight: 700 }}>
                  {selectedProduct.name}
                </h2>
              </div>
              <button
                type="button"
                className="drawer-close"
                aria-label="Close product details"
                onClick={() => setSelectedProduct(null)}
              >
                &times;
              </button>
            </div>

            <div className="drawer-block">
              <span className="mono-label">THE PROBLEM</span>
              <p className="drawer-block-text">{selectedProduct.problem}</p>
            </div>

            <div className="drawer-block">
              <span className="mono-label">HOW IT HELPS</span>
              <p className="drawer-block-text">{selectedProduct.howItHelps}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, TrendingUp } from 'lucide-react';

interface Props {
  isCompact?: boolean;
}

export default function MissedLeadsCalcDemo({ isCompact = false }: Props) {
  const [visitors, setVisitors] = useState(2500);
  const [replyHours, setReplyHours] = useState(6);
  const [ticketSize, setTicketSize] = useState(12000);

  // Realistic leak model: ~2.4% potential inquiry rate, decay factor based on reply delay
  const potentialLeads = Math.round(visitors * 0.024);
  const leakRatio = Math.min(0.72, 0.18 + replyHours * 0.045);
  const missedLeads = Math.max(1, Math.round(potentialLeads * leakRatio));
  const closeRate = 0.25;
  const monthlyLostRevenue = Math.round(missedLeads * closeRate * ticketSize);

  return (
    <div
      style={{
        background: '#FAFAFA',
        color: '#09090B',
        fontFamily: 'var(--font-body)',
        padding: isCompact ? '18px' : '34px',
        minHeight: '100%',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: isCompact ? '1fr' : '1.05fr 0.95fr',
          gap: '26px',
          alignItems: 'stretch',
        }}
      >
        {/* Left: Sliders */}
        <div
          style={{
            background: '#FFFFFF',
            border: '1px solid #E4E4E7',
            borderRadius: '16px',
            padding: '22px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          <div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#5950FC', letterSpacing: '0.1em' }}>
              60-SECOND DIAGNOSTIC
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: isCompact ? '24px' : '30px', marginTop: '6px' }}>
              Missed Leads Leak Calculator
            </h2>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>
              <span>Monthly Website Visitors</span>
              <span style={{ fontFamily: 'var(--font-mono)', color: '#5950FC' }}>{visitors.toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min={500}
              max={15000}
              step={250}
              value={visitors}
              onChange={(e) => setVisitors(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#5950FC' }}
            />
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>
              <span>Current Lead Reply Time</span>
              <span style={{ fontFamily: 'var(--font-mono)', color: '#5950FC' }}>{replyHours} hrs</span>
            </div>
            <input
              type="range"
              min={1}
              max={24}
              step={1}
              value={replyHours}
              onChange={(e) => setReplyHours(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#5950FC' }}
            />
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>
              <span>Average Customer Ticket Size</span>
              <span style={{ fontFamily: 'var(--font-mono)', color: '#5950FC' }}>₹{ticketSize.toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min={2000}
              max={100000}
              step={1000}
              value={ticketSize}
              onChange={(e) => setTicketSize(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#5950FC' }}
            />
          </div>
        </div>

        {/* Right: Animated Revenue-Leak Counter */}
        <div
          style={{
            background: '#09090B',
            color: '#FAFAFA',
            borderRadius: '16px',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '18px',
          }}
        >
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#F87171' }}>
              <AlertTriangle size={14} /> ESTIMATED MONTHLY LEAK
            </div>

            <motion.div
              key={monthlyLostRevenue}
              initial={{ opacity: 0.5, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: isCompact ? '36px' : '46px',
                fontWeight: 800,
                color: '#FFFFFF',
                marginTop: '10px',
                lineHeight: 1.05,
              }}
            >
              ₹{monthlyLostRevenue.toLocaleString('en-IN')}
              <span style={{ fontSize: '15px', fontWeight: 500, color: '#A1A1AA' }}> / mo</span>
            </motion.div>

            <p style={{ fontSize: '13.5px', color: '#A1A1AA', marginTop: '10px', lineHeight: 1.55 }}>
              With a <strong>{replyHours}-hour</strong> reply delay, roughly{' '}
              <strong style={{ color: '#FAFAFA' }}>{missedLeads} warm leads/month</strong> drop off to
              faster competitors.
            </p>
          </div>

          <div
            style={{
              background: 'rgba(89, 80, 252, 0.16)',
              border: '1px solid rgba(89, 80, 252, 0.45)',
              borderRadius: '12px',
              padding: '14px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <TrendingUp size={22} color="#A7A2FF" style={{ flexShrink: 0 }} />
            <div style={{ fontSize: '12.5px', lineHeight: 1.45 }}>
              <strong>Ardium Fix:</strong> Sub-1s WhatsApp AI Qualifier + 95+ Speed Rebuild recovers up
              to <strong>70%</strong> of leaked inquiries.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

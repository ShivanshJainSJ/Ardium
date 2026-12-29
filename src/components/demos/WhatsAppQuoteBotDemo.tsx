import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCheck, BadgeCheck, FileText, Database, RotateCcw } from 'lucide-react';

interface Props {
  isCompact?: boolean;
}

interface ChatMsg {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  time: string;
  hasPdf?: boolean;
}

const INITIAL_MSGS: ChatMsg[] = [
  {
    id: 'm1',
    sender: 'bot',
    text: 'Namaste! Welcome to Apex Modular Interiors. Pick what you need a quick estimate for:',
    time: '10:14 AM',
  },
];

const QUICK_REPLIES = [
  {
    label: '3BHK Modular Kitchen',
    reply: 'Got it! For a 3BHK L-Shaped Acrylic Kitchen (120 sq.ft), our turnkey estimate is ₹2,45,000. Here is your itemized PDF quote:',
    score: 88,
    budget: '₹2.45L',
    stage: 'Hot Lead — PDF Sent',
  },
  {
    label: 'Full Office Turnkey',
    reply: 'Awesome! For a 2,500 sq.ft Commercial Office with workstations & glass cabins, estimate is ₹14,80,000. Attached PDF breakdown:',
    score: 94,
    budget: '₹14.8L',
    stage: 'Enterprise — Site Visit Ready',
  },
  {
    label: 'Book Free Site Visit',
    reply: 'Site visit slot reserved for tomorrow 11:00 AM! Our senior architect will bring laminate & hardware samples.',
    score: 97,
    budget: 'TBD',
    stage: 'Booked — Calendar Synced',
  },
];

export default function WhatsAppQuoteBotDemo({ isCompact = false }: Props) {
  const [messages, setMessages] = useState<ChatMsg[]>(INITIAL_MSGS);
  const [typing, setTyping] = useState(false);
  const [crmState, setCrmState] = useState({
    leadName: 'Rohan Malhotra',
    phone: '+91 98114 •••21',
    score: 42,
    budget: 'Qualifying...',
    stage: 'New Inbound',
    pdfGenerated: false,
  });
  const [mobileTab, setMobileTab] = useState<'chat' | 'crm'>('chat');

  const triggerChip = (chip: (typeof QUICK_REPLIES)[0]) => {
    if (typing) return;
    const userMsg: ChatMsg = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: chip.label,
      time: '10:15 AM',
    };
    setMessages((prev) => [...prev, userMsg]);
    setTyping(true);

    setTimeout(() => {
      const botMsg: ChatMsg = {
        id: `b-${Date.now()}`,
        sender: 'bot',
        text: chip.reply,
        time: '10:15 AM',
        hasPdf: chip.label !== 'Book Free Site Visit',
      };
      setMessages((prev) => [...prev, botMsg]);
      setTyping(false);
      setCrmState((prev) => ({
        ...prev,
        score: chip.score,
        budget: chip.budget,
        stage: chip.stage,
        pdfGenerated: chip.label !== 'Book Free Site Visit' ? true : prev.pdfGenerated,
      }));
    }, 650);
  };

  const resetDemo = () => {
    setMessages(INITIAL_MSGS);
    setTyping(false);
    setCrmState({
      leadName: 'Rohan Malhotra',
      phone: '+91 98114 •••21',
      score: 42,
      budget: 'Qualifying...',
      stage: 'New Inbound',
      pdfGenerated: false,
    });
  };

  const whatsappPanel = (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: isCompact ? '540px' : '580px',
        backgroundColor: '#ECE5DD',
        backgroundImage:
          'radial-gradient(rgba(7,94,84,0.06) 1px, transparent 1px)',
        backgroundSize: '18px 18px',
        borderRadius: '16px',
        overflow: 'hidden',
        border: '1px solid rgba(0,0,0,0.12)',
      }}
    >
      {/* WhatsApp Header */}
      <div
        style={{
          background: '#075E54',
          color: '#FFFFFF',
          padding: '12px 16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              background: '#25D366',
              color: '#075E54',
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '14px',
            }}
          >
            A
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span>Apex Modular AI</span>
              <BadgeCheck size={14} color="#25D366" />
            </div>
            <div style={{ fontSize: '11px', opacity: 0.85 }}>
              {typing ? 'typing...' : 'Official Business Account'}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={resetDemo}
          title="Reset conversation"
          style={{ background: 'rgba(255,255,255,0.14)', border: 'none', color: '#FFFFFF', borderRadius: '8px', padding: '6px', cursor: 'pointer' }}
        >
          <RotateCcw size={14} />
        </button>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {messages.map((m) => {
          const isUser = m.sender === 'user';
          return (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              style={{
                alignSelf: isUser ? 'flex-end' : 'flex-start',
                maxWidth: '84%',
                background: isUser ? '#D9FDD3' : '#FFFFFF',
                color: '#111B21',
                padding: '9px 12px',
                borderRadius: isUser ? '12px 2px 12px 12px' : '2px 12px 12px 12px',
                boxShadow: '0 1px 2px rgba(0,0,0,0.08)',
                fontSize: '13px',
                lineHeight: 1.45,
              }}
            >
              <div>{m.text}</div>

              {m.hasPdf && (
                <div
                  style={{
                    marginTop: '8px',
                    padding: '9px 10px',
                    borderRadius: '8px',
                    background: '#F0F2F5',
                    border: '1px solid #E2E8F0',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '9px',
                  }}
                >
                  <FileText size={20} color="#DC2626" />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: '12px' }}>Apex_Estimate_2026.pdf</div>
                    <div style={{ fontSize: '10.5px', color: '#64748B' }}>2 Pages &bull; Itemized BOQ</div>
                  </div>
                </div>
              )}

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '10px',
                  color: '#667781',
                  marginTop: '4px',
                }}
              >
                <span>{m.time}</span>
                {isUser && <CheckCheck size={13} color="#53BDEB" />}
              </div>
            </motion.div>
          );
        })}

        <AnimatePresence>
          {typing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                alignSelf: 'flex-start',
                background: '#FFFFFF',
                padding: '8px 14px',
                borderRadius: '12px',
                fontSize: '12px',
                color: '#667781',
              }}
            >
              •••
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Quick Reply Chips */}
      <div
        style={{
          padding: '10px 12px',
          background: '#F0F2F5',
          borderTop: '1px solid rgba(0,0,0,0.08)',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '6px',
        }}
      >
        {QUICK_REPLIES.map((chip) => (
          <button
            key={chip.label}
            type="button"
            onClick={() => triggerChip(chip)}
            style={{
              padding: '7px 11px',
              borderRadius: '999px',
              border: '1px solid #075E54',
              background: '#FFFFFF',
              color: '#075E54',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {chip.label}
          </button>
        ))}
      </div>
    </div>
  );

  const crmPanel = (
    <div
      style={{
        background: '#09090B',
        color: '#FAFAFA',
        borderRadius: '16px',
        padding: '20px',
        border: '1px solid #27272A',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        height: isCompact ? 'auto' : '580px',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#A7A2FF', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <Database size={13} /> ARDIUM LIVE CRM SYNC
        </span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: '#4ADE80' }}>
          ● WEBHOOK 180ms
        </span>
      </div>

      <div style={{ background: '#18181B', borderRadius: '12px', padding: '16px', border: '1px solid #27272A' }}>
        <div style={{ fontSize: '11px', color: '#A1A1AA' }}>LEAD PROFILE</div>
        <div style={{ fontSize: '18px', fontWeight: 700, marginTop: '4px' }}>{crmState.leadName}</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: '#A1A1AA', marginTop: '2px' }}>
          {crmState.phone}
        </div>
      </div>

      <div style={{ background: '#18181B', borderRadius: '12px', padding: '16px', border: '1px solid #27272A' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '8px' }}>
          <span style={{ color: '#A1A1AA' }}>AI Lead Score</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: '#4ADE80' }}>
            {crmState.score} / 100
          </span>
        </div>
        <div style={{ height: '8px', borderRadius: '999px', background: '#27272A', overflow: 'hidden' }}>
          <motion.div
            animate={{ width: `${crmState.score}%` }}
            transition={{ type: 'spring', stiffness: 180, damping: 22 }}
            style={{ height: '100%', background: 'linear-gradient(90deg, #5950FC, #22C55E)' }}
          />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        <div style={{ background: '#18181B', borderRadius: '12px', padding: '14px', border: '1px solid #27272A' }}>
          <div style={{ fontSize: '10.5px', color: '#A1A1AA' }}>EST. TICKET</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '17px', fontWeight: 700, marginTop: '4px' }}>
            {crmState.budget}
          </div>
        </div>
        <div style={{ background: '#18181B', borderRadius: '12px', padding: '14px', border: '1px solid #27272A' }}>
          <div style={{ fontSize: '10.5px', color: '#A1A1AA' }}>PDF QUOTE</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '14px', fontWeight: 700, marginTop: '6px', color: crmState.pdfGenerated ? '#4ADE80' : '#FBBF24' }}>
            {crmState.pdfGenerated ? 'Dispatched ✓' : 'Pending'}
          </div>
        </div>
      </div>

      <div style={{ background: 'rgba(89,80,252,0.14)', borderRadius: '12px', padding: '14px', border: '1px solid rgba(89,80,252,0.4)' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: '#A7A2FF' }}>PIPELINE STAGE</div>
        <div style={{ fontWeight: 700, fontSize: '15px', marginTop: '4px' }}>{crmState.stage}</div>
      </div>
    </div>
  );

  return (
    <div style={{ background: '#F4F4F5', padding: isCompact ? '14px' : '28px', minHeight: '100%' }}>
      {isCompact && (
        <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
          {(['chat', 'crm'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setMobileTab(t)}
              style={{
                flex: 1,
                padding: '8px',
                borderRadius: '10px',
                border: '1px solid #E4E4E7',
                background: mobileTab === t ? '#09090B' : '#FFFFFF',
                color: mobileTab === t ? '#FFFFFF' : '#09090B',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {t === 'chat' ? 'Customer WhatsApp' : 'Live CRM Sync'}
            </button>
          ))}
        </div>
      )}

      {isCompact ? (
        mobileTab === 'chat' ? whatsappPanel : crmPanel
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '24px', alignItems: 'stretch' }}>
          {whatsappPanel}
          {crmPanel}
        </div>
      )}
    </div>
  );
}

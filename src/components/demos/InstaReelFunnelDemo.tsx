import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, MessageCircle, Send, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';

interface Props {
  isCompact?: boolean;
}

export default function InstaReelFunnelDemo({ isCompact = false }: Props) {
  const [step, setStep] = useState<'idle' | 'commented' | 'dm-sent' | 'checkout'>('idle');

  const handleCommentTrigger = () => {
    setStep('commented');
    setTimeout(() => setStep('dm-sent'), 550);
  };

  return (
    <div
      style={{
        background: '#09090B',
        color: '#FAFAFA',
        fontFamily: 'var(--font-body)',
        padding: isCompact ? '14px' : '28px',
        minHeight: '100%',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: isCompact ? '1fr' : '1fr 80px 1fr',
          gap: '18px',
          alignItems: 'center',
        }}
      >
        {/* Left: Instagram Reel Mockup */}
        <div
          style={{
            borderRadius: '20px',
            overflow: 'hidden',
            border: '1px solid #27272A',
            background: 'linear-gradient(160deg, #4C1D95 0%, #831843 52%, #18181B 100%)',
            padding: '18px',
            minHeight: isCompact ? '290px' : '460px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontWeight: 700, fontSize: '13px' }}>@kora.skincare.in</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', padding: '4px 8px', borderRadius: '999px', background: 'rgba(0,0,0,0.45)' }}>
              REEL &bull; 142K VIEWS
            </span>
          </div>

          <div style={{ textAlign: 'center', padding: '18px 8px' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: isCompact ? '22px' : '26px', lineHeight: 1.15 }}>
              &ldquo;Comment <span style={{ color: '#FDE047' }}>PRICE</span> to get the Glass-Skin Kit + 15% OFF on WhatsApp!&rdquo;
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', gap: '14px', fontSize: '12px', opacity: 0.9 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <Heart size={15} color="#FB7185" fill="#FB7185" /> 8.4k
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <MessageCircle size={15} /> {step === 'idle' ? '1,204' : '1,205'}
              </span>
            </div>

            <button
              type="button"
              onClick={handleCommentTrigger}
              style={{
                width: '100%',
                padding: '11px',
                borderRadius: '11px',
                border: 'none',
                background: 'linear-gradient(90deg, #F59E0B, #EC4899)',
                color: '#FFFFFF',
                fontWeight: 700,
                fontSize: '13px',
                cursor: 'pointer',
              }}
            >
              {step === 'idle' ? "Comment 'PRICE' on Reel" : "Commented 'PRICE' ✓"}
            </button>
          </div>
        </div>

        {/* Center Connector Arrow */}
        {!isCompact && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', color: '#A7A2FF' }}>
            <motion.div
              animate={{ x: step !== 'idle' ? [0, 8, 0] : 0 }}
              transition={{ repeat: Infinity, duration: 1.2 }}
            >
              <ArrowRight size={24} />
            </motion.div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', textAlign: 'center' }}>
              AUTO-DM<br />0.4s
            </span>
          </div>
        )}

        {/* Right: Instant Auto-DM + WhatsApp Checkout Card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div
            style={{
              background: '#18181B',
              borderRadius: '16px',
              border: `1px solid ${step === 'dm-sent' || step === 'checkout' ? '#EC4899' : '#27272A'}`,
              padding: '16px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: '#F472B6', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <Send size={12} /> INSTAGRAM AUTO-DM
              </span>
              <span style={{ fontSize: '10.5px', color: '#A1A1AA' }}>
                {step === 'idle' ? 'Waiting for keyword...' : 'Triggered!'}
              </span>
            </div>

            <AnimatePresence mode="wait">
              {step === 'idle' ? (
                <div style={{ fontSize: '13px', color: '#71717A', padding: '14px 0' }}>
                  Click &ldquo;Comment &apos;PRICE&apos;&rdquo; to simulate the automated Instagram DM trigger.
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{
                    background: '#27272A',
                    borderRadius: '12px',
                    padding: '12px',
                    fontSize: '13px',
                    lineHeight: 1.5,
                  }}
                >
                  Hey! Thanks for commenting <strong>PRICE</strong>. Here&apos;s your private WhatsApp
                  catalog link with <strong>REEL15</strong> applied:
                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    style={{
                      marginTop: '10px',
                      width: '100%',
                      padding: '9px',
                      borderRadius: '9px',
                      border: 'none',
                      background: '#25D366',
                      color: '#052E16',
                      fontWeight: 700,
                      fontSize: '12.5px',
                      cursor: 'pointer',
                    }}
                  >
                    Open WhatsApp Checkout (₹1,190) &rarr;
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* WhatsApp Catalog Checkout State */}
          <motion.div
            animate={{ opacity: step === 'checkout' ? 1 : 0.45 }}
            style={{
              background: '#052E16',
              borderRadius: '16px',
              border: '1px solid #16A34A',
              padding: '16px',
              color: '#ECFDF5',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: '#4ADE80', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <Sparkles size={12} /> WHATSAPP CART PRE-FILLED
              </span>
              {step === 'checkout' && <CheckCircle2 size={16} color="#4ADE80" />}
            </div>
            <div style={{ fontWeight: 700, fontSize: '15px', marginTop: '8px' }}>
              Kora Glass-Skin 3-Step Kit
            </div>
            <div style={{ fontSize: '12.5px', color: '#BBF7D0', marginTop: '4px' }}>
              MRP ₹1,400 &rarr; <strong>₹1,190</strong> (Code: REEL15 applied)
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

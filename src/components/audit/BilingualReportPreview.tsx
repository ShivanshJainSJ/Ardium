import React from 'react';
import { motion } from 'motion/react';
import { Languages, FileText } from 'lucide-react';
import type { AuditReportData } from '../../data/auditData';

interface BilingualReportPreviewProps {
  report: AuditReportData;
  lang: 'en' | 'hi';
  onChangeLang: (lang: 'en' | 'hi') => void;
  showAfter: boolean;
}

export default function BilingualReportPreview({
  report,
  lang,
  onChangeLang,
  showAfter,
}: BilingualReportPreviewProps) {
  const isHi = lang === 'hi';

  return (
    <div className="audit-bilingual-card">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '14px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FileText size={16} color="#A7A2FF" />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.1em', color: '#A7A2FF' }}>
            {isHi ? 'द्विभाषी PDF रिपोर्ट सारांश (HINDI)' : 'BILINGUAL PDF REPORT PREVIEW (ENGLISH)'}
          </span>
        </div>

        <div
          style={{
            display: 'inline-flex',
            padding: '3px',
            borderRadius: '10px',
            background: '#18181B',
            border: '1px solid #27272A',
            gap: '3px',
          }}
        >
          <button
            type="button"
            onClick={() => onChangeLang('en')}
            style={{
              padding: '6px 12px',
              borderRadius: '7px',
              border: 'none',
              background: lang === 'en' ? '#5950FC' : 'transparent',
              color: lang === 'en' ? '#FFFFFF' : '#A1A1AA',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => onChangeLang('hi')}
            style={{
              padding: '6px 12px',
              borderRadius: '7px',
              border: 'none',
              background: lang === 'hi' ? '#5950FC' : 'transparent',
              color: lang === 'hi' ? '#FFFFFF' : '#A1A1AA',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
            }}
          >
            <Languages size={12} /> हिन्दी
          </button>
        </div>
      </div>

      <motion.div
        key={`${lang}-${showAfter}`}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '20px', color: '#FFFFFF' }}>
          {showAfter
            ? isHi
              ? `${report.domain} — Ardium रीबिल्ड के बाद संभावित परिणाम`
              : `${report.domain} — Projected After Ardium Rebuild`
            : isHi
            ? `${report.domain} — कार्यकारी निदान सारांश`
            : `${report.domain} — Executive Diagnostic Summary`}
        </h3>
        <p style={{ marginTop: '8px', fontSize: '14.5px', lineHeight: 1.65, color: '#D4D4D8' }}>
          {showAfter
            ? isHi
              ? `Ardium रीबिल्ड के बाद ${report.domain} की मोबाइल स्पीड 0.9s से कम हो जाती है, सुरक्षा स्कोर 99/100 पहुँचता है, और 24/7 WhatsApp लीड कैप्चर से ग्राहक पूछताछ तुरंत कन्वर्ट होती है।`
              : `After an Ardium rebuild, ${report.domain} loads in under 0.9s on 4G, locks in 99/100 security headers, and routes every visitor into an instant WhatsApp + CRM conversion funnel.`
            : isHi
            ? report.summaryHi
            : report.summaryEn}
        </p>
      </motion.div>
    </div>
  );
}

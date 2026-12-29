import React from 'react';
import { motion } from 'motion/react';
import { Globe, ArrowRight, ShieldCheck } from 'lucide-react';
import { SAMPLE_SITES } from '../../data/auditData';

interface ScannerInputProps {
  urlInput: string;
  onChangeUrl: (val: string) => void;
  onSubmitUrl: (rawUrl: string) => void;
  errorMsg: string;
  isScanning: boolean;
}

export default function ScannerInput({
  urlInput,
  onChangeUrl,
  onSubmitUrl,
  errorMsg,
  isScanning,
}: ScannerInputProps) {
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitUrl(urlInput);
  };

  return (
    <section className="audit-hero">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <span className="audit-badge">
          <ShieldCheck size={14} />
          <span>ARDIUM AUDIT ENGINE &bull; 111-POINT DIAGNOSTIC</span>
        </span>

        <h1 className="audit-h1">
          Find Out Why Your Website Is{' '}
          <span className="serif-italic" style={{ color: '#5950FC' }}>
            Losing Leads.
          </span>
        </h1>

        <p className="audit-sub">
          Run an instant speed, security, mobile UX, and conversion check—with a clear English
          &amp; हिन्दी PDF action report.
        </p>
      </motion.div>

      <motion.form
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.08 }}
        onSubmit={handleFormSubmit}
        className="audit-scanner-form"
      >
        <div className="audit-url-input-wrap">
          <Globe size={18} color="#71717A" style={{ flexShrink: 0 }} />
          <input
            type="text"
            className="audit-url-input"
            placeholder="https://yourbusiness.com"
            aria-label="Website URL to audit"
            value={urlInput}
            onChange={(e) => onChangeUrl(e.target.value)}
            disabled={isScanning}
          />
        </div>

        <button
          type="submit"
          className="audit-run-btn"
          disabled={isScanning}
          style={{ opacity: isScanning ? 0.75 : 1 }}
        >
          <span>{isScanning ? 'Scanning...' : 'Run Free Audit'}</span>
          <ArrowRight size={16} />
        </button>
      </motion.form>

      {errorMsg && (
        <p
          role="alert"
          style={{
            marginTop: '10px',
            fontSize: '13px',
            color: '#DC2626',
            fontFamily: 'var(--font-mono)',
          }}
        >
          {errorMsg}
        </p>
      )}

      <div className="audit-samples-row">
        {SAMPLE_SITES.map((s) => (
          <button
            key={s.url}
            type="button"
            disabled={isScanning}
            onClick={() => {
              onChangeUrl(s.url);
              onSubmitUrl(s.url);
            }}
            className="audit-sample-pill"
          >
            {s.label}
          </button>
        ))}
      </div>
    </section>
  );
}

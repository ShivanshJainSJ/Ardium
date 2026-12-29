import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { Check } from 'lucide-react';
import {
  CHECK_PILLARS,
  normalizeAuditUrl,
  buildDeterministicAudit,
  type AuditReportData,
} from '../data/auditData';
import ScannerInput from '../components/audit/ScannerInput';
import ScanTheater from '../components/audit/ScanTheater';
import AuditResultsDashboard from '../components/audit/AuditResultsDashboard';
import '../styles/audit-page.css';

export default function AuditPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [urlInput, setUrlInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanDomain, setScanDomain] = useState('');
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [report, setReport] = useState<AuditReportData | null>(null);

  const timerIdsRef = useRef<number[]>([]);
  const autoTriggeredRef = useRef(false);

  const clearTimers = () => {
    timerIdsRef.current.forEach((id) => window.clearTimeout(id));
    timerIdsRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const runAudit = async (rawUrl: string) => {
    const { valid, normalized, domain } = normalizeAuditUrl(rawUrl);
    if (!valid) {
      setErrorMsg('Please enter a valid domain or URL (e.g. yourbusiness.com).');
      return;
    }

    clearTimers();
    setErrorMsg('');
    setReport(null);
    setScanDomain(domain);
    setActiveStageIndex(0);
    setIsScanning(true);
    setSearchParams({ url: domain });

    // Optional live API hook (decoupled from ardium-audit repo)
    const apiBase =
      (import.meta.env.VITE_AUDIT_API_URL as string | undefined) ||
      (typeof process !== 'undefined' ? process.env?.NEXT_PUBLIC_AUDIT_API_URL : undefined);

    const apiPromise = (async () => {
      if (!apiBase) return null;
      try {
        const endpoint = `${apiBase.replace(/\/$/, '')}/api/scan`;
        const controller = new AbortController();
        const tid = window.setTimeout(() => controller.abort(), 8000);
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url: normalized, language: 'en' }),
          signal: controller.signal,
        });
        window.clearTimeout(tid);
        if (!res.ok) return null;
        const json = await res.json();
        return json && typeof json === 'object' ? (json as Record<string, any>) : null;
      } catch {
        return null;
      }
    })();

    // Sequential 4-stage scan theater animation (~2.2s total)
    const stageTimes = [500, 1050, 1600];
    stageTimes.forEach((ms, idx) => {
      const id = window.setTimeout(() => {
        setActiveStageIndex(idx + 1);
      }, ms);
      timerIdsRef.current.push(id);
    });

    const finishId = window.setTimeout(async () => {
      const apiPayload = await apiPromise;
      const finalReport = buildDeterministicAudit(normalized, domain, apiPayload);
      setActiveStageIndex(4);
      setIsScanning(false);
      setReport(finalReport);
    }, 2200);
    timerIdsRef.current.push(finishId);
  };

  // Support /audit?url=example.com prefill & auto-scan
  useEffect(() => {
    const qUrl = searchParams.get('url');
    if (qUrl && !autoTriggeredRef.current) {
      autoTriggeredRef.current = true;
      setUrlInput(qUrl);
      runAudit(qUrl);
    }
  }, [searchParams]);

  return (
    <div className="audit-page">
      <div className="audit-container">
        {/* Section A: Hero & Live URL Scanner Bar */}
        <ScannerInput
          urlInput={urlInput}
          onChangeUrl={(val) => {
            setUrlInput(val);
            if (errorMsg) setErrorMsg('');
          }}
          onSubmitUrl={runAudit}
          errorMsg={errorMsg}
          isScanning={isScanning}
        />

        {/* Section B: Animated Multi-Stage Scan Theater */}
        <AnimatePresence mode="wait">
          {isScanning && (
            <ScanTheater
              key="scan-theater"
              domain={scanDomain}
              activeStageIndex={activeStageIndex}
            />
          )}
        </AnimatePresence>

        {/* Section C: Interactive Audit Results & Bilingual Report Preview */}
        {!isScanning && report && <AuditResultsDashboard report={report} />}

        {/* Section D: "What We Check" (111-Point Grid) & How It Works */}
        <section className="audit-pillars-section">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px' }}>
            <div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#5950FC', letterSpacing: '0.12em' }}>
                WHAT WE CHECK &bull; 111 AUTOMATED + MANUAL DIAGNOSTICS
              </span>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(26px, 3vw, 36px)', marginTop: '6px' }}>
                Built for Indian businesses losing leads to slow sites.
              </h2>
            </div>
            <p style={{ fontSize: '14.5px', color: '#52525B', maxWidth: '46ch' }}>
              Every audit combines automated Lighthouse &amp; security checks with a manual
              conversion review—delivered in both English and हिन्दी.
            </p>
          </div>

          <div className="audit-pillars-grid">
            {CHECK_PILLARS.map((pillar) => (
              <article key={pillar.code} className="audit-pillar-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: '#5950FC' }}>
                  <span>{pillar.code}</span>
                  <span>{pillar.count}</span>
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '18px', marginTop: '10px' }}>
                  {pillar.title}
                </h3>
                <ul style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '7px' }}>
                  {pillar.items.map((item) => (
                    <li
                      key={item}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '7px',
                        fontSize: '13px',
                        color: '#3F3F46',
                      }}
                    >
                      <Check size={13} color="#5950FC" style={{ flexShrink: 0 }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* 3-Step How It Works Strip */}
          <div className="audit-steps-strip">
            <div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#A7A2FF' }}>
                STEP 01
              </span>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '18px', marginTop: '4px' }}>
                1. Enter URL
              </div>
              <p style={{ fontSize: '13px', color: '#A1A1AA', marginTop: '4px' }}>
                Paste any business website or landing page above to run an instant diagnostic.
              </p>
            </div>
            <div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#A7A2FF' }}>
                STEP 02
              </span>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '18px', marginTop: '4px' }}>
                2. Get Bilingual PDF Audit
              </div>
              <p style={{ fontSize: '13px', color: '#A1A1AA', marginTop: '4px' }}>
                Receive the complete 111-point English &amp; हिन्दी report on WhatsApp or email.
              </p>
            </div>
            <div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#A7A2FF' }}>
                STEP 03
              </span>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '18px', marginTop: '4px' }}>
                3. Optional Fixed-Scope Rebuild
              </div>
              <p style={{ fontSize: '13px', color: '#A1A1AA', marginTop: '4px' }}>
                Fix it yourself with our checklist, or let Ardium rebuild it in 7–14 days.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

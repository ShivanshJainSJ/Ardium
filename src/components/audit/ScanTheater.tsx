import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Loader2, Terminal } from 'lucide-react';
import { SCAN_STAGES } from '../../data/auditData';

interface ScanTheaterProps {
  domain: string;
  activeStageIndex: number; // 0..3, 4 = complete
}

export default function ScanTheater({ domain, activeStageIndex }: ScanTheaterProps) {
  const progressPct = Math.min(100, Math.round(((activeStageIndex + 1) / SCAN_STAGES.length) * 100));

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      className="audit-theater-card"
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-mono)', fontSize: '12px', color: '#A7A2FF' }}>
          <Terminal size={15} />
          <span>SCANNING TARGET: {domain}</span>
        </div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: '#4ADE80' }}>
          {progressPct}%
        </span>
      </div>

      {/* Smooth Progress Bar */}
      <div
        style={{
          marginTop: '14px',
          height: '7px',
          borderRadius: '999px',
          background: '#27272A',
          overflow: 'hidden',
        }}
      >
        <motion.div
          animate={{ width: `${progressPct}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          style={{
            height: '100%',
            background: 'linear-gradient(90deg, #5950FC, #4ADE80)',
          }}
        />
      </div>

      {/* 4 Sequential Stages */}
      <div className="audit-stage-list">
        {SCAN_STAGES.map((stage, idx) => {
          const isDone = idx < activeStageIndex;
          const isCurrent = idx === activeStageIndex;

          return (
            <motion.div
              key={stage.id}
              initial={{ opacity: 0.45 }}
              animate={{ opacity: isDone || isCurrent ? 1 : 0.45 }}
              className={`audit-stage-item${isCurrent ? ' active' : ''}${isDone ? ' done' : ''}`}
            >
              <span>{stage.label}</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                {isDone && (
                  <>
                    <CheckCircle2 size={15} color="#4ADE80" />
                    <span style={{ color: '#4ADE80', fontSize: '11px' }}>DONE</span>
                  </>
                )}
                {isCurrent && (
                  <>
                    <Loader2 size={15} color="#A7A2FF" className="spin-slow" />
                    <span style={{ color: '#A7A2FF', fontSize: '11px' }}>CHECKING</span>
                  </>
                )}
                {!isDone && !isCurrent && (
                  <span style={{ color: '#71717A', fontSize: '11px' }}>QUEUED</span>
                )}
              </span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

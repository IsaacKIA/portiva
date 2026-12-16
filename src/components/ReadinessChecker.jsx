import React, { useState } from 'react';
import { ArrowRight, Check, ShieldAlert, ShieldCheck } from 'lucide-react';
import { READINESS_CHECKS } from '../data/content';

export function ReadinessChecker({ onBookCheck }) {
  const [checked, setChecked] = useState(['consignee', 'descriptions']);

  const toggle = (id) => {
    setChecked((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const total = READINESS_CHECKS.length;
  const count = checked.length;
  const pct = Math.round((count / total) * 100);
  const circumference = 2 * Math.PI * 46;
  const dashOffset = circumference - (pct / 100) * circumference;

  let statusLabel = 'High Demurrage Risk';
  let statusColor = '#dc2626';
  let statusMsg =
    'Key items are still open. Send draft papers to Portiva now so we fix gaps before port free days start.';

  if (pct >= 84) {
    statusLabel = 'Ready for Clean ICUMS Filing';
    statusColor = '#15803d';
    statusMsg =
      'Strong prep. Share your invoice, packing list, and BL/AWB so we verify HS codes and line up release.';
  } else if (pct >= 50) {
    statusLabel = 'Needs Pre-Arrival Review';
    statusColor = '#d6861e';
    statusMsg =
      'Halfway there. The unchecked items above are the top causes of Tema queries and port rent.';
  }

  return (
    <div className="readiness-grid">
      <div className="readiness-checklist">
        <div className="eyebrow">TEMA & KIA PRE-ARRIVAL TOOL</div>
        <h2 className="section-h2" style={{ marginBottom: 8 }}>
          Is your shipment ready for Tema Port or KIA?
        </h2>
        <p className="lead" style={{ marginBottom: 18 }}>
          Tick what is ready to view your live clearance score — no email required.
        </p>

        {/* Live Mobile Score Strip — instant feedback above checkboxes on mobile */}
        <div className="readiness-live-bar" aria-live="polite">
          <div className="readiness-live-ring">
            <svg viewBox="0 0 44 44" aria-hidden="true">
              <circle cx="22" cy="22" r="18" fill="none" stroke="#e4dfd6" strokeWidth="4" />
              <circle
                cx="22"
                cy="22"
                r="18"
                fill="none"
                stroke={statusColor}
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 18}
                strokeDashoffset={2 * Math.PI * 18 - (pct / 100) * (2 * Math.PI * 18)}
                transform="rotate(-90 22 22)"
                style={{ transition: 'stroke-dashoffset 0.4s ease, stroke 0.3s ease' }}
              />
            </svg>
            <span>{pct}%</span>
          </div>
          <div className="readiness-live-meta">
            <strong style={{ color: statusColor }}>{statusLabel}</strong>
            <span>{count} of {total} documents ready</span>
          </div>
          <button type="button" className="btn btn-primary btn-sm" onClick={onBookCheck}>
            Pre-Check
          </button>
        </div>

        <div className="readiness-items">
          {READINESS_CHECKS.map((item) => {
            const isChecked = checked.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                className={`readiness-row ${isChecked ? 'is-checked' : ''}`}
                onClick={() => toggle(item.id)}
                aria-pressed={isChecked}
              >
                <span className={`readiness-box ${isChecked ? 'is-checked' : ''}`}>
                  {isChecked && <Check size={14} strokeWidth={3} aria-hidden="true" />}
                </span>
                <span className="readiness-text">
                  <strong>{item.label}</strong>
                  <small>{item.riskNote}</small>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Readiness Score Gauge Card */}
      <div className="readiness-score-card">
        <div className="card-tag">LIVE CLEARANCE SCORE</div>

        <div className="gauge-wrap" role="img" aria-label={`Clearance readiness score ${pct} percent`}>
          <svg viewBox="0 0 110 110" className="gauge-svg" aria-hidden="true">
            <circle cx="55" cy="55" r="46" fill="none" stroke="#e4dfd6" strokeWidth="8" />
            <circle
              cx="55"
              cy="55"
              r="46"
              fill="none"
              stroke={statusColor}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              transform="rotate(-90 55 55)"
              style={{
                transition: 'stroke-dashoffset 0.45s cubic-bezier(0.22, 1, 0.36, 1), stroke 0.3s ease',
              }}
            />
          </svg>
          <div className="gauge-center">
            <span className="gauge-pct">{pct}%</span>
            <span className="gauge-sub">
              {count}/{total} ready
            </span>
          </div>
        </div>

        <div className="readiness-status" style={{ color: statusColor }}>
          {pct >= 84 ? <ShieldCheck size={18} aria-hidden="true" /> : <ShieldAlert size={18} aria-hidden="true" />}
          <span>{statusLabel}</span>
        </div>

        <p style={{ fontSize: '0.9rem', color: 'var(--ink-700)', textAlign: 'center', margin: '10px 0 22px' }}>
          {statusMsg}
        </p>

        <button type="button" className="btn btn-primary" style={{ width: '100%' }} onClick={onBookCheck}>
          Send Papers for a Pre-Check <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}

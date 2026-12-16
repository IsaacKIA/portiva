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
  const missingItems = READINESS_CHECKS.filter((item) => !checked.includes(item.id));

  let statusLabel = 'High Demurrage Exposure';
  let statusClass = 'is-warn';
  let statusMsg =
    'Open items below commonly trigger ICUMS queries or shipping-line release delays once free days begin.';

  if (count === total) {
    statusLabel = 'Cleared for Pre-Arrival Filing';
    statusClass = 'is-safe';
    statusMsg =
      'All six pre-arrival checks are in place. Share your draft papers 7–10 days before ETA so we lock HS codes and truck positioning.';
  } else if (count >= 4) {
    statusLabel = 'Nearly Ready — Review Open Items';
    statusClass = 'is-mid';
    statusMsg =
      'Most documents are lined up. Resolve the remaining items below before the Bill of Lading or Air Waybill is finalised.';
  }

  return (
    <div className="readiness-grid">
      <div className="readiness-checklist">
        <div className="eyebrow">TEMA &amp; KIA PRE-ARRIVAL CHECKLIST</div>
        <h2 className="section-h2" style={{ marginBottom: 8 }}>
          Verify your shipping papers before vessel or flight arrival.
        </h2>
        <p className="lead" style={{ marginBottom: 20 }}>
          Tick each item your supplier or finance team has confirmed to see remaining demurrage risks.
        </p>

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

      {/* Right Column: Architectural Dark Maritime Pre-Arrival Diagnostic Ledger */}
      <aside className="estimator-ledger readiness-dossier" aria-live="polite">
        <div className="ledger-top">
          <span className="eyebrow" style={{ color: '#f3b559' }}>
            PRE-ARRIVAL DIAGNOSTIC
          </span>
          <span className="ledger-gateway">
            {count} of {total} Confirmed
          </span>
        </div>

        <div className="readiness-bar-wrap">
          <div className="readiness-bar-head">
            <span className="readiness-score-num">{pct}%</span>
            <span className={`readiness-badge ${statusClass}`}>
              {count >= 5 ? (
                <ShieldCheck size={14} aria-hidden="true" />
              ) : (
                <ShieldAlert size={14} aria-hidden="true" />
              )}
              {statusLabel}
            </span>
          </div>
          <div className="readiness-progress-track" aria-hidden="true">
            <div className={`readiness-progress-fill ${statusClass}`} style={{ width: `${pct}%` }} />
          </div>
        </div>

        <p className="readiness-dossier-msg">{statusMsg}</p>

        {missingItems.length > 0 ? (
          <div className="readiness-missing-block">
            <span className="dossier-kicker">Open Items Before ETA ({missingItems.length})</span>
            <ul className="readiness-missing-list">
              {missingItems.map((m) => (
                <li key={m.id}>{m.label}</li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="readiness-all-clear">
            <Check size={16} aria-hidden="true" />
            <span>Ready for HS-code verification and pre-arrival ICUMS review.</span>
          </div>
        )}

        <div className="ledger-actions" style={{ marginTop: 22 }}>
          <button
            type="button"
            className="btn btn-amber"
            style={{ width: '100%' }}
            onClick={onBookCheck}
          >
            Send Draft Papers for Review <ArrowRight size={16} />
          </button>
        </div>
      </aside>
    </div>
  );
}

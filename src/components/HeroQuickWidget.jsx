import React, { useState } from 'react';
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';

const QUICK_SERVICES = [
  { id: 'customs', label: 'Customs Clearance (Tema / KIA)' },
  { id: 'freight', label: 'Freight Forwarding & Haulage' },
  { id: 'warehousing', label: 'Warehousing & SME Fulfilment' },
  { id: 'fleet', label: 'KIA Transfers & Corporate Fleet' },
  { id: 'consulting', label: 'Landed-Cost & Supply Chain Advice' },
];

const QUICK_CORRIDORS = [
  'China / UK / US / UAE → Tema Port',
  'Air Freight → Kotoka Airport (KIA)',
  'Tema Port → Accra / Spintex',
  'Accra / Tema → Kumasi / Takoradi / Tamale',
  'Greater Accra Same-Day Courier',
  'KIA Executive Pickup / Field Trip',
];

export function HeroQuickWidget({ onStartQuote }) {
  const [service, setService] = useState('customs');
  const [corridor, setCorridor] = useState(QUICK_CORRIDORS[0]);

  const activeLabel = QUICK_SERVICES.find((s) => s.id === service)?.label || service;
  const waHref = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello Portiva Logistics Consult,\nI need an itemised quote for:\n• Service: ${activeLabel}\n• Route / Corridor: ${corridor}`
  )}`;

  return (
    <aside className="hero-glass-card" aria-label="30-Second Quote Launcher">
      <div className="hero-glass-top">
        <span className="hero-glass-pill">
          <Sparkles size={13} aria-hidden="true" /> 30-SECOND QUOTE LAUNCHER
        </span>
        <span className="hero-glass-dot-status">
          <span className="pulse-green" aria-hidden="true" /> Accra Desk
        </span>
      </div>

      <h2 className="hero-glass-title">What are you moving?</h2>
      <p className="hero-glass-sub">
        Duties, port charges, and Portiva’s fee are always quoted on separate lines.
      </p>

      <div className="hero-glass-field">
        <label htmlFor="hq-service">Service needed</label>
        <select id="hq-service" value={service} onChange={(e) => setService(e.target.value)}>
          {QUICK_SERVICES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      <div className="hero-glass-field">
        <label htmlFor="hq-corridor">Route or gateway</label>
        <select id="hq-corridor" value={corridor} onChange={(e) => setCorridor(e.target.value)}>
          {QUICK_CORRIDORS.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="hero-glass-actions">
        <button
          type="button"
          className="btn btn-amber"
          style={{ width: '100%' }}
          onClick={() => onStartQuote(service)}
        >
          Build Itemised Quote <ArrowRight size={16} />
        </button>
        <a
          href={waHref}
          target="_blank"
          rel="noreferrer"
          className="btn btn-glass-wa"
          style={{ width: '100%' }}
        >
          <MessageCircle size={16} /> Send Straight to WhatsApp
        </a>
      </div>
    </aside>
  );
}

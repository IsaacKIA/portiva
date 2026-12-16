import React, { useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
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

export function HeroCommandBar({ onStartQuote }) {
  const [service, setService] = useState('customs');
  const [corridor, setCorridor] = useState(QUICK_CORRIDORS[0]);

  const activeLabel = QUICK_SERVICES.find((s) => s.id === service)?.label || service;
  const waHref = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello Portiva Logistics Consult,\nI need an itemised quote for:\n• Service: ${activeLabel}\n• Route / Corridor: ${corridor}`
  )}`;

  return (
    <div className="hero-command-bar" role="region" aria-label="30-Second Quote Launcher">
      <div className="cmd-cell">
        <label htmlFor="cmd-service" className="cmd-label">
          01 / SERVICE
        </label>
        <select
          id="cmd-service"
          className="cmd-select"
          value={service}
          onChange={(e) => setService(e.target.value)}
        >
          {QUICK_SERVICES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      <div className="cmd-cell">
        <label htmlFor="cmd-corridor" className="cmd-label">
          02 / CORRIDOR OR GATEWAY
        </label>
        <select
          id="cmd-corridor"
          className="cmd-select"
          value={corridor}
          onChange={(e) => setCorridor(e.target.value)}
        >
          {QUICK_CORRIDORS.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="cmd-actions">
        <button
          type="button"
          className="btn btn-amber cmd-cta"
          onClick={() => onStartQuote(service)}
        >
          Build Itemised Quote <ArrowRight size={16} />
        </button>
        <a
          href={waHref}
          target="_blank"
          rel="noreferrer"
          className="cmd-wa-btn"
          aria-label="Send route request directly on WhatsApp"
          title="Send straight to WhatsApp"
        >
          <MessageCircle size={18} aria-hidden="true" />
          <span className="cmd-wa-text">WhatsApp</span>
        </a>
      </div>
    </div>
  );
}

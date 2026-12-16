import React, { useState } from 'react';
import { ArrowRight, Mail, MessageCircle } from 'lucide-react';
import { buildDirectMessageHref, hasLiveWhatsApp } from '../data/content';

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
  const directHref = buildDirectMessageHref(
    `Hello Portiva Logistics Consult,\nI need an itemised quote for:\n• Service: ${activeLabel}\n• Route / Corridor: ${corridor}`,
    `Quote Enquiry: ${activeLabel}`
  );
  const isWa = hasLiveWhatsApp();

  return (
    <div className="hero-command-bar" role="region" aria-label="Quick Quote Launcher">
      <div className="cmd-cell">
        <label htmlFor="cmd-service" className="cmd-label">
          Service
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
          Route or gateway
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
          Request Itemised Quote <ArrowRight size={16} />
        </button>
        <a
          href={directHref}
          target={isWa ? '_blank' : undefined}
          rel={isWa ? 'noreferrer' : undefined}
          className="cmd-wa-btn"
          title={isWa ? 'Send straight to WhatsApp' : 'Email brief directly to Accra Desk'}
        >
          {isWa ? <MessageCircle size={17} aria-hidden="true" /> : <Mail size={17} aria-hidden="true" />}
          <span className="cmd-wa-text">{isWa ? 'WhatsApp' : 'Email Desk'}</span>
        </a>
      </div>
    </div>
  );
}

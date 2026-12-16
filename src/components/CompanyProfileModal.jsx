import React from 'react';
import { Printer, X } from 'lucide-react';
import {
  COMPANY_INFO,
  SERVICES,
  PRINCIPLES,
  PROCESS_STEPS,
  CLIENT_SECTORS,
  ENGAGEMENT_MODELS,
} from '../data/content';
import { PortivaMark } from './Logo';

export function CompanyProfileModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Portiva Company Profile"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="profile-modal profile-print-root">
        <div className="profile-modal-bar no-print">
          <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>
            Portiva Logistics Consult — Client Company Profile (Print / Save PDF)
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button type="button" className="btn btn-amber btn-sm" onClick={() => window.print()}>
              <Printer size={15} /> Print / Save PDF
            </button>
            <button type="button" className="btn btn-outline-light btn-sm" onClick={onClose} aria-label="Close">
              <X size={16} /> Close
            </button>
          </div>
        </div>

        <div className="profile-doc">
          <div className="profile-doc-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
              <PortivaMark size={44} />
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', fontWeight: 700, color: 'var(--navy-900)', lineHeight: 1.1 }}>
                  PORTIVA LOGISTICS CONSULT
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--amber-600)', marginTop: 4 }}>
                  FREIGHT | CUSTOMS | WAREHOUSING | HAULAGE | FLEET MANAGEMENT
                </div>
              </div>
            </div>
            <p style={{ fontWeight: 600, color: 'var(--navy-900)', margin: '8px 0 12px' }}>
              {COMPANY_INFO.tagline}
            </p>
            <div style={{ fontSize: '0.84rem', color: 'var(--ink-500)', display: 'flex', flexWrap: 'wrap', gap: '8px 20px' }}>
              <span>Head Office: {COMPANY_INFO.address} ({COMPANY_INFO.digitalAddress})</span>
              <span>Tel / WhatsApp: {COMPANY_INFO.phoneDisplay}</span>
              <span>Email: {COMPANY_INFO.email}</span>
              <span>ORC: {COMPANY_INFO.orcNumber}</span>
              <span>GRA TIN: {COMPANY_INFO.graTin}</span>
            </div>
          </div>

          <h2>1. Who We Are</h2>
          <p>
            Portiva Logistics Consult is an Accra-based logistics and supply chain management firm built for
            businesses, institutions, and individuals who want their goods and transport handled properly —
            without chasing updates or absorbing avoidable delays. Working across Greater Accra, Tema Port,
            Kotoka International Airport (KIA), and major trade routes nationwide, we bring freight forwarding,
            customs clearance assistance, warehousing, haulage, courier delivery, and corporate fleet management
            under one accountable roof.
          </p>

          <h2>2. Vision & Mission</h2>
          <p>
            <strong>Vision:</strong> To be the logistics firm Ghanaian businesses, importers, and institutions call
            first when a shipment, warehouse operation, or corporate trip simply has to go right — across Ghana
            and the wider West African trade corridor.
          </p>
          <p>
            <strong>Mission:</strong> To take the guesswork, delays, and hidden costs out of cargo movement and
            corporate transport through early preparation, clear pricing, and steady follow-through.
          </p>

          <h2>3. How We Work</h2>
          <ul>
            {PRINCIPLES.map((item) => (
              <li key={item.title} style={{ marginBottom: 6 }}>
                <strong>{item.title}:</strong> {item.body}
              </li>
            ))}
          </ul>

          <h2>4. Our Five Service Areas</h2>
          {SERVICES.map((svc) => (
            <div key={svc.id} style={{ marginBottom: 14 }}>
              <p style={{ marginBottom: 4 }}>
                <strong>
                  {svc.code}. {svc.title}
                </strong>
              </p>
              <ul style={{ marginTop: 4 }}>
                {svc.deliverables.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          ))}

          <h2>5. How Every Assignment Runs</h2>
          <ol>
            {PROCESS_STEPS.map((st) => (
              <li key={st.step} style={{ marginBottom: 6 }}>
                <strong>{st.title}:</strong> {st.detail}
              </li>
            ))}
          </ol>

          <h2>6. Clients & Engagement Options</h2>
          <p>
            <strong>Who we serve:</strong> {CLIENT_SECTORS.join(' • ')}.
          </p>
          <ul>
            {ENGAGEMENT_MODELS.map((m) => (
              <li key={m.name} style={{ marginBottom: 5 }}>
                <strong>{m.name}:</strong> {m.bestFor} {m.detail}
              </li>
            ))}
          </ul>

          <h2>7. Compliance & Standards</h2>
          <p>
            Portiva Logistics Consult operates in strict compliance with Ghana’s Office of the Registrar of
            Companies (ORC), Ghana Revenue Authority (GRA) tax and ICUMS customs protocols, and Ghana Shippers’
            Authority guidelines. Where specialised regulatory licensing is required — such as customs house
            agency or heavy haulage — Portiva works strictly through appropriately licensed and authorised service
            providers while maintaining direct accountability to you.
          </p>

          <h2>8. Contact Information</h2>
          <p>
            {COMPANY_INFO.address} • Digital Address: {COMPANY_INFO.digitalAddress}
            <br />
            Telephone / WhatsApp: {COMPANY_INFO.phoneDisplay} • Email: {COMPANY_INFO.email} • Web:{' '}
            {COMPANY_INFO.website}
            <br />
            {COMPANY_INFO.hoursWeekday} | {COMPANY_INFO.hoursSaturday}
          </p>
        </div>
      </div>
    </div>
  );
}

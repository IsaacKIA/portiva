import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  RotateCcw,
} from 'lucide-react';
import { COMPANY_INFO, buildDirectMessageHref, hasLiveWhatsApp } from '../data/content';

const TOPICS = [
  'General Logistics Enquiry',
  'Pre-Arrival Document Review (Tema / KIA)',
  'Corporate, NGO or Institutional Account',
  'Warehousing & Monthly Fulfilment',
  'Vendor / Partner Onboarding',
];

export function DirectContactSection({ onOpenProfile, onGoQuote }) {
  const [sent, setSent] = useState(false);
  const [fields, setFields] = useState({
    name: '',
    organisation: '',
    contact: '',
    topic: TOPICS[0],
    message: '',
  });

  const update = (key) => (e) => setFields((p) => ({ ...p, [key]: e.target.value }));

  const isWa = hasLiveWhatsApp();
  const subject = `${fields.topic} — ${fields.organisation.trim() || fields.name.trim() || 'Accra Desk Enquiry'}`;
  const body = [
    `Topic: ${fields.topic}`,
    `Name: ${fields.name.trim()}`,
    fields.organisation.trim() ? `Organisation: ${fields.organisation.trim()}` : null,
    `Reply Contact: ${fields.contact.trim()}`,
    '',
    fields.message.trim(),
  ]
    .filter((l) => l !== null)
    .join('\n');

  const mailtoUrl = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;

  const gmailWebUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    COMPANY_INFO.email
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    if (isWa) {
      window.open(buildDirectMessageHref(body, subject), '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = mailtoUrl;
    }
  };

  return (
    <div className="contact-direct-grid">
      {/* Left: Streamlined Direct Message Form (distinct from the 5-tab Quote Builder) */}
      <div className="card quote-intake-card">
        {sent ? (
          <div className="quote-confirm-panel">
            <div className="quote-confirm-badge">
              <CheckCircle2 size={17} aria-hidden="true" />
              <span>Message Addressed to Accra Desk</span>
            </div>
            <h2>Complete sending in your mail client.</h2>
            <p>
              Your message to <strong>{COMPANY_INFO.email}</strong> is ready. If your browser did
              not open an email window automatically, choose either option below.
            </p>
            <div className="quote-confirm-actions">
              <a href={mailtoUrl} className="btn btn-primary">
                <Mail size={16} aria-hidden="true" /> Open Default Mail App
              </a>
              <a href={gmailWebUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
                Open in Gmail Web <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
            <div className="quote-confirm-foot">
              <button type="button" className="text-link-btn" onClick={() => setSent(false)}>
                <RotateCcw size={14} aria-hidden="true" /> Edit message
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="eyebrow" style={{ marginBottom: 6 }}>
              Direct Desk Message
            </div>
            <h2 className="section-h2" style={{ marginTop: 0, marginBottom: 8, fontSize: '1.65rem' }}>
              Write to an Accra coordinator.
            </h2>
            <p style={{ color: 'var(--ink-700)', fontSize: '0.93rem', margin: '0 0 22px' }}>
              For corporate account onboarding, partner enquiries, or general questions. Need a
              structured shipment price?{' '}
              <button
                type="button"
                className="inline-underline-btn"
                onClick={onGoQuote}
              >
                Use the Quote Desk →
              </button>
            </p>

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="dc-name">Your Name *</label>
                <input
                  id="dc-name"
                  type="text"
                  required
                  placeholder="Ama Boateng"
                  value={fields.name}
                  onChange={update('name')}
                />
              </div>

              <div className="form-group">
                <label htmlFor="dc-org">Company or Institution</label>
                <input
                  id="dc-org"
                  type="text"
                  placeholder="Organisation (optional)"
                  value={fields.organisation}
                  onChange={update('organisation')}
                />
              </div>

              <div className="form-group">
                <label htmlFor="dc-contact">Email or Telephone *</label>
                <input
                  id="dc-contact"
                  type="text"
                  required
                  placeholder="name@company.com or 024 XXX XXXX"
                  value={fields.contact}
                  onChange={update('contact')}
                />
              </div>

              <div className="form-group">
                <label htmlFor="dc-topic">Subject</label>
                <select id="dc-topic" value={fields.topic} onChange={update('topic')}>
                  {TOPICS.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div className="form-group full">
                <label htmlFor="dc-msg">How can we assist? *</label>
                <textarea
                  id="dc-msg"
                  rows="4"
                  required
                  placeholder="Share your question, route, project timeline, or vendor onboarding requirements..."
                  value={fields.message}
                  onChange={update('message')}
                />
              </div>
            </div>

            <div className="quote-submit-bar">
              <button type="submit" className="btn btn-primary">
                Send Message <ArrowRight size={15} aria-hidden="true" />
              </button>
              <span className="quote-submit-note">
                Direct reply during Accra business hours.
              </span>
            </div>
          </form>
        )}
      </div>

      {/* Right: Operational Gateways, Hours & Procurement Pack */}
      <aside className="quote-desk-dossier" aria-label="Accra operational coverage and hours">
        <div className="dossier-block">
          <div className="dossier-kicker">Active Gateways &amp; Corridors</div>
          <dl className="dossier-spec-table">
            <div className="dossier-spec-row">
              <dt>Sea Freight</dt>
              <dd>Tema Port (FCL &amp; LCL)</dd>
            </div>
            <div className="dossier-spec-row">
              <dt>Air Cargo &amp; VIP</dt>
              <dd>Kotoka International Airport (KIA)</dd>
            </div>
            <div className="dossier-spec-row">
              <dt>Storage &amp; Metro</dt>
              <dd>Spintex – Tema Motorway Corridor</dd>
            </div>
            <div className="dossier-spec-row">
              <dt>Regional Trunk</dt>
              <dd>Kumasi (N6) • Takoradi (N1) • Tamale (N10)</dd>
            </div>
          </dl>
        </div>

        <div className="dossier-divider" />

        <div className="dossier-block">
          <div className="dossier-kicker">Operating Hours (GMT)</div>
          <div className="contact-hours-stack">
            <div>
              <strong>Monday – Friday:</strong> 8:00 AM – 5:30 PM
            </div>
            <div>
              <strong>Saturday:</strong> 9:00 AM – 2:00 PM
            </div>
            <p>{COMPANY_INFO.hoursNote}</p>
          </div>
        </div>

        <div className="dossier-divider" />

        <div className="dossier-block">
          <div className="dossier-kicker">Procurement &amp; Vendor Registration</div>
          <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.78)', margin: '0 0 14px' }}>
            Need our company overview for internal procurement or vendor onboarding? Download or
            print our corporate profile directly.
          </p>
          <button
            type="button"
            className="btn btn-outline-light btn-sm"
            style={{ alignSelf: 'flex-start' }}
            onClick={onOpenProfile}
          >
            <FileText size={15} aria-hidden="true" /> Company Profile (PDF)
          </button>
        </div>

        <div className="dossier-footer">
          <div className="dossier-hours">
            <MapPin size={14} aria-hidden="true" />
            <span>{COMPANY_INFO.address}</span>
          </div>
          <a href={`mailto:${COMPANY_INFO.email}`} className="dossier-direct-mail">
            {COMPANY_INFO.email}
          </a>
        </div>
      </aside>
    </div>
  );
}

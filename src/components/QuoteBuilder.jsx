import React, { useState, useEffect } from 'react';
import { Check, Copy, MessageCircle, Mail, ArrowRight } from 'lucide-react';
import { COMPANY_INFO, buildDirectMessageHref, hasLiveWhatsApp } from '../data/content';

const QUOTE_TYPES = [
  { id: 'freight', label: 'Freight & Haulage' },
  { id: 'customs', label: 'Customs Clearance' },
  { id: 'warehousing', label: 'Warehousing & Fulfilment' },
  { id: 'fleet', label: 'Corporate Fleet & Travel' },
  { id: 'consulting', label: 'Supply Chain Consulting' },
];

function generateRef() {
  const random = Math.floor(1000 + Math.random() * 9000);
  return `PTV-Q-${random}`;
}

export function QuoteBuilder({ initialType = 'freight' }) {
  const [serviceType, setServiceType] = useState(initialType || 'freight');
  const [copied, setCopied] = useState(false);
  const [submittedRef, setSubmittedRef] = useState(null);

  const [form, setForm] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    // Freight & Customs
    cargoMode: 'Sea Freight — LCL / Shared Container',
    entryPoint: 'Tema Port',
    origin: '',
    cargoDescription: '',
    docsReady: 'Yes — Invoice & Packing List ready',
    // Haulage / Courier
    pickupLocation: '',
    dropoffLocation: '',
    targetDate: '',
    // Warehousing
    storageType: 'Short-term commercial storage',
    storageVolume: '',
    storageDuration: '1 – 3 months',
    // Fleet
    fleetService: 'KIA Airport Pickup / Drop-off',
    vehiclePref: 'Executive Saloon',
    routeOrPassengers: '',
    // Consulting
    consultingFocus: 'Pre-import landed-cost estimate',
    notes: '',
  });

  useEffect(() => {
    if (initialType) {
      setServiceType(initialType);
      setSubmittedRef(null);
    }
  }, [initialType]);

  const update = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const buildSummaryText = (refCode) => {
    const activeLabel = QUOTE_TYPES.find((t) => t.id === serviceType)?.label || serviceType;
    const lines = [
      `PORTIVA LOGISTICS CONSULT — QUOTE REQUEST (${refCode})`,
      `Service: ${activeLabel}`,
      `Client: ${form.name || '[Name]'}${form.company ? ` (${form.company})` : ''}`,
      `Phone / WhatsApp: ${form.phone || '[Phone]'}`,
    ];
    if (form.email) lines.push(`Email: ${form.email}`);
    lines.push('---');

    if (serviceType === 'freight') {
      lines.push(`Mode / Job: ${form.cargoMode}`);
      lines.push(`Entry / Route: ${form.entryPoint}`);
      if (form.origin) lines.push(`Origin / Pickup: ${form.origin}`);
      if (form.dropoffLocation) lines.push(`Destination: ${form.dropoffLocation}`);
      if (form.cargoDescription) lines.push(`Cargo / Weight: ${form.cargoDescription}`);
      if (form.targetDate) lines.push(`Target Date: ${form.targetDate}`);
    } else if (serviceType === 'customs') {
      lines.push(`Entry Point: ${form.entryPoint}`);
      lines.push(`Shipment Type: ${form.cargoMode}`);
      if (form.origin) lines.push(`Country of Origin: ${form.origin}`);
      lines.push(`Documents Ready: ${form.docsReady}`);
      if (form.cargoDescription) lines.push(`Goods Description: ${form.cargoDescription}`);
    } else if (serviceType === 'warehousing') {
      lines.push(`Need: ${form.storageType}`);
      if (form.storageVolume) lines.push(`Estimated Volume / Pallets: ${form.storageVolume}`);
      lines.push(`Estimated Duration: ${form.storageDuration}`);
      if (form.cargoDescription) lines.push(`Goods Type: ${form.cargoDescription}`);
    } else if (serviceType === 'fleet') {
      lines.push(`Transport Type: ${form.fleetService}`);
      lines.push(`Vehicle Preference: ${form.vehiclePref}`);
      if (form.routeOrPassengers) lines.push(`Route / Passengers: ${form.routeOrPassengers}`);
      if (form.targetDate) lines.push(`Date(s): ${form.targetDate}`);
    } else if (serviceType === 'consulting') {
      lines.push(`Focus Area: ${form.consultingFocus}`);
    }

    if (form.notes) {
      lines.push(`Additional Notes: ${form.notes}`);
    }

    return lines.join('\n');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const ref = generateRef();
    setSubmittedRef(ref);
  };

  const summaryText = buildSummaryText(submittedRef || 'DRAFT');
  const isWa = hasLiveWhatsApp();
  const directUrl = buildDirectMessageHref(
    summaryText,
    `Quote Request ${submittedRef || ''} — Portiva Logistics Consult`
  );
  const mailtoUrl = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    `Quote Request ${submittedRef || ''} — Portiva Logistics Consult`
  )}&body=${encodeURIComponent(summaryText)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <div className="quote-layout">
      <div className="card">
        <div className="card-tag">STEP 1 — PICK WHAT YOU NEED</div>
        <div className="quote-tabs" role="tablist" aria-label="Service type">
          {QUOTE_TYPES.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={serviceType === t.id}
              className={`quote-tab ${serviceType === t.id ? 'active' : ''}`}
              onClick={() => {
                setServiceType(t.id);
                setSubmittedRef(null);
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="q-name">Your Name *</label>
              <input
                id="q-name"
                type="text"
                required
                placeholder="e.g., Kwame Mensah"
                value={form.name}
                onChange={update('name')}
              />
            </div>

            <div className="form-group">
              <label htmlFor="q-company">Company / Organisation (optional)</label>
              <input
                id="q-company"
                type="text"
                placeholder="e.g., Mensah Trading Ltd."
                value={form.company}
                onChange={update('company')}
              />
            </div>

            <div className="form-group">
              <label htmlFor="q-phone">Phone / WhatsApp *</label>
              <input
                id="q-phone"
                type="tel"
                required
                placeholder="e.g., 024 XXX XXXX"
                value={form.phone}
                onChange={update('phone')}
              />
            </div>

            <div className="form-group">
              <label htmlFor="q-email">Email (for itemised PDF quote)</label>
              <input
                id="q-email"
                type="email"
                placeholder="name@company.com"
                value={form.email}
                onChange={update('email')}
              />
            </div>

            {serviceType === 'freight' && (
              <>
                <div className="form-group">
                  <label htmlFor="q-mode">Shipment or Delivery Type</label>
                  <select id="q-mode" value={form.cargoMode} onChange={update('cargoMode')}>
                    <option>Sea Freight — FCL (20ft / 40ft Container)</option>
                    <option>Sea Freight — LCL / Shared Container</option>
                    <option>Air Freight (into KIA)</option>
                    <option>Container / Truck Haulage (Tema / Nationwide)</option>
                    <option>Accra / Tema Same-Day Courier</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="q-entry">Port or Corridor</label>
                  <select id="q-entry" value={form.entryPoint} onChange={update('entryPoint')}>
                    <option>Tema Port</option>
                    <option>Kotoka International Airport (KIA)</option>
                    <option>Greater Accra / Tema Local</option>
                    <option>Accra / Tema → Kumasi / Takoradi / Tamale</option>
                    <option>Export out of Ghana</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="q-origin">Origin City / Country or Pickup Area</label>
                  <input
                    id="q-origin"
                    type="text"
                    placeholder="e.g., Guangzhou, China or Spintex, Accra"
                    value={form.origin}
                    onChange={update('origin')}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="q-dropoff">Delivery Destination in Ghana</label>
                  <input
                    id="q-dropoff"
                    type="text"
                    placeholder="e.g., East Legon, Accra or Adum, Kumasi"
                    value={form.dropoffLocation}
                    onChange={update('dropoffLocation')}
                  />
                </div>
                <div className="form-group full">
                  <label htmlFor="q-cargo">What are you moving? (Cargo, cartons/pallets, approx. weight)</label>
                  <input
                    id="q-cargo"
                    type="text"
                    placeholder="e.g., 18 cartons of solar inverters, approx. 420 kg"
                    value={form.cargoDescription}
                    onChange={update('cargoDescription')}
                  />
                </div>
              </>
            )}

            {serviceType === 'customs' && (
              <>
                <div className="form-group">
                  <label htmlFor="c-entry">Port of Entry / Exit</label>
                  <select id="c-entry" value={form.entryPoint} onChange={update('entryPoint')}>
                    <option>Tema Port</option>
                    <option>Kotoka International Airport (KIA)</option>
                    <option>Land Border (Aflao / Elubo / Paga)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="c-docs">Are your shipping documents ready?</label>
                  <select id="c-docs" value={form.docsReady} onChange={update('docsReady')}>
                    <option>Yes — Invoice & Packing List ready</option>
                    <option>Draft Bill of Lading / AWB ready for pre-check</option>
                    <option>Cargo already arrived / urgent clearance</option>
                    <option>Not yet — planning ahead before ordering</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="c-origin">Supplier Country</label>
                  <input
                    id="c-origin"
                    type="text"
                    placeholder="e.g., China, UAE, UK, USA, Germany"
                    value={form.origin}
                    onChange={update('origin')}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="c-type">Shipment Size</label>
                  <select id="c-type" value={form.cargoMode} onChange={update('cargoMode')}>
                    <option>20ft Container</option>
                    <option>40ft Container</option>
                    <option>Shared / LCL Groupage</option>
                    <option>Air Cargo Consignment</option>
                    <option>Vehicle Import</option>
                  </select>
                </div>
                <div className="form-group full">
                  <label htmlFor="c-cargo">Brief Description of Goods & ETA</label>
                  <input
                    id="c-cargo"
                    type="text"
                    placeholder="e.g., Commercial kitchen equipment, arriving Tema in 10 days"
                    value={form.cargoDescription}
                    onChange={update('cargoDescription')}
                  />
                </div>
              </>
            )}

            {serviceType === 'warehousing' && (
              <>
                <div className="form-group">
                  <label htmlFor="w-type">Storage / Handling Need</label>
                  <select id="w-type" value={form.storageType} onChange={update('storageType')}>
                    <option>Short-term commercial storage</option>
                    <option>Monthly SME / E-commerce order fulfilment</option>
                    <option>Protective packaging, crating & labelling</option>
                    <option>Container devanning, sorting & redistribution</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="w-duration">Expected Duration</label>
                  <select id="w-duration" value={form.storageDuration} onChange={update('storageDuration')}>
                    <option>Under 1 month</option>
                    <option>1 – 3 months</option>
                    <option>3 – 12 months</option>
                    <option>Ongoing monthly account</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="w-vol">Estimated Volume (pallets, cartons, or sqm)</label>
                  <input
                    id="w-vol"
                    type="text"
                    placeholder="e.g., 12 pallets or ~150 medium cartons"
                    value={form.storageVolume}
                    onChange={update('storageVolume')}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="w-goods">Type of Stock</label>
                  <input
                    id="w-goods"
                    type="text"
                    placeholder="e.g., Packaged cosmetics, electronics, spare parts"
                    value={form.cargoDescription}
                    onChange={update('cargoDescription')}
                  />
                </div>
              </>
            )}

            {serviceType === 'fleet' && (
              <>
                <div className="form-group">
                  <label htmlFor="f-service">Transport or Fleet Need</label>
                  <select id="f-service" value={form.fleetService} onChange={update('fleetService')}>
                    <option>KIA Airport Pickup / Drop-off</option>
                    <option>Accra Corporate / Executive Daily Run</option>
                    <option>Upcountry Project / NGO Field Travel</option>
                    <option>Conference / Event Transport Coordination</option>
                    <option>Ongoing Company Fleet Management</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="f-veh">Vehicle Preference</label>
                  <select id="f-veh" value={form.vehiclePref} onChange={update('vehiclePref')}>
                    <option>Executive Saloon</option>
                    <option>4x4 SUV / Land Cruiser</option>
                    <option>Pickup Truck (Field / Site)</option>
                    <option>Executive Van / Minibus</option>
                    <option>Managing Our Existing Company Fleet</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="f-route">Route & Passenger Count</label>
                  <input
                    id="f-route"
                    type="text"
                    placeholder="e.g., KIA to Airport Residential, 2 executives"
                    value={form.routeOrPassengers}
                    onChange={update('routeOrPassengers')}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="f-date">Target Date(s)</label>
                  <input
                    id="f-date"
                    type="text"
                    placeholder="e.g., 18–21 May"
                    value={form.targetDate}
                    onChange={update('targetDate')}
                  />
                </div>
              </>
            )}

            {serviceType === 'consulting' && (
              <div className="form-group full">
                <label htmlFor="co-focus">What would you like help with?</label>
                <select id="co-focus" value={form.consultingFocus} onChange={update('consultingFocus')}>
                  <option>Pre-import landed-cost estimate (before ordering)</option>
                  <option>Supply chain & logistics cost review</option>
                  <option>SME dispatch, delivery & inventory setup</option>
                  <option>Vendor / logistics partner vetting for a new project</option>
                </select>
              </div>
            )}

            <div className="form-group full">
              <label htmlFor="q-notes">Anything else we should know? (optional)</label>
              <textarea
                id="q-notes"
                rows="3"
                placeholder="Share timelines, special handling needs, or questions you want answered..."
                value={form.notes}
                onChange={update('notes')}
              />
            </div>
          </div>

          <div style={{ marginTop: 22, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
            <button type="submit" className="btn btn-amber">
              Build My Quote Summary <ArrowRight size={16} />
            </button>
            <span style={{ fontSize: '0.84rem', color: 'var(--ink-500)' }}>
              No commitment. Statutory fees and Portiva’s fee are always quoted separately.
            </span>
          </div>
        </form>
      </div>

      {/* Right Column: Live Summary & Instant Handoff */}
      <div className="summary-box">
        <div className="eyebrow" style={{ color: '#f3b559' }}>
          {submittedRef ? `READY TO SEND • ${submittedRef}` : 'LIVE QUOTE SUMMARY'}
        </div>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', margin: '10px 0 8px' }}>
          {submittedRef ? 'Your request is formatted and ready.' : 'Send cleanly in one tap.'}
        </h3>
        <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.78)', margin: 0 }}>
          {submittedRef
            ? 'Send this structured brief straight to our Accra coordinator on WhatsApp or by email for a fast, itemised reply.'
            : 'Fill in the details on the left and we will format a clean brief you can send via WhatsApp or email without typing it twice.'}
        </p>

        <pre className="summary-pre">{summaryText}</pre>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {isWa && (
            <a href={directUrl} target="_blank" rel="noreferrer" className="btn btn-whatsapp">
              <MessageCircle size={17} /> Send Summary on WhatsApp
            </a>
          )}
          <a href={mailtoUrl} className={`btn ${isWa ? 'btn-outline-light' : 'btn-amber'}`}>
            <Mail size={16} /> {isWa ? 'Open in Email' : 'Email Brief to Accra Desk'}
          </a>
          <button type="button" onClick={handleCopy} className="btn btn-outline-light btn-sm">
            {copied ? <Check size={15} /> : <Copy size={15} />}
            {copied ? 'Copied to Clipboard' : 'Copy Formatted Brief (WhatsApp / Email)'}
          </button>
        </div>

        <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.6)', marginTop: 18, marginBottom: 0 }}>
          Tip: If you have a Commercial Invoice, Packing List, or draft Bill of Lading, attach it right inside the WhatsApp chat or email so we can run a pre-arrival check immediately.
        </p>
      </div>
    </div>
  );
}

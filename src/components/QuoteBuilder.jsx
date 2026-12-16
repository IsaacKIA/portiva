import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Mail,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import { COMPANY_INFO, buildDirectMessageHref, hasLiveWhatsApp } from '../data/content';

const QUOTE_TYPES = [
  {
    id: 'freight',
    label: 'Freight & Haulage',
    docsHint: [
      'Commercial Invoice & Packing List (if importing)',
      'Pickup & offloading town or landmark in Ghana',
      'Approximate weight, carton count, or container size',
    ],
  },
  {
    id: 'customs',
    label: 'Customs Clearance',
    docsHint: [
      'Draft or final Bill of Lading / Air Waybill',
      'Supplier Commercial Invoice with exact item descriptions',
      'Packing List showing gross weight, net weight & cartons',
    ],
  },
  {
    id: 'warehousing',
    label: 'Warehousing & Fulfilment',
    docsHint: [
      'Estimated pallet count, carton count, or floor space',
      'Expected receiving date & storage duration',
      'Special handling needs (crating, labelling, daily dispatch)',
    ],
  },
  {
    id: 'fleet',
    label: 'Corporate Fleet & Travel',
    docsHint: [
      'Airline & flight number (for KIA airport pickups)',
      'Passenger count & preferred vehicle class',
      'Itinerary dates & regional stops (Accra, Kumasi, Takoradi, Tamale)',
    ],
  },
  {
    id: 'consulting',
    label: 'Supply Chain Consulting',
    docsHint: [
      'Supplier proforma invoice (for pre-import landed-cost modelling)',
      'Product description or HS code if already known',
      'Target port of entry & monthly shipment volume',
    ],
  },
];

function generateRef() {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `PTV-${num}`;
}

export function QuoteBuilder({ initialType = 'freight' }) {
  const [serviceType, setServiceType] = useState(initialType || 'freight');
  const [submittedRef, setSubmittedRef] = useState(null);

  const [form, setForm] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    cargoMode: 'Sea Freight — FCL (20ft / 40ft Container)',
    entryPoint: 'Tema Port',
    origin: '',
    cargoDescription: '',
    docsReady: 'Yes — Invoice & Packing List ready',
    dropoffLocation: '',
    targetDate: '',
    storageType: 'Short-term commercial storage',
    storageVolume: '',
    storageDuration: '1 – 3 months',
    fleetService: 'KIA Airport Pickup / Drop-off',
    vehiclePref: 'Executive Saloon',
    routeOrPassengers: '',
    consultingFocus: 'Pre-import landed-cost estimate (before ordering)',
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

  const activeServiceObj = QUOTE_TYPES.find((t) => t.id === serviceType) || QUOTE_TYPES[0];

  // Clean structured rows for the right-hand Specification Dossier (never shows [Brackets] or empty placeholders)
  const specRows = [{ label: 'Service Division', value: activeServiceObj.label }];

  if (serviceType === 'freight') {
    specRows.push({ label: 'Mode', value: form.cargoMode });
    specRows.push({ label: 'Gateway / Corridor', value: form.entryPoint });
    if (form.origin.trim()) specRows.push({ label: 'Origin / Pickup', value: form.origin.trim() });
    if (form.dropoffLocation.trim())
      specRows.push({ label: 'Delivery Point', value: form.dropoffLocation.trim() });
    if (form.cargoDescription.trim())
      specRows.push({ label: 'Cargo Summary', value: form.cargoDescription.trim() });
  } else if (serviceType === 'customs') {
    specRows.push({ label: 'Port of Entry', value: form.entryPoint });
    specRows.push({ label: 'Consignment Size', value: form.cargoMode });
    specRows.push({ label: 'Paperwork Status', value: form.docsReady });
    if (form.origin.trim()) specRows.push({ label: 'Supplier Country', value: form.origin.trim() });
    if (form.cargoDescription.trim())
      specRows.push({ label: 'Goods & ETA', value: form.cargoDescription.trim() });
  } else if (serviceType === 'warehousing') {
    specRows.push({ label: 'Facility Need', value: form.storageType });
    specRows.push({ label: 'Duration', value: form.storageDuration });
    if (form.storageVolume.trim())
      specRows.push({ label: 'Estimated Volume', value: form.storageVolume.trim() });
    if (form.cargoDescription.trim())
      specRows.push({ label: 'Stock Category', value: form.cargoDescription.trim() });
  } else if (serviceType === 'fleet') {
    specRows.push({ label: 'Assignment', value: form.fleetService });
    specRows.push({ label: 'Vehicle Class', value: form.vehiclePref });
    if (form.routeOrPassengers.trim())
      specRows.push({ label: 'Route & Passengers', value: form.routeOrPassengers.trim() });
    if (form.targetDate.trim())
      specRows.push({ label: 'Schedule', value: form.targetDate.trim() });
  } else if (serviceType === 'consulting') {
    specRows.push({ label: 'Advisory Scope', value: form.consultingFocus });
  }

  if (form.name.trim()) {
    specRows.push({
      label: 'Prepared For',
      value: form.company.trim() ? `${form.name.trim()} (${form.company.trim()})` : form.name.trim(),
    });
  }

  const buildEmailBody = (refCode) => {
    const lines = [
      `Reference: ${refCode}`,
      `Service: ${activeServiceObj.label}`,
      `Name: ${form.name.trim()}`,
    ];
    if (form.company.trim()) lines.push(`Company: ${form.company.trim()}`);
    lines.push(`Phone / WhatsApp: ${form.phone.trim()}`);
    if (form.email.trim()) lines.push(`Email: ${form.email.trim()}`);
    lines.push('');

    specRows.slice(1).forEach((row) => {
      if (row.label !== 'Prepared For') {
        lines.push(`${row.label}: ${row.value}`);
      }
    });

    if (form.notes.trim()) {
      lines.push('');
      lines.push(`Notes: ${form.notes.trim()}`);
    }
    return lines.join('\n');
  };

  const isWa = hasLiveWhatsApp();
  const activeRef = submittedRef || 'NEW';
  const emailSubject = `Quote Enquiry (${activeServiceObj.label}${submittedRef ? ` • ${submittedRef}` : ''}) — Portiva Logistics Consult`;
  const emailBody = buildEmailBody(activeRef);

  const mailtoUrl = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(emailBody)}`;

  const gmailWebUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    COMPANY_INFO.email
  )}&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

  const waUrl = buildDirectMessageHref(emailBody, emailSubject);

  const handleSubmit = (e) => {
    e.preventDefault();
    const ref = generateRef();
    setSubmittedRef(ref);

    const finalSubject = `Quote Enquiry (${activeServiceObj.label} • ${ref}) — Portiva Logistics Consult`;
    const finalBody = buildEmailBody(ref);

    if (isWa) {
      const targetWa = buildDirectMessageHref(finalBody, finalSubject);
      window.open(targetWa, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
        finalSubject
      )}&body=${encodeURIComponent(finalBody)}`;
    }
  };

  return (
    <div className="quote-layout">
      {/* Left Column: Corporate Intake Form */}
      <div className="card quote-intake-card">
        {submittedRef ? (
          <div className="quote-confirm-panel">
            <div className="quote-confirm-badge">
              <CheckCircle2 size={18} aria-hidden="true" />
              <span>Enquiry Prepared — Ref. {submittedRef}</span>
            </div>

            <h2>Send your enquiry to our Accra desk.</h2>
            <p>
              Your mail client has been prompted with your structured{' '}
              <strong>{activeServiceObj.label}</strong> details addressed to{' '}
              <strong>{COMPANY_INFO.email}</strong>. Attach any draft Commercial Invoice, Packing
              List, or Bill of Lading before clicking send.
            </p>

            <div className="quote-confirm-actions">
              {isWa && (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-whatsapp"
                >
                  <MessageCircle size={16} aria-hidden="true" /> Send via WhatsApp Business
                </a>
              )}
              <a href={mailtoUrl} className="btn btn-primary">
                <Mail size={16} aria-hidden="true" /> Open Default Mail App
              </a>
              <a
                href={gmailWebUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                Open in Gmail Web <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>

            <div className="quote-confirm-foot">
              <button
                type="button"
                className="text-link-btn"
                onClick={() => setSubmittedRef(null)}
              >
                <RotateCcw size={14} aria-hidden="true" /> Edit shipment or contact details
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="quote-section-header">
              <span className="quote-step-kicker">Service division</span>
              <div className="quote-tabs" role="tablist" aria-label="Service division">
                {QUOTE_TYPES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={serviceType === t.id}
                    className={`quote-tab ${serviceType === t.id ? 'active' : ''}`}
                    onClick={() => {
                      setServiceType(t.id);
                      if (t.id === 'customs' && !form.cargoMode.includes('Container')) {
                        setForm((prev) => ({ ...prev, cargoMode: '20ft Container' }));
                      }
                    }}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="quote-fieldset-title">1. Operational scope</div>
              <div className="form-grid">
                {serviceType === 'freight' && (
                  <>
                    <div className="form-group">
                      <label htmlFor="q-mode">Shipment or Haulage Mode</label>
                      <select id="q-mode" value={form.cargoMode} onChange={update('cargoMode')}>
                        <option>Sea Freight — FCL (20ft / 40ft Container)</option>
                        <option>Sea Freight — LCL / Shared Container</option>
                        <option>Air Freight (into KIA)</option>
                        <option>Container / Truck Haulage (Tema / Nationwide)</option>
                        <option>Accra / Tema Same-Day Courier</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="q-entry">Gateway or Corridor</label>
                      <select id="q-entry" value={form.entryPoint} onChange={update('entryPoint')}>
                        <option>Tema Port</option>
                        <option>Kotoka International Airport (KIA)</option>
                        <option>Greater Accra / Tema Local</option>
                        <option>Accra / Tema → Kumasi / Takoradi / Tamale</option>
                        <option>Export out of Ghana</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="q-origin">Origin Country or Pickup Area</label>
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
                      <label htmlFor="q-cargo">Cargo Description, Volume & Approximate Weight</label>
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
                      <label htmlFor="c-docs">Shipping Document Status</label>
                      <select id="c-docs" value={form.docsReady} onChange={update('docsReady')}>
                        <option>Yes — Invoice & Packing List ready</option>
                        <option>Draft Bill of Lading / AWB ready for pre-check</option>
                        <option>Cargo already arrived / urgent clearance</option>
                        <option>Planning ahead before paying supplier</option>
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
                      <label htmlFor="c-type">Consignment Size</label>
                      <select id="c-type" value={form.cargoMode} onChange={update('cargoMode')}>
                        <option>20ft Container</option>
                        <option>40ft Container</option>
                        <option>Shared / LCL Groupage</option>
                        <option>Air Cargo Consignment</option>
                        <option>Vehicle Import</option>
                      </select>
                    </div>
                    <div className="form-group full">
                      <label htmlFor="c-cargo">Goods Description & Expected Vessel / Flight ETA</label>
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
                      <label htmlFor="w-type">Storage or Handling Requirement</label>
                      <select id="w-type" value={form.storageType} onChange={update('storageType')}>
                        <option>Short-term commercial storage</option>
                        <option>Monthly SME / E-commerce order fulfilment</option>
                        <option>Protective packaging, crating & labelling</option>
                        <option>Container devanning, sorting & redistribution</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="w-duration">Expected Duration</label>
                      <select
                        id="w-duration"
                        value={form.storageDuration}
                        onChange={update('storageDuration')}
                      >
                        <option>Under 1 month</option>
                        <option>1 – 3 months</option>
                        <option>3 – 12 months</option>
                        <option>Ongoing monthly account</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="w-vol">Estimated Volume (Pallets, Cartons, or Sqm)</label>
                      <input
                        id="w-vol"
                        type="text"
                        placeholder="e.g., 12 pallets or ~150 medium cartons"
                        value={form.storageVolume}
                        onChange={update('storageVolume')}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="w-goods">Commodity / Stock Type</label>
                      <input
                        id="w-goods"
                        type="text"
                        placeholder="e.g., Packaged retail stock, electronics, spare parts"
                        value={form.cargoDescription}
                        onChange={update('cargoDescription')}
                      />
                    </div>
                  </>
                )}

                {serviceType === 'fleet' && (
                  <>
                    <div className="form-group">
                      <label htmlFor="f-service">Transport or Fleet Requirement</label>
                      <select
                        id="f-service"
                        value={form.fleetService}
                        onChange={update('fleetService')}
                      >
                        <option>KIA Airport Pickup / Drop-off</option>
                        <option>Accra Corporate / Executive Daily Run</option>
                        <option>Upcountry Project / NGO Field Travel</option>
                        <option>Conference / Delegation Transport</option>
                        <option>Ongoing Institutional Fleet Management</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="f-veh">Vehicle Class</label>
                      <select id="f-veh" value={form.vehiclePref} onChange={update('vehiclePref')}>
                        <option>Executive Saloon</option>
                        <option>4x4 SUV / Land Cruiser</option>
                        <option>Double-Cab Pickup (Field / Site)</option>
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
                      <label htmlFor="f-date">Date(s) & Flight Time (if applicable)</label>
                      <input
                        id="f-date"
                        type="text"
                        placeholder="e.g., 18–21 May, KQ 510 landing 19:40"
                        value={form.targetDate}
                        onChange={update('targetDate')}
                      />
                    </div>
                  </>
                )}

                {serviceType === 'consulting' && (
                  <div className="form-group full">
                    <label htmlFor="co-focus">Advisory Scope</label>
                    <select
                      id="co-focus"
                      value={form.consultingFocus}
                      onChange={update('consultingFocus')}
                    >
                      <option>Pre-import landed-cost estimate (before ordering)</option>
                      <option>Supply chain & logistics cost review</option>
                      <option>SME dispatch, delivery & inventory setup</option>
                      <option>Vendor / logistics partner vetting for a new project</option>
                    </select>
                  </div>
                )}

                <div className="form-group full">
                  <label htmlFor="q-notes">Additional Notes or Deadlines (optional)</label>
                  <textarea
                    id="q-notes"
                    rows="3"
                    placeholder="Share vessel ETA, free-day concerns, offloading requirements, or questions..."
                    value={form.notes}
                    onChange={update('notes')}
                  />
                </div>
              </div>

              <div className="quote-fieldset-title is-spaced">2. Your contact details</div>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="q-name">Full Name *</label>
                  <input
                    id="q-name"
                    type="text"
                    required
                    placeholder="Kwame Mensah"
                    value={form.name}
                    onChange={update('name')}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="q-company">Company or Organisation</label>
                  <input
                    id="q-company"
                    type="text"
                    placeholder="Mensah Trading Ltd."
                    value={form.company}
                    onChange={update('company')}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="q-phone">Telephone / WhatsApp *</label>
                  <input
                    id="q-phone"
                    type="tel"
                    required
                    placeholder="024 XXX XXXX"
                    value={form.phone}
                    onChange={update('phone')}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="q-email">Work Email (for written PDF quotation) *</label>
                  <input
                    id="q-email"
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={form.email}
                    onChange={update('email')}
                  />
                </div>
              </div>

              <div className="quote-submit-bar">
                <button type="submit" className="btn btn-amber">
                  {isWa ? (
                    <>
                      <MessageCircle size={16} aria-hidden="true" /> Request Itemised Quote
                    </>
                  ) : (
                    <>
                      Request Itemised Quote <ArrowRight size={16} aria-hidden="true" />
                    </>
                  )}
                </button>
                <span className="quote-submit-note">
                  Reviewed directly by an Accra coordinator. No automated spam.
                </span>
              </div>
            </form>
          </>
        )}
      </div>

      {/* Right Column: Clean Corporate Specification & Billing Dossier */}
      <aside className="quote-desk-dossier" aria-label="Quotation standards and current scope">
        <div className="dossier-block">
          <div className="dossier-kicker">Current Specification</div>
          <dl className="dossier-spec-table">
            {specRows.map((row) => (
              <div key={row.label} className="dossier-spec-row">
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="dossier-divider" />

        <div className="dossier-block">
          <div className="dossier-kicker">How Your Quote Is Structured</div>
          <h3 className="dossier-title">Every cost line separated in writing.</h3>
          <ul className="dossier-check-list">
            <li>
              <Check size={15} aria-hidden="true" />
              <span>GRA statutory duties, VAT &amp; ICUMS levies shown separately</span>
            </li>
            <li>
              <Check size={15} aria-hidden="true" />
              <span>Shipping-line, Tema/KIA terminal &amp; haulage charges itemised</span>
            </li>
            <li>
              <Check size={15} aria-hidden="true" />
              <span>Portiva coordination fee agreed upfront before work starts</span>
            </li>
          </ul>
        </div>

        <div className="dossier-divider" />

        <div className="dossier-block">
          <div className="dossier-kicker">
            <FileText size={13} aria-hidden="true" /> Useful to Attach ({activeServiceObj.label})
          </div>
          <ul className="dossier-doc-list">
            {activeServiceObj.docsHint.map((doc) => (
              <li key={doc}>{doc}</li>
            ))}
          </ul>
        </div>

        <div className="dossier-footer">
          <div className="dossier-hours">
            <Clock size={14} aria-hidden="true" />
            <span>{COMPANY_INFO.hoursWeekday} • {COMPANY_INFO.hoursSaturday}</span>
          </div>
          <a href={`mailto:${COMPANY_INFO.email}`} className="dossier-direct-mail">
            {COMPANY_INFO.email}
          </a>
        </div>
      </aside>
    </div>
  );
}

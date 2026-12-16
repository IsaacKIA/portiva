import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Calculator,
  Mail,
  MessageCircle,
  ShieldAlert,
  ShieldCheck,
  ClipboardCheck,
} from 'lucide-react';
import { buildDirectMessageHref, hasLiveWhatsApp } from '../data/content';
import { ReadinessChecker } from './ReadinessChecker';

const MODES = [
  { id: 'fcl20', label: '20ft Container', gateway: 'Tema Port', localLow: 650, localHigh: 1050, demRiskLow: 700, demRiskHigh: 1450 },
  { id: 'fcl40', label: '40ft Container', gateway: 'Tema Port', localLow: 950, localHigh: 1550, demRiskLow: 1100, demRiskHigh: 2400 },
  { id: 'lcl', label: 'Shared LCL', gateway: 'Tema Port', localLow: 280, localHigh: 520, demRiskLow: 220, demRiskHigh: 540 },
  { id: 'air', label: 'KIA Air Cargo', gateway: 'Kotoka Airport (KIA)', localLow: 220, localHigh: 460, demRiskLow: 180, demRiskHigh: 480 },
];

const CORRIDORS = [
  { id: 'accra', label: 'Accra / Spintex', haul20: [240, 380], haul40: [340, 520], haulSmall: [55, 110] },
  { id: 'kumasi', label: 'Kumasi', haul20: [620, 880], haul40: [820, 1150], haulSmall: [140, 260] },
  { id: 'takoradi', label: 'Takoradi', haul20: [600, 860], haul40: [790, 1120], haulSmall: [135, 250] },
  { id: 'tamale', label: 'Tamale', haul20: [1150, 1580], haul40: [1450, 1950], haulSmall: [240, 420] },
];

function fmtUsd(n) {
  return `$${Math.round(n).toLocaleString('en-US')}`;
}

export function LandedCostStudio({ onBookQuote }) {
  const [activeTab, setActiveTab] = useState('estimator');
  const [modeId, setModeId] = useState('fcl20');
  const [corridorId, setCorridorId] = useState('accra');
  const [cifUsd, setCifUsd] = useState(18000);
  const [preAudited, setPreAudited] = useState(true);

  const mode = MODES.find((m) => m.id === modeId) || MODES[0];
  const corridor = CORRIDORS.find((c) => c.id === corridorId) || CORRIDORS[0];

  // Indicative Ghana statutory duty + VAT + NHIL/GETFund/ECOWAS planning band (26% – 38% of CIF depending on HS code)
  const dutyLow = cifUsd * 0.26;
  const dutyHigh = cifUsd * 0.38;

  const haulBand =
    modeId === 'fcl20'
      ? corridor.haul20
      : modeId === 'fcl40'
      ? corridor.haul40
      : corridor.haulSmall;

  const extraDemLow = preAudited ? 0 : mode.demRiskLow;
  const extraDemHigh = preAudited ? 0 : mode.demRiskHigh;

  const totalLow = cifUsd + dutyLow + mode.localLow + haulBand[0] + extraDemLow;
  const totalHigh = cifUsd + dutyHigh + mode.localHigh + haulBand[1] + extraDemHigh;

  const waSummary = `Hello Portiva Logistics Consult,\nPlease prepare an exact itemised quote based on my planning estimate:\n• Mode: ${mode.label} (${mode.gateway})\n• Delivery Corridor: ${corridor.label}\n• Approx. CIF Value: ${fmtUsd(cifUsd)}\n• Paperwork Status: ${preAudited ? 'Ready for Pre-Arrival Audit' : 'Urgent / At-Port Filing'}`;
  const isWa = hasLiveWhatsApp();
  const directHref = buildDirectMessageHref(waSummary, `Landed-Cost Quote Request (${mode.label})`);

  return (
    <div className="studio-tools-wrap">
      {/* Spring-Animated Studio Tab Switcher */}
      <div className="studio-tabs-head">
        <div className="studio-segmented" role="tablist" aria-label="Interactive Ghana importer tools">
          {[
            { id: 'estimator', label: 'Landed-Cost & Demurrage Planner', icon: Calculator },
            { id: 'readiness', label: 'Tema & KIA Readiness Checker', icon: ClipboardCheck },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`studio-seg-btn ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {isActive && (
                  <motion.span
                    layoutId="studio-tab-pill"
                    className="studio-seg-bg"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="studio-seg-content">
                  <Icon size={15} aria-hidden="true" />
                  <span>{tab.label}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'estimator' ? (
          <motion.div
            key="estimator"
            className="estimator-grid"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Left Controls */}
            <div className="estimator-controls">
              <div className="eyebrow">INTERACTIVE PLANNING TOOL</div>
              <h2 className="section-h2" style={{ marginBottom: 8 }}>
                Model your Ghana landed cost before paying your supplier.
              </h2>
              <p className="lead" style={{ marginBottom: 26 }}>
                See how CIF value, statutory GRA bands, corridor haulage, and pre-arrival auditing
                shape your true margin.
              </p>

              {/* Shipment Mode */}
              <div className="est-group">
                <span className="est-label">Shipment mode</span>
                <div className="est-pills">
                  {MODES.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      className={`est-pill ${modeId === m.id ? 'is-active' : ''}`}
                      onClick={() => setModeId(m.id)}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Delivery Corridor */}
              <div className="est-group">
                <span className="est-label">Delivery destination in Ghana</span>
                <div className="est-pills">
                  {CORRIDORS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      className={`est-pill ${corridorId === c.id ? 'is-active' : ''}`}
                      onClick={() => setCorridorId(c.id)}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* CIF Value Slider */}
              <div className="est-group">
                <div className="est-slider-head">
                  <label htmlFor="cif-slider" className="est-label" style={{ margin: 0 }}>
                    Estimated CIF value (goods + freight + insurance)
                  </label>
                  <strong className="est-cif-readout">{fmtUsd(cifUsd)}</strong>
                </div>
                <input
                  id="cif-slider"
                  type="range"
                  min={2500}
                  max={100000}
                  step={500}
                  value={cifUsd}
                  onChange={(e) => setCifUsd(Number(e.target.value))}
                  className="est-range"
                />
                <div className="est-range-marks">
                  <span>$2,500</span>
                  <span>$25,000</span>
                  <span>$50,000</span>
                  <span>$100,000</span>
                </div>
              </div>

              {/* Pre-Arrival Discipline Toggle */}
              <div className="est-group" style={{ marginBottom: 0 }}>
                <span className="est-label">Document timing</span>
                <div className="est-toggle-row">
                  <button
                    type="button"
                    className={`est-toggle-btn ${preAudited ? 'is-active is-safe' : ''}`}
                    onClick={() => setPreAudited(true)}
                  >
                    <ShieldCheck size={16} aria-hidden="true" />
                    <span>Pre-Arrival Audited (7–10 days early)</span>
                  </button>
                  <button
                    type="button"
                    className={`est-toggle-btn ${!preAudited ? 'is-active is-warn' : ''}`}
                    onClick={() => setPreAudited(false)}
                  >
                    <ShieldAlert size={16} aria-hidden="true" />
                    <span>At-Port / Late Filing</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Live Transparent Breakdown Ledger */}
            <div className="estimator-ledger">
              <div className="ledger-top">
                <span className="eyebrow" style={{ color: '#f3b559' }}>
                  SEPARATED COST STRUCTURE
                </span>
                <span className="ledger-gateway">{mode.gateway}</span>
              </div>

              <div className="ledger-total-block">
                <span className="ledger-total-label">INDICATIVE LANDED TOTAL (USD EQUIVALENT)</span>
                <div className="ledger-total-figure">
                  {fmtUsd(totalLow)} – {fmtUsd(totalHigh)}
                </div>
              </div>

              <div className="ledger-rows">
                <div className="ledger-row">
                  <span>CIF Goods & Freight Base</span>
                  <strong>{fmtUsd(cifUsd)}</strong>
                </div>
                <div className="ledger-row">
                  <span>GRA Statutory Duties, VAT & Levies (26%–38% band)</span>
                  <strong>
                    {fmtUsd(dutyLow)} – {fmtUsd(dutyHigh)}
                  </strong>
                </div>
                <div className="ledger-row">
                  <span>Terminal, Shipping Line & Licensed Clearing</span>
                  <strong>
                    {fmtUsd(mode.localLow)} – {fmtUsd(mode.localHigh)}
                  </strong>
                </div>
                <div className="ledger-row">
                  <span>Haulage ({mode.gateway.split(' ')[0]} → {corridor.label})</span>
                  <strong>
                    {fmtUsd(haulBand[0])} – {fmtUsd(haulBand[1])}
                  </strong>
                </div>
                <div className={`ledger-row ledger-row-risk ${preAudited ? 'is-safe' : 'is-warn'}`}>
                  <span>
                    {preAudited ? 'Demurrage & Port Rent Exposure' : 'Est. 7-Day Late Demurrage / Port Rent Risk'}
                  </span>
                  <strong>
                    {preAudited
                      ? '$0 (Protected)'
                      : `+${fmtUsd(mode.demRiskLow)} – ${fmtUsd(mode.demRiskHigh)}`}
                  </strong>
                </div>
              </div>

              <div className="ledger-actions">
                <button
                  type="button"
                  className="btn btn-amber"
                  style={{ width: '100%' }}
                  onClick={() => onBookQuote('customs')}
                >
                  Get Exact HS-Code Quote <ArrowRight size={16} />
                </button>
                <a
                  href={directHref}
                  target={isWa ? '_blank' : undefined}
                  rel={isWa ? 'noreferrer' : undefined}
                  className="btn btn-outline-light"
                  style={{ width: '100%' }}
                >
                  {isWa ? <MessageCircle size={16} aria-hidden="true" /> : <Mail size={16} aria-hidden="true" />}{' '}
                  {isWa ? 'Send Estimate on WhatsApp' : 'Email Estimate to Accra Desk'}
                </a>
              </div>

              <p className="ledger-note">
                Planning range only. Exact statutory figures depend on your product’s HS code,
                applicable exemptions, and GRA ICUMS exchange rate on filing day.
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="readiness"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <ReadinessChecker onBookCheck={() => onBookQuote('customs')} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

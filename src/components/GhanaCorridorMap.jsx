import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, Clock, Compass, MapPin } from 'lucide-react';
import { GHANA_HUBS } from '../data/content';

export function GhanaCorridorMap({ onQuoteHub }) {
  const [activeId, setActiveId] = useState('tema');
  const activeHub = GHANA_HUBS.find((h) => h.id === activeId) || GHANA_HUBS[0];

  return (
    <div className="corridor-shell">
      {/* Left: High-Precision Ghana & Gulf of Guinea Trade Cartography */}
      <div className="corridor-map-card">
        <div className="corridor-map-header">
          <span className="eyebrow" style={{ color: '#f3b559' }}>
            <Compass size={13} aria-hidden="true" /> GHANA MARITIME & ROAD CARTOGRAPHY
          </span>
          <span className="corridor-coords">{activeHub.coords}</span>
        </div>

        {/* Hub Selector Strip (Top on mobile, bottom on desktop) */}
        <div className="hub-pill-bar" role="tablist" aria-label="Select Ghana logistics hub">
          {GHANA_HUBS.map((hub) => (
            <button
              key={hub.id}
              type="button"
              role="tab"
              aria-selected={hub.id === activeId}
              className={`hub-pill ${hub.id === activeId ? 'is-active' : ''}`}
              onClick={() => setActiveId(hub.id)}
            >
              {hub.shortName || hub.name}
            </button>
          ))}
        </div>

        <div className="corridor-svg-wrap" role="region" aria-label="Interactive Ghana trade corridors map">
          <svg viewBox="0 0 110 116" className="corridor-svg" aria-hidden="true">
            <defs>
              <linearGradient id="ghanaLand" x1="0.1" y1="0" x2="0.9" y2="1">
                <stop offset="0%" stopColor="rgba(255,255,255,0.12)" />
                <stop offset="60%" stopColor="rgba(255,255,255,0.05)" />
                <stop offset="100%" stopColor="rgba(214,134,30,0.12)" />
              </linearGradient>
              <linearGradient id="voltaWater" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(56, 189, 248, 0.22)" />
                <stop offset="100%" stopColor="rgba(14, 116, 144, 0.14)" />
              </linearGradient>
              <linearGradient id="routeAmber" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#d6861e" />
                <stop offset="100%" stopColor="#fbd38d" />
              </linearGradient>
              <linearGradient id="seaInbound" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="rgba(243,181,89,0.08)" />
                <stop offset="100%" stopColor="#f3b559" />
              </linearGradient>
              <radialGradient id="temaBeacon" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(243,181,89,0.36)" />
                <stop offset="100%" stopColor="rgba(243,181,89,0)" />
              </radialGradient>
            </defs>

            {/* Nautical Lat/Long Graticule */}
            <g stroke="rgba(255,255,255,0.05)" strokeWidth="0.32">
              <line x1="0" y1="22" x2="110" y2="22" />
              <line x1="0" y1="44" x2="110" y2="44" />
              <line x1="0" y1="66" x2="110" y2="66" />
              <line x1="0" y1="88" x2="110" y2="88" />
              <line x1="22" y1="0" x2="22" y2="116" />
              <line x1="44" y1="0" x2="44" y2="116" />
              <line x1="66" y1="0" x2="66" y2="116" />
              <line x1="88" y1="0" x2="88" y2="116" />
            </g>

            {/* Coordinate Axis Ticks */}
            <g fill="rgba(255,255,255,0.22)" fontSize="2.4" fontFamily="JetBrains Mono, monospace">
              <text x="3" y="21">10°N</text>
              <text x="3" y="43">08°N</text>
              <text x="3" y="65">06°N</text>
              <text x="3" y="87">05°N</text>
              <text x="89" y="8">00°E</text>
            </g>

            {/* Gulf of Guinea Bathymetry Contour Arcs */}
            <g fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="0.45">
              <path d="M5,98 Q48,92 105,83" />
              <path d="M5,105 Q52,99 105,90" />
            </g>

            {/* Accurate Stylized Ghana Territory Silhouette */}
            <path
              d="M27,9 L42,9 L53,7 L64,9 L73,11 L75,18 L73,26 L75,35 L73,43 L77,50 L78,59 L81,66 L84,74 L81,78 L73,79 L66,81 L58,84 L48,87 L38,91 L28,94 L20,92 L17,85 L19,76 L18,66 L21,57 L20,46 L23,37 L22,27 L24,18 Z"
              fill="url(#ghanaLand)"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="0.7"
              strokeLinejoin="round"
            />

            {/* Lake Volta Inner Geography Detail */}
            <path
              d="M55,34 Q61,40 62,48 Q64,56 67,64 Q69,70 67,73 Q63,68 60,60 Q57,52 57,44 Q55,39 52,36 Z"
              fill="url(#voltaWater)"
              stroke="rgba(125, 211, 252, 0.25)"
              strokeWidth="0.35"
            />

            {/* Soft Ambient Beacon around Tema / Accra Gateway */}
            <circle cx="67" cy="80" r="14" fill="url(#temaBeacon)" />

            {/* Incoming International Sea & Air Trade Lanes into Tema & KIA */}
            <g fill="none" stroke="url(#seaInbound)" strokeWidth="0.65" strokeDasharray="1.8 1.8" className="corridor-arc">
              {/* Europe / UK inbound sea lane */}
              <path d="M6,104 Q38,100 68,78" opacity="0.65" />
              {/* Asia / UAE inbound sea lane */}
              <path d="M107,96 Q86,91 68,78" opacity="0.75" />
              {/* Air freight approach into KIA */}
              <path d="M98,66 Q79,71 60,80" opacity="0.55" />
            </g>

            {/* Internal Ghanaian Corridor Highways */}
            <g fill="none" stroke="url(#routeAmber)" strokeWidth="1.05" strokeDasharray="2.4 1.6" className="corridor-arc">
              {/* Tema -> Kumasi */}
              <path d="M68,78 Q53,70 42,59" opacity={activeId === 'kumasi' || activeId === 'tema' ? 1 : 0.45} />
              {/* Kumasi -> Tamale */}
              <path d="M42,59 Q44,41 51,25" opacity={activeId === 'tamale' || activeId === 'kumasi' ? 1 : 0.45} />
              {/* Tema -> Accra -> Takoradi */}
              <path d="M68,78 L60,80 L55,83 Q39,89 24,88" opacity={activeId === 'takoradi' || activeId === 'accra' || activeId === 'tema' ? 1 : 0.5} />
              {/* ECOWAS Northbound continuation */}
              <path d="M51,25 L52,9" opacity={activeId === 'tamale' ? 0.85 : 0.25} />
            </g>

            {/* Ocean & Trade Lane Micro-Labels */}
            <g fill="rgba(255,255,255,0.34)" fontSize="2.7" fontFamily="JetBrains Mono, monospace" letterSpacing="0.5">
              <text x="58" y="106">GULF OF GUINEA</text>
              <text x="6" y="111" fill="rgba(243,181,89,0.55)">UK / EU / US SEA LANE ↗</text>
              <text x="72" y="100" fill="rgba(243,181,89,0.55)">↖ CHINA / UAE</text>
            </g>
          </svg>

          {/* Interactive Hub Pins */}
          {GHANA_HUBS.map((hub) => {
            const isActive = hub.id === activeId;
            return (
              <button
                key={hub.id}
                type="button"
                className={`hub-pin hub-pin-${hub.id} ${isActive ? 'is-active' : ''}`}
                style={{ left: `${(hub.x / 110) * 100}%`, top: `${(hub.y / 116) * 100}%` }}
                onClick={() => setActiveId(hub.id)}
                aria-pressed={isActive}
                aria-label={`Inspect ${hub.name}`}
              >
                <span className="hub-dot" />
                <span className="hub-label">{hub.shortName || hub.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Live Hub Telemetry Panel */}
      <div className="corridor-detail-card">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeHub.id}
            style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            <div>
              <div className="corridor-badge-row">
                <span className="corridor-tag">{activeHub.tag}</span>
                <span className="corridor-window">
                  <Clock size={13} aria-hidden="true" /> {activeHub.window}
                </span>
              </div>

              <div className="corridor-hub-meta">
                <MapPin size={15} color="#f3b559" aria-hidden="true" />
                <span>
                  {activeHub.name} — {activeHub.region}
                </span>
              </div>

              <h3 className="corridor-title">{activeHub.headline}</h3>
              <p className="corridor-desc">{activeHub.description}</p>

              <div className="corridor-transit-pill">{activeHub.transit}</div>

              <ul className="corridor-list">
                {activeHub.capabilities.map((cap) => (
                  <li key={cap}>
                    <CheckCircle2 size={16} color="#f3b559" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="corridor-footer">
              <button
                type="button"
                className="btn btn-amber"
                onClick={() => onQuoteHub(activeHub.quoteType)}
              >
                Quote for {activeHub.shortName || activeHub.name} <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

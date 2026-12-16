import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, MapPin } from 'lucide-react';
import { GHANA_HUBS } from '../data/content';
import { GHANA_GEO } from '../data/ghanaGeo';

// Clean cartographic leader-line offsets (in SVG units) so Greater Accra coastal hubs never collide
const PIN_CALLOUTS = {
  tamale: { dx: 10, dy: 4, anchor: 'start' },
  kumasi: { dx: -10, dy: -6, anchor: 'end' },
  takoradi: { dx: -10, dy: -4, anchor: 'end' },
  tema: { dx: 14, dy: 4, anchor: 'start' },
  kia: { dx: 14, dy: -17, anchor: 'start' },
  accra: { dx: -4, dy: 18, anchor: 'middle' },
};

export function GhanaCorridorMap({ onQuoteHub }) {
  const [activeId, setActiveId] = useState('tema');
  const activeHub = GHANA_HUBS.find((h) => h.id === activeId) || GHANA_HUBS[0];

  const pts = GHANA_GEO.hubs;

  return (
    <div className="corridor-shell">
      {/* Left: Authentic Natural Earth 1:50m Geographic Map of Ghana & Lake Volta */}
      <div className="corridor-map-card">
        <div className="corridor-map-header">
          <span className="corridor-kicker">Ghana Corridor Coverage</span>
          <span className="corridor-coords">{activeHub.coords}</span>
        </div>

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

        <div className="corridor-svg-wrap" role="region" aria-label="Geographic map of Portiva hubs in Ghana">
          <svg
            viewBox={GHANA_GEO.viewBox}
            className="corridor-svg"
            aria-label="Map of Ghana showing Tema Port, KIA, Accra, Kumasi, Takoradi, Tamale and Lake Volta"
          >
            {/* Subtle Geographic Latitude / Longitude Lines */}
            <g stroke="rgba(255,255,255,0.06)" strokeWidth="0.6">
              {GHANA_GEO.gridLat.map((g) => (
                <line key={g.lat} x1="0" y1={g.y} x2={GHANA_GEO.W} y2={g.y} />
              ))}
              {GHANA_GEO.gridLon.map((g) => (
                <line key={g.lon} x1={g.x} y1="0" x2={g.x} y2={GHANA_GEO.H} />
              ))}
            </g>

            <g fill="rgba(255,255,255,0.28)" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
              {GHANA_GEO.gridLat.map((g) => (
                <text key={g.lat} x="5" y={g.y - 3}>
                  {g.lat}
                </text>
              ))}
              {GHANA_GEO.gridLon.map((g) => (
                <text key={g.lon} x={g.x + 3} y="11">
                  {g.lon}
                </text>
              ))}
              <text x="150" y="328" fill="rgba(255,255,255,0.26)" letterSpacing="1.2">
                GULF OF GUINEA
              </text>
            </g>

            {/* Real Natural Earth 1:50m Vector Boundary of Ghana */}
            <path
              d={GHANA_GEO.ghanaPath}
              fill="rgba(255, 255, 255, 0.06)"
              stroke="rgba(255, 255, 255, 0.34)"
              strokeWidth="1.15"
              strokeLinejoin="round"
            />

            {/* Real Natural Earth Vector Boundary of Lake Volta */}
            {GHANA_GEO.voltaPath && (
              <path
                d={GHANA_GEO.voltaPath}
                fill="rgba(125, 211, 252, 0.14)"
                stroke="rgba(125, 211, 252, 0.28)"
                strokeWidth="0.6"
                strokeLinejoin="round"
              />
            )}

            {/* Maritime & Air Approach Lanes */}
            <g fill="none" stroke="rgba(214, 134, 30, 0.42)" strokeWidth="1" strokeDasharray="3 3">
              {/* Inbound Western Sea Lane -> Tema */}
              <path d={`M 24,335 Q 112,324 ${pts.tema[0]},${pts.tema[1]}`} />
              {/* Inbound Eastern Sea Lane -> Tema */}
              <path d={`M 234,312 Q 202,298 ${pts.tema[0]},${pts.tema[1]}`} />
            </g>

            {/* Primary National Trunk Corridors (N1 Coastal, N6 Accra-Kumasi, N10 Kumasi-Tamale) */}
            <g fill="none" stroke="#d6861e" strokeLinecap="round">
              {/* N6: Tema / Accra -> Kumasi */}
              <path
                d={`M ${pts.tema[0]},${pts.tema[1]} L ${pts.accra[0]},${pts.accra[1]} Q 124,262 ${pts.kumasi[0]},${pts.kumasi[1]}`}
                strokeWidth={activeId === 'kumasi' || activeId === 'tema' || activeId === 'accra' ? '1.9' : '1.1'}
                opacity={activeId === 'kumasi' || activeId === 'tema' || activeId === 'accra' ? 1 : 0.45}
              />
              {/* N10: Kumasi -> Tamale */}
              <path
                d={`M ${pts.kumasi[0]},${pts.kumasi[1]} Q 103,164 ${pts.tamale[0]},${pts.tamale[1]}`}
                strokeWidth={activeId === 'tamale' || activeId === 'kumasi' ? '1.9' : '1.1'}
                opacity={activeId === 'tamale' || activeId === 'kumasi' ? 1 : 0.45}
              />
              {/* N1: Accra -> Takoradi */}
              <path
                d={`M ${pts.accra[0]},${pts.accra[1]} Q 120,304 ${pts.takoradi[0]},${pts.takoradi[1]}`}
                strokeWidth={activeId === 'takoradi' || activeId === 'accra' ? '1.9' : '1.1'}
                opacity={activeId === 'takoradi' || activeId === 'accra' ? 1 : 0.45}
              />
            </g>

            {/* Exact Projected Geographic Hub Markers + Editorial Callout Leader Lines */}
            {GHANA_HUBS.map((hub) => {
              const coord = pts[hub.id];
              if (!coord) return null;
              const [cx, cy] = coord;
              const callout = PIN_CALLOUTS[hub.id] || { dx: 8, dy: 0, anchor: 'start' };
              const isActive = hub.id === activeId;
              const lx = cx + callout.dx;
              const ly = cy + callout.dy;

              return (
                <g
                  key={hub.id}
                  className="geo-hub-node"
                  style={{ cursor: 'pointer' }}
                  onClick={() => setActiveId(hub.id)}
                >
                  {/* Larger invisible hit target for easy tapping */}
                  <circle cx={cx} cy={cy} r="11" fill="transparent" />

                  {/* Leader line for offset coastal hubs */}
                  {(Math.abs(callout.dx) > 12 || Math.abs(callout.dy) > 8) && (
                    <line
                      x1={cx}
                      y1={cy}
                      x2={lx + (callout.anchor === 'end' ? 3 : -3)}
                      y2={ly - 2}
                      stroke={isActive ? '#f3b559' : 'rgba(255,255,255,0.38)'}
                      strokeWidth="0.75"
                    />
                  )}

                  {isActive && (
                    <circle
                      cx={cx}
                      cy={cy}
                      r="7.5"
                      fill="rgba(214, 134, 30, 0.24)"
                      stroke="rgba(243, 181, 89, 0.6)"
                      strokeWidth="0.8"
                    />
                  )}

                  <circle
                    cx={cx}
                    cy={cy}
                    r={isActive ? '3.4' : '2.4'}
                    fill={isActive ? '#f3b559' : '#ffffff'}
                    stroke="#061322"
                    strokeWidth="1"
                  />

                  <text
                    x={lx}
                    y={ly}
                    textAnchor={callout.anchor}
                    fill={isActive ? '#f3b559' : 'rgba(255,255,255,0.82)'}
                    fontSize={isActive ? '8.2' : '7.2'}
                    fontWeight={isActive ? '700' : '500'}
                    fontFamily="DM Sans, sans-serif"
                  >
                    {hub.shortName || hub.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Right: Calm Editorial Hub Brief */}
      <div className="corridor-detail-card">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeHub.id}
            style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22 }}
          >
            <div>
              <div className="corridor-hub-meta" style={{ marginTop: 0 }}>
                <MapPin size={14} color="#f3b559" aria-hidden="true" />
                <span>
                  {activeHub.name} — {activeHub.region}
                </span>
              </div>

              <h3 className="corridor-title">{activeHub.headline}</h3>
              <p className="corridor-desc">{activeHub.description}</p>

              <div className="corridor-window-line">{activeHub.window}</div>

              <ul className="corridor-list">
                {activeHub.capabilities.map((cap) => (
                  <li key={cap}>
                    <Check size={15} color="#f3b559" style={{ flexShrink: 0, marginTop: 3 }} aria-hidden="true" />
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
                Request {activeHub.shortName || activeHub.name} Quote <ArrowRight size={15} />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

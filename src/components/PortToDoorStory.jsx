import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PORT_TO_DOOR_STAGES } from '../data/content';

export function PortToDoorStory({ onStartQuote }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const stepRefs = useRef([]);
  const touchStartX = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || window.innerWidth <= 1024) return undefined;
    const observers = stepRefs.current.map((node, idx) => {
      if (!node) return null;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveIdx(idx);
          });
        },
        { rootMargin: '-38% 0px -38% 0px', threshold: 0.05 }
      );
      obs.observe(node);
      return obs;
    });
    return () => observers.forEach((o) => o && o.disconnect());
  }, []);

  const current = PORT_TO_DOOR_STAGES[activeIdx] || PORT_TO_DOOR_STAGES[0];

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches?.[0]?.clientX ?? null;
  };
  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = (e.changedTouches?.[0]?.clientX ?? touchStartX.current) - touchStartX.current;
    if (Math.abs(delta) > 40) {
      setActiveIdx((prev) =>
        delta < 0
          ? (prev + 1) % PORT_TO_DOOR_STAGES.length
          : (prev - 1 + PORT_TO_DOOR_STAGES.length) % PORT_TO_DOOR_STAGES.length
      );
    }
    touchStartX.current = null;
  };

  return (
    <div className="story-shell">
      {/* Mobile-only interactive numbered chapter rail */}
      <div className="story-mobile-rail" role="tablist" aria-label="Port to door stages">
        {PORT_TO_DOOR_STAGES.map((st, idx) => (
          <button
            key={st.step}
            type="button"
            role="tab"
            aria-selected={idx === activeIdx}
            className={`story-mobile-pill ${idx === activeIdx ? 'is-active' : ''}`}
            onClick={() => setActiveIdx(idx)}
          >
            <span className="story-mobile-num">{st.step}</span>
            <span>{st.label.split(' ')[0]}</span>
          </button>
        ))}
      </div>

      {/* Left Sticky Editorial Cinema Frame */}
      <div className="story-visual-col">
        <div
          className="story-sticky-frame"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {PORT_TO_DOOR_STAGES.map((stage, idx) => {
            const isCurrent = idx === activeIdx;
            return (
              <motion.div
                key={stage.step}
                className="story-photo-wrap"
                initial={false}
                animate={{
                  opacity: isCurrent ? 1 : 0,
                  scale: isCurrent ? 1 : 1.05,
                }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                style={{ pointerEvents: isCurrent ? 'auto' : 'none' }}
              >
                <img
                  src={stage.image}
                  alt={stage.alt}
                  loading="eager"
                  decoding="async"
                  className="editorial-img"
                  style={{ objectPosition: stage.objectPosition }}
                />
              </motion.div>
            );
          })}
          <div className="story-photo-scrim" />

          {/* Top Caption Strip */}
          <div className="story-hud-top">
            <span className="story-hud-pill">Step {Number(current.step)} of 4</span>
            <span className="story-hud-timing">{current.timing}</span>
          </div>

          {/* Bottom Editorial Caption + Progress Hairlines */}
          <div className="story-hud-bottom">
            <div className="story-hud-label">{current.label}</div>
            <div className="story-progress-bars" aria-hidden="true">
              {PORT_TO_DOOR_STAGES.map((st, idx) => (
                <button
                  key={st.step}
                  type="button"
                  className={`story-bar-seg ${idx <= activeIdx ? 'is-filled' : ''}`}
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`Jump to stage ${st.step}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Scroll-Driven Narrative Chapters */}
      <div className="story-chapters-col">
        {PORT_TO_DOOR_STAGES.map((st, idx) => {
          const isActive = idx === activeIdx;
          return (
            <div
              key={st.step}
              ref={(el) => {
                stepRefs.current[idx] = el;
              }}
              className={`story-chapter ${isActive ? 'is-active' : ''}`}
              onClick={() => setActiveIdx(idx)}
            >
              <div className="story-chapter-meta">
                <span className="story-chapter-num">{st.step}</span>
                <span className="story-chapter-timing">{st.timing}</span>
              </div>
              <h3 className="story-chapter-title">{st.title}</h3>
              <p className="story-chapter-body">{st.body}</p>
              <div className="story-chapter-proof">
                <CheckCircle2 size={15} aria-hidden="true" />
                <span>{st.proof}</span>
              </div>
            </div>
          );
        })}

        <div className="story-chapters-cta">
          <button
            type="button"
            className="btn btn-amber"
            onClick={() => onStartQuote('customs')}
          >
            Start With a Pre-Arrival Check <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

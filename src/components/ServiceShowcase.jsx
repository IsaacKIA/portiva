import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { SERVICES } from '../data/content';

export function ServiceShowcase({ onQuoteService, onViewAll }) {
  const [activeId, setActiveId] = useState(SERVICES[0].id);
  const [photoIdx, setPhotoIdx] = useState(0);
  const touchStartX = useRef(null);

  const active = SERVICES.find((s) => s.id === activeId) || SERVICES[0];
  const gallery = active.gallery || [{ src: active.image, alt: active.imageAlt, caption: active.shortTitle }];
  const currentPhoto = gallery[photoIdx] || gallery[0];

  useEffect(() => {
    setPhotoIdx(0);
  }, [activeId]);

  const nextPhoto = () => setPhotoIdx((i) => (i + 1) % gallery.length);
  const prevPhoto = () => setPhotoIdx((i) => (i - 1 + gallery.length) % gallery.length);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches?.[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || gallery.length <= 1) return;
    const endX = e.changedTouches?.[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) > 40) {
      if (delta < 0) nextPhoto();
      else prevPhoto();
    }
    touchStartX.current = null;
  };

  return (
    <div className="editorial-index-grid">
      {/* Left: Hairline Editorial Index (Desktop) / Horizontal Snap Pills (Mobile) */}
      <div className="editorial-index-rail" role="tablist" aria-label="Portiva five core divisions">
        {SERVICES.map((svc) => {
          const isActive = svc.id === activeId;
          return (
            <button
              key={svc.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`service-panel-${svc.id}`}
              className={`editorial-index-row ${isActive ? 'is-active' : ''}`}
              onClick={() => setActiveId(svc.id)}
              onMouseEnter={() => {
                if (typeof window !== 'undefined' && window.innerWidth > 1024) {
                  setActiveId(svc.id);
                }
              }}
            >
              {isActive && (
                <motion.span
                  layoutId="service-active-bar"
                  className="editorial-index-bar"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
              <span className="editorial-index-num">{svc.code}</span>
              <span className="editorial-index-main">
                <span className="editorial-index-title">{svc.shortTitle}</span>
                <span className="editorial-index-meta">{svc.metricValue}</span>
              </span>
              <ArrowUpRight size={18} className="editorial-index-arrow" aria-hidden="true" />
            </button>
          );
        })}
      </div>

      {/* Right: Frameless Editorial Multi-Photo Visual Stage */}
      <div
        className="editorial-stage"
        id={`service-panel-${active.id}`}
        role="tabpanel"
      >
        <div
          className="showcase-media"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={currentPhoto.src}
              src={currentPhoto.src}
              alt={currentPhoto.alt}
              loading="lazy"
              decoding="async"
              className="showcase-main-img editorial-img"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            />
          </AnimatePresence>
          <div className="showcase-media-overlay" />

          {gallery.length > 1 && (
            <div className="showcase-media-controls">
              <button
                type="button"
                className="showcase-arrow"
                onClick={prevPhoto}
                aria-label="Previous service photo"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="showcase-counter">
                0{photoIdx + 1} / 0{gallery.length}
              </span>
              <button
                type="button"
                className="showcase-arrow"
                onClick={nextPhoto}
                aria-label="Next service photo"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}

          <div className="showcase-media-float">
            <span className="showcase-float-label">
              DIVISION {active.code} • {active.badge}
            </span>
            <strong>{currentPhoto.caption || active.metricValue}</strong>
          </div>

          {gallery.length > 1 && (
            <div className="showcase-thumbs" role="group" aria-label={`${active.shortTitle} gallery`}>
              {gallery.map((photo, idx) => (
                <button
                  key={photo.src}
                  type="button"
                  className={`showcase-thumb ${idx === photoIdx ? 'is-active' : ''}`}
                  onClick={() => setPhotoIdx(idx)}
                  aria-label={`View photo ${idx + 1}: ${photo.caption}`}
                  aria-pressed={idx === photoIdx}
                >
                  <img src={photo.src} alt="" loading="lazy" decoding="async" className="editorial-img" />
                </button>
              ))}
            </div>
          )}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            className="editorial-stage-body"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3>{active.title}</h3>
            <p className="showcase-summary">{active.summary}</p>

            <ul className="check-list" style={{ marginTop: 14 }}>
              {(active.proofBullets || active.deliverables.slice(0, 3)).map((item) => (
                <li key={item}>
                  <CheckCircle2 size={16} className="check-icon" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="showcase-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onQuoteService(active.quotePreset)}
              >
                {active.ctaLabel} <ArrowRight size={15} />
              </button>
              <button type="button" className="btn btn-outline" onClick={() => onViewAll(active.slug)}>
                Division Page
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Expand, MapPin, X } from 'lucide-react';
import { GALLERY_CATEGORIES, OPERATIONS_GALLERY } from '../data/content';

export function OperationsGallery({ onQuoteService }) {
  const [category, setCategory] = useState('All');
  const [showAll, setShowAll] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const closeBtnRef = useRef(null);
  const touchStartX = useRef(null);

  const filtered =
    category === 'All'
      ? OPERATIONS_GALLERY
      : OPERATIONS_GALLERY.filter((item) => item.category === category);

  const visibleItems = category === 'All' && !showAll ? filtered.slice(0, 9) : filtered;
  const activePhoto = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  useEffect(() => {
    if (lightboxIdx === null) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIdx((idx) => (idx === null ? null : (idx + 1) % filtered.length));
      } else if (e.key === 'ArrowLeft') {
        setLightboxIdx((idx) =>
          idx === null ? null : (idx - 1 + filtered.length) % filtered.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIdx, filtered.length]);

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    setLightboxIdx(null);
  };

  return (
    <div className="ops-gallery-wrap">
      {/* Spring-Animated Category Filter Rail */}
      <div className="gallery-filter-bar" role="tablist" aria-label="Filter operations gallery by category">
        {GALLERY_CATEGORIES.map((cat) => {
          const isActive = cat === category;
          const count =
            cat === 'All'
              ? OPERATIONS_GALLERY.length
              : OPERATIONS_GALLERY.filter((i) => i.category === cat).length;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`gallery-pill ${isActive ? 'is-active' : ''}`}
              onClick={() => handleCategoryChange(cat)}
            >
              {isActive && (
                <motion.span
                  layoutId="gallery-pill-bg"
                  className="gallery-pill-bg"
                  transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                />
              )}
              <span className="gallery-pill-inner">
                <span>{cat}</span>
                <span className="gallery-pill-count">{count}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Editorial Lookbook Bento Grid */}
      <div className={`ops-bento-grid ${category !== 'All' ? 'is-filtered' : ''}`}>
        {visibleItems.map((item, idx) => {
          const bentoClass =
            category === 'All'
              ? idx === 0
                ? 'is-featured'
                : idx === 1
                ? 'is-tall'
                : idx === 5
                ? 'is-wide'
                : ''
              : idx === 0 && visibleItems.length >= 3
              ? 'is-wide'
              : '';

          return (
            <motion.button
              key={item.id}
              type="button"
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.2), ease: [0.22, 1, 0.36, 1] }}
              className={`ops-bento-card ${bentoClass}`}
              onClick={() => setLightboxIdx(idx)}
              aria-label={`Inspect ${item.title} (${item.category})`}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="editorial-img"
                style={item.objectPosition ? { objectPosition: item.objectPosition } : undefined}
              />
              <div className="ops-bento-overlay" />
              <div className="ops-bento-top">
                <span className="ops-bento-cat">{item.category}</span>
                <span className="ops-bento-zoom" aria-hidden="true">
                  <Expand size={14} />
                </span>
              </div>
              <div className="ops-bento-body">
                <div className="ops-bento-loc">
                  <MapPin size={12} aria-hidden="true" /> {item.location}
                </div>
                <h3>{item.title}</h3>
                <p>{item.caption}</p>
              </div>
            </motion.button>
          );
        })}
      </div>

      {category === 'All' && filtered.length > 9 && (
        <div className="ops-gallery-more">
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => setShowAll((v) => !v)}
          >
            {showAll ? 'Show Compact Editorial View' : `View All ${filtered.length} Field Photos`}
          </button>
        </div>
      )}

      {/* Full-Viewport Portal Lightbox with Framer Motion & Touch Swipe */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activePhoto && (
              <motion.div
                className="lightbox-backdrop"
                role="dialog"
                aria-modal="true"
                aria-label={activePhoto.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => {
                  if (e.target === e.currentTarget) setLightboxIdx(null);
                }}
              >
                <motion.div
                  className="lightbox-shell"
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 8 }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="lightbox-header">
                    <div className="lightbox-counter">
                      {String(lightboxIdx + 1).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')} •{' '}
                      <span>{activePhoto.category.toUpperCase()}</span>
                    </div>
                    <button
                      ref={closeBtnRef}
                      type="button"
                      className="lightbox-icon-btn"
                      onClick={() => setLightboxIdx(null)}
                      aria-label="Close lightbox"
                    >
                      <X size={20} />
                    </button>
                  </div>

                  <div
                    className="lightbox-stage"
                    onTouchStart={(e) => {
                      touchStartX.current = e.touches?.[0]?.clientX ?? null;
                    }}
                    onTouchEnd={(e) => {
                      if (touchStartX.current === null) return;
                      const delta = (e.changedTouches?.[0]?.clientX ?? touchStartX.current) - touchStartX.current;
                      if (Math.abs(delta) > 42) {
                        setLightboxIdx((idx) =>
                          delta < 0
                            ? (idx + 1) % filtered.length
                            : (idx - 1 + filtered.length) % filtered.length
                        );
                      }
                      touchStartX.current = null;
                    }}
                  >
                    <button
                      type="button"
                      className="lightbox-nav prev"
                      onClick={() =>
                        setLightboxIdx((idx) => (idx - 1 + filtered.length) % filtered.length)
                      }
                      aria-label="Previous photo"
                    >
                      <ChevronLeft size={24} />
                    </button>

                    <figure className="lightbox-figure">
                      <img src={activePhoto.src} alt={activePhoto.alt} decoding="async" className="editorial-img" />
                    </figure>

                    <button
                      type="button"
                      className="lightbox-nav next"
                      onClick={() => setLightboxIdx((idx) => (idx + 1) % filtered.length)}
                      aria-label="Next photo"
                    >
                      <ChevronRight size={24} />
                    </button>
                  </div>

                  <div className="lightbox-footer">
                    <div>
                      <div className="ops-bento-loc" style={{ marginBottom: 4 }}>
                        <MapPin size={13} aria-hidden="true" /> {activePhoto.location}
                      </div>
                      <div className="lightbox-title">{activePhoto.title}</div>
                      <p className="lightbox-caption">{activePhoto.caption}</p>
                    </div>
                    <button
                      type="button"
                      className="btn btn-amber btn-sm"
                      onClick={() => {
                        const qt = activePhoto.quoteType || 'freight';
                        setLightboxIdx(null);
                        onQuoteService(qt);
                      }}
                    >
                      Quote This Service <ArrowRight size={15} />
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}

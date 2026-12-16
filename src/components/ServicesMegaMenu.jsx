import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, BookOpen, Calculator, FileText, Layers } from 'lucide-react';
import { SERVICES } from '../data/content';

export function ServicesMegaMenu({
  open,
  activeServiceSlug,
  onClose,
  onSelectService,
  onViewAllServices,
  onQuoteService,
  onViewTools,
  onViewGuides,
  onOpenProfile,
}) {
  const [hoveredId, setHoveredId] = useState(
    () => SERVICES.find((s) => s.slug === activeServiceSlug)?.id || SERVICES[0].id
  );

  useEffect(() => {
    if (activeServiceSlug) {
      const match = SERVICES.find((s) => s.slug === activeServiceSlug);
      if (match) setHoveredId(match.id);
    }
  }, [activeServiceSlug]);

  const preview = SERVICES.find((s) => s.id === hoveredId) || SERVICES[0];

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Subtle dim backdrop below header */}
          <motion.div
            className="mega-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            className="mega-panel"
            role="region"
            aria-label="Portiva Services Mega Menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onMouseLeave={onClose}
          >
            <div className="container">
              <div className="mega-grid">
                {/* Left: Interactive 5-Division Selector */}
                <div className="mega-list">
                  <div className="mega-col-label">Core Logistics Services</div>
                  {SERVICES.map((svc) => {
                    const isHovered = svc.id === preview.id;
                    const isCurrent = svc.slug === activeServiceSlug;
                    return (
                      <a
                        key={svc.id}
                        href={`/services/${svc.slug}`}
                        className={`mega-item ${isHovered ? 'is-hovered' : ''} ${isCurrent ? 'is-current' : ''}`}
                        onMouseEnter={() => setHoveredId(svc.id)}
                        onFocus={() => setHoveredId(svc.id)}
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectService(svc.slug);
                        }}
                      >
                        {isHovered && (
                          <motion.span
                            layoutId="mega-hover-pill"
                            className="mega-item-bg"
                            transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                          />
                        )}
                        <span className="mega-item-num">{svc.code}</span>
                        <span className="mega-item-body">
                          <span className="mega-item-title">{svc.shortTitle}</span>
                          <span className="mega-item-sub">{svc.metricValue}</span>
                        </span>
                        <ArrowUpRight size={16} className="mega-item-arrow" aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>

                {/* Right: Live Cinematic Preview Stage */}
                <div className="mega-preview">
                  <div className="mega-preview-media">
                    <AnimatePresence mode="sync">
                      <motion.img
                        key={preview.image}
                        src={preview.image}
                        alt={preview.imageAlt}
                        decoding="async"
                        className="editorial-img mega-preview-img"
                        initial={{ opacity: 0, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </AnimatePresence>
                    <div className="mega-preview-scrim" />
                    <div className="mega-preview-tag">{preview.badge}</div>
                  </div>

                  <div className="mega-preview-content">
                    <div>
                      <h3 className="mega-preview-title">{preview.title}</h3>
                      <p className="mega-preview-desc">{preview.summary}</p>
                    </div>

                    <div className="mega-preview-actions">
                      <a
                        href={`/services/${preview.slug}`}
                        className="btn btn-primary btn-sm"
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectService(preview.slug);
                        }}
                      >
                        Explore Division <ArrowRight size={14} />
                      </a>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => onQuoteService(preview.quotePreset)}
                      >
                        Quick Quote
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Mega Footer Bar */}
              <div className="mega-footer">
                <a
                  href="/services"
                  className="mega-footer-link"
                  onClick={(e) => {
                    e.preventDefault();
                    onViewAllServices();
                  }}
                >
                  <Layers size={14} aria-hidden="true" /> All 5 Divisions Overview <ArrowRight size={13} />
                </a>
                <div className="mega-footer-right">
                  {onViewTools && (
                    <a
                      href="/tools"
                      className="mega-footer-link is-muted"
                      onClick={(e) => {
                        e.preventDefault();
                        onViewTools();
                      }}
                    >
                      <Calculator size={14} aria-hidden="true" /> Landed-Cost & ICUMS Tools
                    </a>
                  )}
                  <a
                    href="/guides"
                    className="mega-footer-link is-muted"
                    onClick={(e) => {
                      e.preventDefault();
                      onViewGuides();
                    }}
                  >
                    <BookOpen size={14} aria-hidden="true" /> Ghana Import Guides
                  </a>
                  <button
                    type="button"
                    className="mega-footer-link is-muted"
                    onClick={() => {
                      onClose();
                      onOpenProfile();
                    }}
                  >
                    <FileText size={14} aria-hidden="true" /> Company Profile (PDF)
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

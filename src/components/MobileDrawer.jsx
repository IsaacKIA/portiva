import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronDown, FileText, Mail, MapPin, MessageCircle, X } from 'lucide-react';
import { COMPANY_INFO, SERVICES, hasLiveWhatsApp } from '../data/content';
import { PortivaMark } from './Logo';

export function MobileDrawer({
  open,
  onClose,
  navItems,
  activePage,
  activeServiceSlug,
  onNavigate,
  onOpenProfile,
  whatsappUrl,
}) {
  const closeRef = useRef(null);
  const [servicesExpanded, setServicesExpanded] = useState(true);

  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="drawer-sheet">
        <div className="drawer-top">
          <div className="drawer-brand">
            <PortivaMark size={34} light />
            <div>
              <div className="drawer-brand-name">Portiva Logistics</div>
              <div className="drawer-brand-sub">ACCRA • TEMA • KIA</div>
            </div>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="drawer-close-btn"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="drawer-nav" aria-label="Mobile navigation">
          {navItems.map((item, idx) => {
            const isActive =
              activePage === item.id || (item.id === 'services' && activePage === 'service-detail');

            if (item.id === 'services') {
              return (
                <div key="services" className="drawer-services-group">
                  <div className={`drawer-nav-item ${isActive ? 'is-active' : ''}`}>
                    <a
                      href="/services"
                      className="drawer-services-main"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('services');
                      }}
                    >
                      <span className="drawer-nav-num">0{idx + 1}</span>
                      <span className="drawer-nav-label">{item.label}</span>
                    </a>
                    <button
                      type="button"
                      className={`drawer-expand-btn ${servicesExpanded ? 'is-open' : ''}`}
                      aria-expanded={servicesExpanded}
                      aria-label="Toggle five service pages"
                      onClick={() => setServicesExpanded((v) => !v)}
                    >
                      <ChevronDown size={18} />
                    </button>
                  </div>

                  <AnimatePresence initial={false}>
                    {servicesExpanded && (
                      <motion.div
                        className="drawer-sublist"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      >
                        {SERVICES.map((svc) => {
                          const isSubActive = activeServiceSlug === svc.slug;
                          return (
                            <a
                              key={svc.slug}
                              href={`/services/${svc.slug}`}
                              className={`drawer-sublink ${isSubActive ? 'is-active' : ''}`}
                              onClick={(e) => {
                                e.preventDefault();
                                onNavigate('service-detail', { serviceSlug: svc.slug });
                              }}
                            >
                              <span className="drawer-subnum">{svc.code}</span>
                              <span>{svc.shortTitle}</span>
                              <ArrowRight size={13} className="drawer-subarrow" aria-hidden="true" />
                            </a>
                          );
                        })}
                        <a
                          href="/services"
                          className="drawer-sublink is-all"
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate('services');
                          }}
                        >
                          <span>View All 5 Services Overview →</span>
                        </a>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <a
                key={item.id}
                href={item.href}
                className={`drawer-nav-item ${isActive ? 'is-active' : ''}`}
                style={{ animationDelay: `${45 + idx * 45}ms` }}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
              >
                <span className="drawer-nav-num">0{idx + 1}</span>
                <span className="drawer-nav-label">{item.label}</span>
                <ArrowRight size={17} className="drawer-nav-arrow" aria-hidden="true" />
              </a>
            );
          })}
        </nav>

        <div className="drawer-actions">
          <a
            href="/quote"
            className="btn btn-amber"
            style={{ width: '100%' }}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('quote', { quoteType: 'freight' });
            }}
          >
            Request an Itemised Quote <ArrowRight size={16} />
          </a>
          <div className="drawer-action-row">
            <a
              href={whatsappUrl}
              target={hasLiveWhatsApp() ? '_blank' : undefined}
              rel={hasLiveWhatsApp() ? 'noreferrer' : undefined}
              className={`btn ${hasLiveWhatsApp() ? 'btn-whatsapp' : 'btn-outline-light'} btn-sm`}
              style={{ flex: 1 }}
            >
              {hasLiveWhatsApp() ? (
                <>
                  <MessageCircle size={15} aria-hidden="true" /> WhatsApp
                </>
              ) : (
                <>
                  <Mail size={15} aria-hidden="true" /> Email Desk
                </>
              )}
            </a>
            <button
              type="button"
              className="btn btn-outline-light btn-sm"
              style={{ flex: 1 }}
              onClick={() => {
                onClose();
                onOpenProfile();
              }}
            >
              <FileText size={15} aria-hidden="true" /> Profile PDF
            </button>
          </div>
        </div>

        <div className="drawer-meta">
          <div className="drawer-meta-row">
            <span>{COMPANY_INFO.hoursWeekday}</span>
          </div>
          <div className="drawer-meta-row">
            <span>{COMPANY_INFO.email}</span>
          </div>
          <div className="drawer-meta-row">
            <MapPin size={13} aria-hidden="true" />
            <span>{COMPANY_INFO.address}</span>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

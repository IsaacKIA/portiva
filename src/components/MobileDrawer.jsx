import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, FileText, MapPin, MessageCircle, Phone, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';
import { PortivaMark } from './Logo';

export function MobileDrawer({
  open,
  onClose,
  navItems,
  activePage,
  onNavigate,
  onOpenProfile,
  whatsappUrl,
}) {
  const closeRef = useRef(null);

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
            const isActive = activePage === item.id;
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
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp btn-sm"
              style={{ flex: 1 }}
            >
              <MessageCircle size={15} aria-hidden="true" /> WhatsApp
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
            <span className="pulse-green" aria-hidden="true" />
            <span>{COMPANY_INFO.hoursWeekday}</span>
          </div>
          <div className="drawer-meta-row">
            <Phone size={13} aria-hidden="true" />
            <span>{COMPANY_INFO.phoneDisplay}</span>
          </div>
          <div className="drawer-meta-row">
            <MapPin size={13} aria-hidden="true" />
            <span>Accra • Tema Port • KIA • Nationwide</span>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

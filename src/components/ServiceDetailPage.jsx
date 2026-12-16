import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Mail, MessageCircle } from 'lucide-react';
import { SERVICES, buildDirectMessageHref, hasLiveWhatsApp } from '../data/content';
import { LandedCostStudio } from './LandedCostStudio';
import { Reveal } from './Reveal';

export function ServiceDetailPage({
  service,
  onNavigate,
  onQuoteService,
}) {
  const [activeCapIdx, setActiveCapIdx] = useState(0);

  useEffect(() => {
    setActiveCapIdx(0);
  }, [service.slug]);

  const currentIdx = SERVICES.findIndex((s) => s.slug === service.slug);
  const nextService = SERVICES[(currentIdx + 1) % SERVICES.length];
  const caps = service.capabilities || [];
  const workflow = service.workflow || [];

  const isWa = hasLiveWhatsApp();
  const directHref = buildDirectMessageHref(
    `Hello Portiva Logistics Consult, I would like an itemised quote for ${service.title} in Ghana.`,
    `Quote Enquiry — ${service.title}`
  );

  const showCalculator = service.id === 'customs' || service.id === 'consulting';

  return (
    <main className="svc-page">
      {/* 1. FULL-BLEED CINEMA SERVICE HERO */}
      <section className="svc-hero">
        <div className="svc-hero-bg">
          <img
            src={service.heroImage || service.image}
            alt={service.imageAlt}
            fetchPriority="high"
            decoding="async"
            className="editorial-img svc-hero-img"
          />
          <div className="svc-hero-overlay" />
        </div>

        <div className="container svc-hero-inner">
          <div className="svc-hero-top">
            <nav className="svc-breadcrumb" aria-label="Breadcrumb">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('home');
                }}
              >
                HOME
              </a>
              <span>/</span>
              <a
                href="/services"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('services');
                }}
              >
                SERVICES
              </a>
              <span>/</span>
              <span className="is-current">{service.shortTitle.toUpperCase()}</span>
            </nav>

            <div className="svc-Siblings-rail" role="navigation" aria-label="Switch service">
              {SERVICES.map((s) => (
                <a
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className={`svc-sibling-pill ${s.slug === service.slug ? 'is-active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('service-detail', { serviceSlug: s.slug });
                  }}
                >
                  <span>{s.code}</span> {s.shortTitle}
                </a>
              ))}
            </div>
          </div>

          <div className="svc-hero-body">
            <motion.div
              className="eyebrow"
              style={{ color: '#f3b559' }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              {service.badge}
            </motion.div>

            <motion.h1
              className="svc-hero-h1"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              {service.heroHeadline}
            </motion.h1>

            <motion.p
              className="svc-hero-lead"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              {service.summary}
            </motion.p>

            <motion.div
              className="svc-hero-actions"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15 }}
            >
              <button
                type="button"
                className="btn btn-amber"
                onClick={() => onQuoteService(service.quotePreset)}
              >
                {service.ctaLabel} <ArrowRight size={16} />
              </button>
              <a
                href={directHref}
                target={isWa ? '_blank' : undefined}
                rel={isWa ? 'noreferrer' : undefined}
                className="btn btn-outline-light"
              >
                {isWa ? <MessageCircle size={16} aria-hidden="true" /> : <Mail size={16} aria-hidden="true" />}{' '}
                {isWa ? 'WhatsApp Coordinator' : 'Email Coordinator'}
              </a>
            </motion.div>
          </div>

          {service.stats && (
            <div className="svc-stats-bar">
              {service.stats.map((st) => (
                <div key={st.label} className="svc-stat-cell">
                  <span className="svc-stat-label">{st.label}</span>
                  <strong className="svc-stat-val">{st.value}</strong>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 2. INTERACTIVE 3-CAPABILITY VISUAL STUDIO */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="editorial-section-head">
              <div>
                <div className="eyebrow">Operational Scope</div>
                <h2 className="editorial-h2">{service.title}</h2>
              </div>
              <p className="lead">
                Structured for <strong>{service.idealFor.toLowerCase()}</strong> — select each
                area below to review how we coordinate it on the ground.
              </p>
            </div>
          </Reveal>

          <div className="svc-cap-studio">
            <div className="svc-cap-list" role="tablist" aria-label="Service capabilities">
              {caps.map((cap, idx) => {
                const isActive = idx === activeCapIdx;
                return (
                  <button
                    key={cap.tag}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`svc-cap-card ${isActive ? 'is-active' : ''}`}
                    onClick={() => setActiveCapIdx(idx)}
                    onMouseEnter={() => {
                      if (typeof window !== 'undefined' && window.innerWidth > 1024) {
                        setActiveCapIdx(idx);
                      }
                    }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={`cap-bar-${service.id}`}
                        className="svc-cap-accent"
                        transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                      />
                    )}
                    <div className="svc-cap-tag">{cap.tag}</div>
                    <h3>{cap.title}</h3>
                    <p>{cap.detail}</p>
                  </button>
                );
              })}
            </div>

            <div className="svc-cap-stage">
              <div className="svc-cap-frame">
                {caps.map((cap, idx) => {
                  const isCurrent = idx === activeCapIdx;
                  return (
                    <motion.img
                      key={cap.image}
                      src={cap.image}
                      alt={cap.title}
                      loading="eager"
                      decoding="async"
                      className="editorial-img svc-cap-img"
                      initial={false}
                      animate={{
                        opacity: isCurrent ? 1 : 0,
                        scale: isCurrent ? 1 : 1.04,
                      }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    />
                  );
                })}
                <div className="svc-cap-scrim" />
                {caps[activeCapIdx] && (
                  <div className="svc-cap-caption">
                    <span>{caps[activeCapIdx].tag}</span>
                    <strong>{caps[activeCapIdx].title}</strong>
                  </div>
                )}
              </div>

              <div className="svc-scope-strip">
                {service.proofBullets.map((b) => (
                  <div key={b} className="svc-scope-item">
                    <Check size={15} className="check-icon" aria-hidden="true" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ARCHITECTURAL 4-STEP PROCESS TIMELINE (Honest static sequence, zero fake radio buttons) */}
      <section className="section section-navy">
        <div className="container">
          <Reveal>
            <div className="editorial-section-head is-dark">
              <div>
                <div className="eyebrow">How This Service Runs</div>
                <h2 className="editorial-h2">Four clear steps from brief to closeout.</h2>
              </div>
              <p className="lead">
                Every assignment is managed by a single Accra coordinator with written cost lines
                approved before work begins.
              </p>
            </div>
          </Reveal>

          <ol className="svc-workflow-grid">
            {workflow.map((wf) => (
              <li key={wf.step} className="svc-wf-step">
                <div className="svc-wf-rule">
                  <span className="svc-wf-num">{wf.step}</span>
                </div>
                <h3>{wf.title}</h3>
                <p>{wf.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. EMBEDDED IMPORTER CALCULATOR OR FULL DELIVERABLES SPECIFICATION */}
      {showCalculator ? (
        <section className="section section-subtle">
          <div className="container">
            <Reveal>
              <LandedCostStudio onBookQuote={(preset) => onQuoteService(preset)} />
            </Reveal>
          </div>
        </section>
      ) : (
        <section className="section section-subtle">
          <div className="container">
            <Reveal>
              <div className="svc-deliverables-panel">
                <div className="svc-deliv-left">
                  <div className="eyebrow">Included Deliverables</div>
                  <h2 className="section-h2" style={{ marginBottom: 10 }}>
                    What our team coordinates on your file.
                  </h2>
                  <p className="lead" style={{ marginBottom: 22 }}>
                    Engage us for a single shipment or recurring monthly support across Greater
                    Accra, Tema, and regional corridors.
                  </p>
                  <div className="svc-deliv-actions">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => onQuoteService(service.quotePreset)}
                    >
                      {service.ctaLabel} <ArrowRight size={15} />
                    </button>
                    <a
                      href={directHref}
                      target={isWa ? '_blank' : undefined}
                      rel={isWa ? 'noreferrer' : undefined}
                      className="btn btn-outline"
                    >
                      {isWa ? 'WhatsApp Desk' : 'Email Accra Desk'}
                    </a>
                  </div>
                </div>

                <ul className="svc-deliv-list">
                  {(service.deliverables || []).map((item) => (
                    <li key={item}>
                      <Check size={16} className="check-icon" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* 5. NEXT-SERVICE FULL-BLEED PHOTOGRAPHIC HANDOFF */}
      <section className="svc-next-band">
        <a
          href={`/services/${nextService.slug}`}
          className="svc-next-link"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('service-detail', { serviceSlug: nextService.slug });
          }}
        >
          <img
            src={nextService.heroImage || nextService.image}
            alt={nextService.imageAlt}
            loading="lazy"
            decoding="async"
            className="editorial-img svc-next-img"
          />
          <div className="svc-next-scrim" />
          <div className="container svc-next-inner">
            <div>
              <div className="eyebrow" style={{ color: '#f3b559' }}>
                Next Service — {nextService.shortTitle}
              </div>
              <h2 className="svc-next-title">{nextService.title}</h2>
              <p className="svc-next-sub">{nextService.summary}</p>
            </div>
            <span className="svc-next-circle" aria-hidden="true">
              <ArrowUpRight size={26} />
            </span>
          </div>
        </a>
      </section>
    </main>
  );
}

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CheckCircle2, Mail, MessageCircle } from 'lucide-react';
import { SERVICES, buildDirectMessageHref, hasLiveWhatsApp } from '../data/content';
import { LandedCostStudio } from './LandedCostStudio';
import { Reveal } from './Reveal';

export function ServiceDetailPage({
  service,
  onNavigate,
  onQuoteService,
}) {
  const [activeCapIdx, setActiveCapIdx] = useState(0);
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  useEffect(() => {
    setActiveCapIdx(0);
    setActiveStepIdx(0);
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
      {/* 1. FULL-BLEED CINEMA DIVISION HERO */}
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
          <div className="hero-grain" aria-hidden="true" />
        </div>

        <div className="container svc-hero-inner">
          {/* Breadcrumb + Division Switcher Pills */}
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

            <div className="svc-Siblings-rail" role="navigation" aria-label="Switch division">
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

          {/* Monumental Title & concise human summary */}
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

          {/* 3-Column Frosted Telemetry Strip */}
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
                <div className="eyebrow">WHAT WE HANDLE</div>
                <h2 className="editorial-h2">{service.title}</h2>
              </div>
              <p className="lead">
                Built for <strong>{service.idealFor.toLowerCase()}</strong> — select any capability
                below to inspect how it runs on the ground.
              </p>
            </div>
          </Reveal>

          <div className="svc-cap-studio">
            {/* Interactive Capability Selector Cards */}
            <div className="svc-cap-list" role="tablist" aria-label="Division capabilities">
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

            {/* Framed Zero-Flash Crossfade Stage */}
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
                        scale: isCurrent ? 1 : 1.05,
                      }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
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

              {/* Concise Verified Scope Checklist */}
              <div className="svc-scope-strip">
                {service.proofBullets.map((b) => (
                  <div key={b} className="svc-scope-item">
                    <CheckCircle2 size={16} className="check-icon" aria-hidden="true" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE 4-STAGE DIVISION WORKFLOW */}
      <section className="section section-navy">
        <div className="container">
          <Reveal>
            <div className="editorial-section-head is-dark">
              <div>
                <div className="eyebrow">OPERATING CADENCE</div>
                <h2 className="editorial-h2">Four clear steps. Zero guesswork.</h2>
              </div>
              <p className="lead">
                Tap any stage to see how our Accra coordinator keeps your file moving cleanly.
              </p>
            </div>
          </Reveal>

          <div className="svc-workflow-grid">
            {workflow.map((wf, idx) => {
              const isActive = idx === activeStepIdx;
              return (
                <button
                  key={wf.step}
                  type="button"
                  className={`svc-wf-card ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveStepIdx(idx)}
                  onMouseEnter={() => setActiveStepIdx(idx)}
                >
                  <div className="svc-wf-top">
                    <span className="svc-wf-num">Step {wf.step}</span>
                    <span className="svc-wf-dot" />
                  </div>
                  <h3>{wf.title}</h3>
                  <p>{wf.note}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. EMBEDDED INTERACTIVE TOOL OR FIELD FILMSTRIP */}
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
              <div className="section-head-row" style={{ marginBottom: 28 }}>
                <div>
                  <div className="eyebrow">DIVISION GALLERY</div>
                  <h2 className="editorial-h2">On the ground in Ghana.</h2>
                </div>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onQuoteService(service.quotePreset)}
                >
                  {service.ctaLabel} <ArrowRight size={15} />
                </button>
              </div>
            </Reveal>

            <div className="svc-filmstrip">
              {(service.gallery || []).map((photo, idx) => (
                <Reveal key={photo.src} delay={idx * 60}>
                  <figure className="svc-film-card">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                      className="editorial-img"
                    />
                    <figcaption>{photo.caption}</figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. NEXT-DIVISION FULL-BLEED PHOTOGRAPHIC HANDOFF */}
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

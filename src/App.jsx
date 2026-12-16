import React, { useState, useEffect, useCallback } from 'react';
import { MotionConfig, motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowLeft,
  ArrowUp,
  BookOpen,
  CheckCircle2,
  FileText,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  X,
} from 'lucide-react';
import {
  COMPANY_INFO,
  PAGE_SEO,
  HERO_SLIDES,
  MARQUEE_ROUTES,
  SERVICES,
  PRINCIPLES,
  ENGAGEMENT_MODELS,
  CLIENT_SECTORS,
  GUIDES,
} from './data/content';
import { PortivaMark } from './components/Logo';
import { QuoteBuilder } from './components/QuoteBuilder';
import { CompanyProfileModal } from './components/CompanyProfileModal';
import { HeroCommandBar } from './components/HeroCommandBar';
import { PortToDoorStory } from './components/PortToDoorStory';
import { ServiceShowcase } from './components/ServiceShowcase';
import { OperationsGallery } from './components/OperationsGallery';
import { GhanaCorridorMap } from './components/GhanaCorridorMap';
import { LandedCostStudio } from './components/LandedCostStudio';
import { FaqAccordion } from './components/FaqAccordion';
import { Reveal } from './components/Reveal';
import { MobileDrawer } from './components/MobileDrawer';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'services', label: 'Services', href: '/services' },
  { id: 'guides', label: 'Ghana Guides', href: '/guides' },
  { id: 'about', label: 'About', href: '/about' },
  { id: 'contact', label: 'Contact', href: '/contact' },
];

function parsePath(pathname) {
  const clean = (pathname || '/').replace(/\/+$/, '') || '/';
  if (clean === '/services') return { page: 'services', guideId: null };
  if (clean === '/quote') return { page: 'quote', guideId: null };
  if (clean === '/about') return { page: 'about', guideId: null };
  if (clean === '/contact') return { page: 'contact', guideId: null };
  if (clean === '/guides') return { page: 'guides', guideId: null };
  if (clean.startsWith('/guides/')) {
    const slug = clean.slice('/guides/'.length);
    const exists = GUIDES.some((g) => g.id === slug);
    return { page: 'guides', guideId: exists ? slug : null };
  }
  return { page: 'home', guideId: null };
}

function routePath(page, guideId) {
  if (page === 'guides' && guideId) return `/guides/${guideId}`;
  return PAGE_SEO[page]?.path || '/';
}

export function App() {
  const initialRoute =
    typeof window !== 'undefined'
      ? parsePath(window.location.pathname)
      : { page: 'home', guideId: null };

  const [page, setPage] = useState(initialRoute.page);
  const [quotePreset, setQuotePreset] = useState('freight');
  const [activeGuideId, setActiveGuideId] = useState(initialRoute.guideId);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showFloatingWa, setShowFloatingWa] = useState(false);
  const [heroIdx, setHeroIdx] = useState(0);
  const [heroAutoPlay, setHeroAutoPlay] = useState(true);

  const navigate = useCallback((nextPage, opts = {}) => {
    const nextGuideId = nextPage === 'guides' ? opts.guideId || null : null;
    setPage(nextPage);
    setActiveGuideId(nextGuideId);
    setMobileMenuOpen(false);
    if (opts.quoteType) {
      setQuotePreset(opts.quoteType);
    }

    const nextUrl = routePath(nextPage, nextGuideId);
    if (typeof window !== 'undefined' && window.location.pathname !== nextUrl) {
      window.history.pushState({ page: nextPage, guideId: nextGuideId }, '', nextUrl);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleLinkClick = (e, nextPage, opts = {}) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(nextPage, opts);
  };

  useEffect(() => {
    const onPopState = () => {
      const parsed = parsePath(window.location.pathname);
      setPage(parsed.page);
      setActiveGuideId(parsed.guideId);
      setMobileMenuOpen(false);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const activeGuide = activeGuideId ? GUIDES.find((g) => g.id === activeGuideId) : null;
    const baseSeo = PAGE_SEO[page] || PAGE_SEO.home;
    const nextTitle = activeGuide
      ? `${activeGuide.title} | Portiva Logistics Consult`
      : baseSeo.title;
    const nextDesc = activeGuide ? activeGuide.summary : baseSeo.description;
    const nextCanonical = `${COMPANY_INFO.canonicalBase}${routePath(page, activeGuideId)}`;

    document.title = nextTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', nextDesc);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', nextCanonical);
  }, [page, activeGuideId]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      setScrollProgress(Math.min(100, Math.max(0, (y / maxScroll) * 100)));
      const heroThreshold = page === 'home' ? Math.max(window.innerHeight * 0.85, 620) : 260;
      setShowFloatingWa(y > heroThreshold);
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setProfileOpen(false);
        setMobileMenuOpen(false);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [page]);

  useEffect(() => {
    if (page !== 'home' || !heroAutoPlay) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const timer = window.setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6800);
    return () => window.clearInterval(timer);
  }, [page, heroAutoPlay]);

  const quickWhatsAppUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Portiva Logistics Consult, I would like an itemised quote for a shipment or transport request in Ghana.'
  )}`;

  const activeGuide = GUIDES.find((g) => g.id === activeGuideId);
  const darkHeader = page === 'home' && !scrolled;

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        {/* Adaptive Editorial Sticky Glass Header */}
        <header className={`site-header ${darkHeader ? 'is-dark-top' : 'is-scrolled'}`}>
          <div className="container header-inner">
            <a
              href="/"
              className="brand-btn"
              onClick={(e) => handleLinkClick(e, 'home')}
              aria-label="Portiva Logistics Consult Home"
            >
              <PortivaMark size={36} light={darkHeader} />
              <div>
                <div className="brand-name">Portiva Logistics Consult</div>
                <div className="brand-sub">ACCRA • TEMA • KIA</div>
              </div>
            </a>

            <nav className="desktop-nav" aria-label="Main navigation">
              {NAV_ITEMS.map((item) => {
                const isActive = page === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    className={`nav-link ${isActive ? 'active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => handleLinkClick(e, item.id)}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="header-nav-indicator"
                        className="nav-active-dot"
                        transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="header-actions">
              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noreferrer"
                className={`btn btn-sm ${darkHeader ? 'btn-outline-light' : 'btn-outline'}`}
              >
                <MessageCircle size={15} aria-hidden="true" /> WhatsApp
              </a>
              <a
                href="/quote"
                className={`btn btn-sm ${darkHeader ? 'btn-amber' : 'btn-primary'}`}
                onClick={(e) => handleLinkClick(e, 'quote', { quoteType: 'freight' })}
              >
                Request Quote
              </a>
            </div>

            <div className="mobile-header-right">
              <a
                href="/quote"
                className={`btn btn-xs ${darkHeader ? 'btn-amber' : 'btn-primary'}`}
                onClick={(e) => handleLinkClick(e, 'quote', { quoteType: 'freight' })}
              >
                Quote
              </a>
              <button
                type="button"
                className="mobile-toggle"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((v) => !v)}
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          <div
            className="scroll-progress-bar"
            style={{ width: `${scrollProgress}%` }}
            aria-hidden="true"
          />
        </header>

        {/* Full-Screen Luxury Dark Maritime Mobile Drawer */}
        <MobileDrawer
          open={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
          navItems={NAV_ITEMS}
          activePage={page}
          onNavigate={(nextPage, opts) => navigate(nextPage, opts)}
          onOpenProfile={() => setProfileOpen(true)}
          whatsappUrl={quickWhatsAppUrl}
        />

        {/* Smooth Page Transitions */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${page}-${activeGuideId || 'root'}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            {/* PAGE: HOME */}
            {page === 'home' && (
              <main>
                {/* CHAPTER 1: MONUMENTAL FULL-BLEED CINEMA HERO */}
                <section className="hero-cinema hero-flagship" aria-label="Portiva Logistics Consult Accra Overview">
                  <div className="hero-cinema-bg">
                    {HERO_SLIDES.map((slide, idx) => (
                      <img
                        key={slide.id}
                        src={slide.image}
                        alt={slide.alt}
                        width={slide.width}
                        height={slide.height}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        fetchPriority={idx === 0 ? 'high' : 'auto'}
                        decoding="async"
                        className={`hero-slide-img editorial-img ${idx === heroIdx ? 'is-active' : ''}`}
                      />
                    ))}
                    <div className="hero-cinema-overlay" />
                    <div className="hero-cinema-glow" />
                    <div className="hero-grain" aria-hidden="true" />
                  </div>

                  <div className="container hero-flagship-inner">
                    {/* Top Architectural Telemetry Hairline */}
                    <div className="hero-top-telemetry">
                      <span className="hero-coords">
                        <span className="pulse-green" aria-hidden="true" />
                        05°36′N 00°11′W • ACCRA, GHANA
                      </span>
                      <span className="hero-gateway-tag">{HERO_SLIDES[heroIdx].location}</span>
                    </div>

                    {/* Monumental Editorial Display Typography */}
                    <div className="hero-editorial-center">
                      <motion.h1
                        className="hero-monumental-h1"
                        initial={{ opacity: 0, y: 22 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                      >
                        Move goods into and across Ghana{' '}
                        <em>without the usual stories.</em>
                      </motion.h1>

                      <motion.div
                        className="hero-sub-split"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="hero-cinema-lead">
                          Freight, ICUMS customs prep, warehousing, haulage, and corporate fleet
                          from Accra — itemised cedi quotes and one coordinator who answers.
                        </p>

                        <div className="hero-scene-switcher" role="tablist" aria-label="Switch hero scene">
                          {HERO_SLIDES.map((slide, idx) => (
                            <button
                              key={slide.id}
                              type="button"
                              role="tab"
                              aria-selected={idx === heroIdx}
                              className={`hero-scene-btn ${idx === heroIdx ? 'is-active' : ''}`}
                              onClick={() => {
                                setHeroIdx(idx);
                                setHeroAutoPlay(false);
                              }}
                            >
                              <span className="hero-scene-num">0{idx + 1}</span>
                              <span>{slide.label}</span>
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    </div>

                    {/* Full-Width Architectural Command Bar */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <HeroCommandBar onStartQuote={(svc) => navigate('quote', { quoteType: svc })} />
                    </motion.div>
                  </div>

                  {/* Kinetic Route Marquee */}
                  <div className="marquee-bar" aria-label="Active Ghana and international trade corridors">
                    <div className="marquee-track">
                      {[...MARQUEE_ROUTES, ...MARQUEE_ROUTES].map((route, i) => (
                        <span className="marquee-item" key={`${route}-${i}`}>
                          <span className="marquee-dot" aria-hidden="true" />
                          {route}
                        </span>
                      ))}
                    </div>
                  </div>
                </section>

                {/* CHAPTER 2: EDITORIAL FIVE-DIVISION INDEX (ZERO BOXED CARDS) */}
                <section className="section section-editorial">
                  <div className="container">
                    <Reveal>
                      <div className="editorial-section-head">
                        <div>
                          <div className="eyebrow">01 / FIVE CORE DIVISIONS</div>
                          <h2 className="editorial-h2">Five practical divisions. One accountable firm.</h2>
                        </div>
                        <div className="editorial-head-right">
                          <p className="lead">
                            Explore every division below — from Tema containers and KIA air freight
                            to Accra storage and executive 4x4 fleets.
                          </p>
                          <a
                            href="/services"
                            className="text-link-btn"
                            style={{ marginTop: 12 }}
                            onClick={(e) => handleLinkClick(e, 'services')}
                          >
                            View Full Services Scope <ArrowRight size={15} />
                          </a>
                        </div>
                      </div>
                    </Reveal>

                    <Reveal delay={60}>
                      <ServiceShowcase
                        onQuoteService={(preset) => navigate('quote', { quoteType: preset })}
                        onViewAll={() => navigate('services')}
                      />
                    </Reveal>
                  </div>
                </section>

                {/* CHAPTER 3: PINNED SCROLL-DRIVEN STORY ("PORT TO DOOR") */}
                <section className="section section-navy section-story">
                  <div className="container">
                    <Reveal>
                      <div className="editorial-section-head is-dark">
                        <div>
                          <div className="eyebrow">02 / PORT TO DOOR EXECUTION</div>
                          <h2 className="editorial-h2">Four disciplined stages. Zero port drama.</h2>
                        </div>
                        <p className="lead">
                          Scroll through how every Tema Port, KIA, and upcountry consignment moves
                          from overseas paperwork to signed doorstep handover.
                        </p>
                      </div>
                    </Reveal>

                    <PortToDoorStory
                      onStartQuote={(preset) => navigate('quote', { quoteType: preset })}
                    />
                  </div>
                </section>

                {/* CHAPTER 4: INTERACTIVE GHANA IMPORTER STUDIO (LANDED COST + READINESS) */}
                <section className="section section-subtle">
                  <div className="container">
                    <Reveal>
                      <LandedCostStudio
                        onBookQuote={(preset) => navigate('quote', { quoteType: preset })}
                      />
                    </Reveal>
                  </div>
                </section>

                {/* CHAPTER 5: PRECISION GHANA & GLOBAL CARTOGRAPHY */}
                <section className="section section-navy">
                  <div className="container">
                    <Reveal>
                      <div className="editorial-section-head is-dark">
                        <div>
                          <div className="eyebrow">04 / GHANA OPERATIONS NETWORK</div>
                          <h2 className="editorial-h2">Tema, KIA, Accra & every major corridor.</h2>
                        </div>
                        <p className="lead">
                          Select any hub to inspect GPS coordinates, pre-arrival clearing windows,
                          and regional road haulage links.
                        </p>
                      </div>
                    </Reveal>

                    <Reveal delay={60}>
                      <GhanaCorridorMap
                        onQuoteHub={(quoteType) => navigate('quote', { quoteType })}
                      />
                    </Reveal>
                  </div>
                </section>

                {/* CHAPTER 6: EDITORIAL LOOKBOOK ("IN ACTION ACROSS GHANA") */}
                <section className="section">
                  <div className="container">
                    <Reveal>
                      <div className="editorial-section-head">
                        <div>
                          <div className="eyebrow">05 / FIELD OPERATIONS LOOKBOOK</div>
                          <h2 className="editorial-h2">In action across Ghana.</h2>
                        </div>
                        <div className="editorial-head-right">
                          <p className="lead">
                            Filter by operation or tap any photograph to open the full-screen
                            viewer.
                          </p>
                        </div>
                      </div>
                    </Reveal>

                    <Reveal delay={60}>
                      <OperationsGallery
                        onQuoteService={(preset) => navigate('quote', { quoteType: preset })}
                      />
                    </Reveal>
                  </div>
                </section>

                {/* CHAPTER 7: GHANA GUIDES + HAIRLINE FAQ */}
                <section className="section section-subtle">
                  <div className="container">
                    <Reveal>
                      <div className="section-head-row">
                        <div>
                          <div className="eyebrow">06 / GHANA LOGISTICS GUIDES</div>
                          <h2 className="editorial-h2">Straight notes before you ship.</h2>
                        </div>
                        <a
                          href="/guides"
                          className="btn btn-outline"
                          onClick={(e) => handleLinkClick(e, 'guides')}
                        >
                          All Guides <ArrowRight size={15} />
                        </a>
                      </div>
                    </Reveal>

                    <div className="grid-3 guides-snap-grid">
                      {GUIDES.map((g, idx) => (
                        <Reveal key={g.id} delay={idx * 60}>
                          <article className="guide-card has-media" style={{ height: '100%' }}>
                            <div className="guide-card-media">
                              <img
                                src={g.image}
                                alt={g.imageAlt}
                                loading="lazy"
                                decoding="async"
                                className="editorial-img"
                              />
                              <span className="guide-card-badge">{g.readTime}</span>
                            </div>
                            <div className="guide-card-body">
                              <div>
                                <div className="card-tag">{g.category}</div>
                                <h3>{g.title}</h3>
                                <p>{g.summary}</p>
                              </div>
                              <div className="guide-card-foot">
                                <a
                                  href={`/guides/${g.id}`}
                                  className="text-link-btn"
                                  onClick={(e) => handleLinkClick(e, 'guides', { guideId: g.id })}
                                >
                                  <BookOpen size={15} aria-hidden="true" /> Read Guide{' '}
                                  <ArrowRight size={14} />
                                </a>
                              </div>
                            </div>
                          </article>
                        </Reveal>
                      ))}
                    </div>

                    {/* Verbatim FAQ Accordion (synced with FAQPage JSON-LD) */}
                    <div style={{ marginTop: 76, maxWidth: 900 }}>
                      <Reveal>
                        <div className="eyebrow">FREQUENTLY ASKED QUESTIONS</div>
                        <h2 className="editorial-h2" style={{ marginBottom: 10 }}>
                          Straight answers on quotes, clearing & fleet.
                        </h2>
                      </Reveal>
                      <Reveal delay={50}>
                        <FaqAccordion />
                      </Reveal>
                    </div>
                  </div>
                </section>

                {/* CHAPTER 8: MONUMENTAL CLOSING STATEMENT BAND */}
                <section className="section-finale">
                  <div className="container finale-inner">
                    <Reveal>
                      <div className="eyebrow" style={{ color: '#f3b559' }}>
                        ACCRA • TEMA PORT • KIA • COMPLIANCE & PROCUREMENT
                      </div>
                      <h2 className="finale-h2">
                        Ready to move cargo properly <em>without guesswork?</em>
                      </h2>
                      <p className="finale-sub">
                        Aligned with Ghana’s ORC, GRA ICUMS, and Ghana Shippers’ Authority
                        guidelines — working strictly through appropriately licensed partners where
                        specialised authorisation is required.
                      </p>
                      <div className="finale-actions">
                        <a
                          href="/quote"
                          className="btn btn-amber"
                          onClick={(e) => handleLinkClick(e, 'quote', { quoteType: 'freight' })}
                        >
                          Request an Itemised Quote <ArrowRight size={16} />
                        </a>
                        <button
                          type="button"
                          className="btn btn-outline-light"
                          onClick={() => setProfileOpen(true)}
                        >
                          <FileText size={16} aria-hidden="true" /> Company Profile (PDF)
                        </button>
                        <a
                          href={quickWhatsAppUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-glass-wa"
                        >
                          <MessageCircle size={16} aria-hidden="true" /> WhatsApp Accra Desk
                        </a>
                      </div>
                    </Reveal>
                  </div>
                </section>
              </main>
            )}

            {/* PAGE: SERVICES */}
            {page === 'services' && (
              <main>
                <section className="page-banner">
                  <div className="container">
                    <div className="eyebrow" style={{ color: '#f3b559' }}>OUR FIVE SERVICES</div>
                    <h1>Practical logistics across Accra, Tema Port, KIA & all 16 regions.</h1>
                    <p>
                      Engage Portiva for a single shipment or bring freight, ICUMS preparation,
                      storage, haulage, and corporate fleet under one coordinator.
                    </p>
                  </div>
                </section>

                <section className="section">
                  <div className="container">
                    {SERVICES.map((svc) => (
                      <article className="service-detail-card" id={svc.id} key={svc.id}>
                        <div className="service-detail-media-row">
                          <div className="service-detail-media-col">
                            <div className="service-detail-img">
                              <img
                                src={svc.image}
                                alt={svc.imageAlt}
                                loading="lazy"
                                decoding="async"
                                className="editorial-img"
                              />
                            </div>
                            {svc.gallery && svc.gallery.length > 1 && (
                              <div className="service-mini-strip">
                                {svc.gallery.slice(1).map((img) => (
                                  <img
                                    key={img.src}
                                    src={img.src}
                                    alt={img.alt}
                                    loading="lazy"
                                    decoding="async"
                                    className="editorial-img"
                                  />
                                ))}
                              </div>
                            )}
                          </div>
                          <div className="service-detail-inner">
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                              <span className="service-code">
                                SERVICE {svc.code} • {svc.badge}
                              </span>
                              <span style={{ fontSize: '0.82rem', color: 'var(--ink-500)', fontWeight: 600 }}>
                                {svc.metricValue}
                              </span>
                            </div>
                            <h2>{svc.title}</h2>
                            <p style={{ margin: '0 0 16px', color: 'var(--ink-700)' }}>{svc.summary}</p>
                            <ul className="check-list" style={{ marginTop: 0 }}>
                              {svc.deliverables.map((d) => (
                                <li key={d}>
                                  <CheckCircle2 size={16} className="check-icon" aria-hidden="true" />
                                  <span>{d}</span>
                                </li>
                              ))}
                            </ul>
                            <div className="service-detail-foot">
                              <span style={{ fontSize: '0.84rem', color: 'var(--ink-500)' }}>
                                <strong>Ideal for:</strong> {svc.idealFor}
                              </span>
                              <a
                                href="/quote"
                                className="btn btn-primary btn-sm"
                                onClick={(e) => handleLinkClick(e, 'quote', { quoteType: svc.quotePreset })}
                              >
                                {svc.ctaLabel} <ArrowRight size={14} />
                              </a>
                            </div>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              </main>
            )}

            {/* PAGE: QUOTE BUILDER */}
            {page === 'quote' && (
              <main>
                <section className="page-banner">
                  <div className="container">
                    <div className="eyebrow" style={{ color: '#f3b559' }}>SMART QUOTE BUILDER</div>
                    <h1>Tell us what you are moving. Get itemised figures.</h1>
                    <p>
                      Statutory GRA duties, terminal fees, haulage, and Portiva’s service fee are
                      always separated clearly before work begins.
                    </p>
                  </div>
                </section>

                <section className="section">
                  <div className="container">
                    <QuoteBuilder initialType={quotePreset} />
                  </div>
                </section>
              </main>
            )}

            {/* PAGE: GHANA GUIDES */}
            {page === 'guides' && (
              <main>
                <section className="page-banner">
                  <div className="container">
                    <div className="eyebrow" style={{ color: '#f3b559' }}>GHANA LOGISTICS GUIDES</div>
                    <h1>{activeGuide ? activeGuide.title : 'Field notes from Accra, Tema Port & KIA.'}</h1>
                    <p>
                      {activeGuide
                        ? activeGuide.summary
                        : 'Plain-English guidance for importers and SMEs on avoiding demurrage, checking documents, and modelling landed cost.'}
                    </p>
                  </div>
                </section>

                <section className="section">
                  <div className="container">
                    {activeGuide ? (
                      <article className="guide-article">
                        <a
                          href="/guides"
                          className="text-link-btn"
                          style={{ marginBottom: 20 }}
                          onClick={(e) => handleLinkClick(e, 'guides')}
                        >
                          <ArrowLeft size={15} /> Back to All Guides
                        </a>

                        <div className="guide-article-hero">
                          <img
                            src={activeGuide.image}
                            alt={activeGuide.imageAlt}
                            loading="eager"
                            decoding="async"
                            className="editorial-img"
                          />
                        </div>

                        <div className="card-tag">
                          {activeGuide.category} • {activeGuide.readTime}
                        </div>
                        <h2 className="guide-article-title">{activeGuide.title}</h2>
                        <p className="lead" style={{ marginBottom: 24 }}>{activeGuide.summary}</p>

                        {activeGuide.sections.map((sec) => (
                          <section key={sec.heading}>
                            <h3>{sec.heading}</h3>
                            <p style={{ color: 'var(--ink-700)', margin: '0 0 14px' }}>{sec.text}</p>
                          </section>
                        ))}

                        <div className="guide-takeaway">
                          <div style={{ fontWeight: 700, color: 'var(--navy-900)', marginBottom: 6 }}>
                            Need a pre-shipment check?
                          </div>
                          <p style={{ margin: '0 0 14px', fontSize: '0.94rem', color: 'var(--ink-700)' }}>
                            {activeGuide.takeaway}
                          </p>
                          <a
                            href="/quote"
                            className="btn btn-primary btn-sm"
                            onClick={(e) => handleLinkClick(e, 'quote', { quoteType: 'customs' })}
                          >
                            Send Documents for Review <ArrowRight size={14} />
                          </a>
                        </div>
                      </article>
                    ) : (
                      <div className="grid-3" style={{ marginTop: 0 }}>
                        {GUIDES.map((g) => (
                          <article className="guide-card has-media" key={g.id}>
                            <div className="guide-card-media">
                              <img
                                src={g.image}
                                alt={g.imageAlt}
                                loading="lazy"
                                decoding="async"
                                className="editorial-img"
                              />
                              <span className="guide-card-badge">{g.readTime}</span>
                            </div>
                            <div className="guide-card-body">
                              <div>
                                <div className="card-tag">{g.category}</div>
                                <h2>{g.title}</h2>
                                <p>{g.summary}</p>
                              </div>
                              <div className="guide-card-foot">
                                <a
                                  href={`/guides/${g.id}`}
                                  className="text-link-btn"
                                  onClick={(e) => handleLinkClick(e, 'guides', { guideId: g.id })}
                                >
                                  <BookOpen size={15} aria-hidden="true" /> Read Full Guide{' '}
                                  <ArrowRight size={14} />
                                </a>
                              </div>
                            </div>
                          </article>
                        ))}
                      </div>
                    )}
                  </div>
                </section>
              </main>
            )}

            {/* PAGE: ABOUT & STANDARDS */}
            {page === 'about' && (
              <main>
                <section className="page-banner">
                  <div className="container">
                    <div className="eyebrow" style={{ color: '#f3b559' }}>ABOUT PORTIVA LOGISTICS CONSULT</div>
                    <h1>An Accra team built to get the basics right.</h1>
                    <p>
                      Direct single-coordinator ownership paired with appropriately licensed
                      partners across Ghana’s ports, warehouses, and highways.
                    </p>
                  </div>
                </section>

                <section className="section">
                  <div className="container">
                    <div className="grid-2" style={{ marginTop: 0 }}>
                      <div className="card">
                        <div className="card-tag">OUR VISION</div>
                        <h2>Where we are heading</h2>
                        <p>
                          To be the logistics firm Ghanaian businesses, importers, and institutions
                          call first when cargo, warehousing, or corporate travel must run cleanly
                          across Ghana and ECOWAS corridors.
                        </p>
                      </div>
                      <div className="card">
                        <div className="card-tag">OUR MISSION</div>
                        <h2>What we focus on daily</h2>
                        <p>
                          Removing guesswork, avoidable demurrage, and hidden fees through early
                          document checks, itemised cedi quotes, and direct follow-through.
                        </p>
                      </div>
                    </div>

                    <div style={{ marginTop: 52 }}>
                      <div className="eyebrow">FIVE OPERATING STANDARDS</div>
                      <h2 className="section-h2">How every assignment runs.</h2>
                      <div className="grid-3">
                        {PRINCIPLES.map((p, idx) => (
                          <div className="card hover-lift" key={p.title}>
                            <div className="card-tag">RULE 0{idx + 1}</div>
                            <h3>{p.title}</h3>
                            <p>{p.body}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div style={{ marginTop: 52 }}>
                      <div className="eyebrow">ENGAGEMENT MODELS</div>
                      <h2 className="section-h2">Flexible terms built around your operations.</h2>
                      <div className="grid-2">
                        {ENGAGEMENT_MODELS.map((m) => (
                          <div className="card" key={m.name}>
                            <h3>{m.name}</h3>
                            <p style={{ marginBottom: 6 }}>
                              <strong>Best for:</strong> {m.bestFor}
                            </p>
                            <p>{m.detail}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div style={{ marginTop: 52 }}>
                      <div className="eyebrow">SECTORS SERVED</div>
                      <h2 className="section-h2">Commercial, institutional, and diaspora clients.</h2>
                      <div className="sector-pills">
                        {CLIENT_SECTORS.map((s) => (
                          <span className="sector-pill" key={s}>
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="card" style={{ marginTop: 48, background: 'var(--bg-subtle)' }}>
                      <div className="eyebrow">COMPLIANCE & LICENSED PARTNERS</div>
                      <h2 className="section-h2">Clear about how we operate in Ghana.</h2>
                      <p className="lead" style={{ maxWidth: '72ch' }}>
                        Portiva Logistics Consult operates in line with Ghana’s Office of the
                        Registrar of Companies (ORC), Ghana Revenue Authority (GRA) tax and ICUMS
                        customs procedures, and Ghana Shippers’ Authority guidelines. Where
                        specialised regulatory authorisation is required — such as customs house
                        agency or specialised heavy haulage — we work strictly through appropriately
                        licensed and authorised partners while maintaining direct accountability to
                        you.
                      </p>
                      <div style={{ marginTop: 22 }}>
                        <button type="button" className="btn btn-primary" onClick={() => setProfileOpen(true)}>
                          <FileText size={16} aria-hidden="true" /> Printable Company Profile (PDF)
                        </button>
                      </div>
                    </div>
                  </div>
                </section>
              </main>
            )}

            {/* PAGE: CONTACT */}
            {page === 'contact' && (
              <main>
                <section className="page-banner">
                  <div className="container">
                    <div className="eyebrow" style={{ color: '#f3b559' }}>ACCRA OPERATIONS DESK</div>
                    <h1>Speak directly with a coordinator in Accra.</h1>
                    <p>
                      Share your shipping papers, upcountry haulage route, or KIA travel schedule
                      for a clear itemised breakdown.
                    </p>
                  </div>
                </section>

                <section className="section">
                  <div className="container">
                    <div className="grid-3" style={{ marginTop: 0 }}>
                      <div className="card">
                        <div className="card-tag">PHONE & WHATSAPP</div>
                        <h2>{COMPANY_INFO.phoneDisplay}</h2>
                        <p style={{ marginBottom: 16 }}>
                          Fastest way to send a Commercial Invoice, Packing List, or dispatch brief.
                        </p>
                        <a href={quickWhatsAppUrl} target="_blank" rel="noreferrer" className="btn btn-whatsapp btn-sm">
                          <MessageCircle size={15} aria-hidden="true" /> Message on WhatsApp
                        </a>
                      </div>

                      <div className="card">
                        <div className="card-tag">EMAIL</div>
                        <h2 style={{ wordBreak: 'break-word', fontSize: '1.22rem' }}>{COMPANY_INFO.email}</h2>
                        <p style={{ marginBottom: 16 }}>
                          For formal quotes, corporate vendor onboarding, and monthly account terms.
                        </p>
                        <a href={`mailto:${COMPANY_INFO.email}`} className="btn btn-outline btn-sm">
                          <Mail size={15} aria-hidden="true" /> Send Email
                        </a>
                      </div>

                      <div className="card">
                        <div className="card-tag">HEAD OFFICE & HOURS</div>
                        <h2>Accra, Ghana</h2>
                        <p style={{ marginBottom: 8 }}>
                          <MapPin size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }} aria-hidden="true" />
                          {COMPANY_INFO.address} • GPS: {COMPANY_INFO.digitalAddress}
                        </p>
                        <p style={{ fontSize: '0.86rem' }}>
                          {COMPANY_INFO.hoursWeekday}
                          <br />
                          {COMPANY_INFO.hoursSaturday}
                        </p>
                      </div>
                    </div>

                    <div style={{ marginTop: 48 }}>
                      <h2 className="section-h2">Build a structured quote brief</h2>
                      <p className="lead" style={{ marginBottom: 26 }}>
                        Generate a reference code and send your request in one tap.
                      </p>
                      <QuoteBuilder initialType={quotePreset} />
                    </div>
                  </div>
                </section>
              </main>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Footer */}
        <footer className="site-footer">
          <div className="container">
            <div className="footer-grid">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                  <PortivaMark size={36} light />
                  <div style={{ fontWeight: 700, color: '#ffffff', fontSize: '1.02rem' }}>
                    Portiva Logistics Consult
                  </div>
                </div>
                <p style={{ fontSize: '0.89rem', margin: '0 0 14px', maxWidth: '34ch' }}>
                  {COMPANY_INFO.tagline}
                </p>
                <div className="utility-mono" style={{ color: 'rgba(255,255,255,0.62)' }}>
                  ACCRA • TEMA PORT • KIA • GHANA
                </div>
              </div>

              <div>
                <h3 className="footer-heading">Navigation</h3>
                <ul className="footer-links">
                  {NAV_ITEMS.map((item) => (
                    <li key={item.id}>
                      <a href={item.href} onClick={(e) => handleLinkClick(e, item.id)}>
                        {item.label}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a href="/quote" onClick={(e) => handleLinkClick(e, 'quote')}>
                      Request a Quote
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="footer-heading">Services</h3>
                <ul className="footer-links">
                  {SERVICES.map((svc) => (
                    <li key={svc.id}>
                      <a
                        href={`/services#${svc.id}`}
                        onClick={(e) => handleLinkClick(e, 'quote', { quoteType: svc.quotePreset })}
                      >
                        {svc.shortTitle}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="footer-heading">Accra Office</h3>
                <ul className="footer-links">
                  <li>{COMPANY_INFO.address}</li>
                  <li>GhanaPostGPS: {COMPANY_INFO.digitalAddress}</li>
                  <li>{COMPANY_INFO.phoneDisplay}</li>
                  <li>
                    <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a>
                  </li>
                  <li style={{ marginTop: 8 }}>
                    <button
                      type="button"
                      style={{ color: '#f3b559', fontWeight: 600 }}
                      onClick={() => setProfileOpen(true)}
                    >
                      Company Profile (PDF) →
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            <div className="footer-bottom">
              <span>© {new Date().getFullYear()} Portiva Logistics Consult. Accra, Ghana.</span>
              <span>Licensed partner channels • ORC • GRA ICUMS • Ghana Shippers’ Authority</span>
            </div>
          </div>
        </footer>

        {/* Desktop Floating WhatsApp CTA + Mobile Frosted Bottom Action Dock */}
        {showFloatingWa && (
          <>
            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp floating-wa floating-wa-desktop"
              aria-label="Chat with Portiva Logistics Consult on WhatsApp"
            >
              <MessageCircle size={18} aria-hidden="true" /> WhatsApp Accra Desk
            </a>

            <div className="mobile-bottom-dock" role="region" aria-label="Quick mobile actions">
              <a
                href="/quote"
                className="dock-btn dock-btn-amber"
                onClick={(e) => handleLinkClick(e, 'quote', { quoteType: 'freight' })}
              >
                Quote <ArrowRight size={14} aria-hidden="true" />
              </a>
              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noreferrer"
                className="dock-btn dock-btn-wa"
              >
                <MessageCircle size={15} aria-hidden="true" /> WhatsApp
              </a>
              <button
                type="button"
                className="dock-btn-icon"
                aria-label="Scroll back to top"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                <ArrowUp size={16} />
              </button>
            </div>
          </>
        )}

        {/* Printable Company Profile Modal */}
        <CompanyProfileModal open={profileOpen} onClose={() => setProfileOpen(false)} />
      </div>
    </MotionConfig>
  );
}

export default App;

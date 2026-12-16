import React, { useState, useEffect, useCallback } from 'react';
import { MotionConfig, motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowLeft,
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  Clock,
  FileText,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  ShieldCheck,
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
import { ServicesMegaMenu } from './components/ServicesMegaMenu';
import { ServiceDetailPage } from './components/ServiceDetailPage';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'services', label: 'Services', href: '/services', hasMega: true },
  { id: 'guides', label: 'Ghana Guides', href: '/guides' },
  { id: 'about', label: 'About', href: '/about' },
  { id: 'contact', label: 'Contact', href: '/contact' },
];

function parsePath(pathname) {
  const clean = (pathname || '/').replace(/\/+$/, '') || '/';
  if (clean === '/services') return { page: 'services', guideId: null, serviceSlug: null };
  if (clean.startsWith('/services/')) {
    const slug = clean.slice('/services/'.length);
    const match = SERVICES.find((s) => s.slug === slug || s.id === slug);
    if (match) return { page: 'service-detail', guideId: null, serviceSlug: match.slug };
    return { page: 'services', guideId: null, serviceSlug: null };
  }
  if (clean === '/quote') return { page: 'quote', guideId: null, serviceSlug: null };
  if (clean === '/about') return { page: 'about', guideId: null, serviceSlug: null };
  if (clean === '/contact') return { page: 'contact', guideId: null, serviceSlug: null };
  if (clean === '/guides') return { page: 'guides', guideId: null, serviceSlug: null };
  if (clean.startsWith('/guides/')) {
    const slug = clean.slice('/guides/'.length);
    const exists = GUIDES.some((g) => g.id === slug);
    return { page: 'guides', guideId: exists ? slug : null, serviceSlug: null };
  }
  return { page: 'home', guideId: null, serviceSlug: null };
}

function routePath(page, guideId, serviceSlug) {
  if (page === 'service-detail' && serviceSlug) return `/services/${serviceSlug}`;
  if (page === 'guides' && guideId) return `/guides/${guideId}`;
  return PAGE_SEO[page]?.path || '/';
}

function PageCinemaHero({ eyebrow, title, accent, lead, image, imageAlt, children, objectPosition }) {
  return (
    <section className="subpage-cinema-hero">
      <div className="svc-hero-bg">
        <img
          src={image}
          alt={imageAlt}
          fetchPriority="high"
          decoding="async"
          className="editorial-img svc-hero-img"
          style={objectPosition ? { objectPosition } : undefined}
        />
        <div className="svc-hero-overlay" />
        <div className="hero-grain" aria-hidden="true" />
      </div>
      <div className="container subpage-cinema-inner">
        <motion.div
          className="eyebrow"
          style={{ color: '#f3b559' }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {eyebrow}
        </motion.div>
        <motion.h1
          className="subpage-cinema-h1"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.52, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
        >
          {title} {accent && <em>{accent}</em>}
        </motion.h1>
        {lead && (
          <motion.p
            className="subpage-cinema-lead"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.09, ease: [0.22, 1, 0.36, 1] }}
          >
            {lead}
          </motion.p>
        )}
        {children}
      </div>
    </section>
  );
}

export function App() {
  const initialRoute =
    typeof window !== 'undefined'
      ? parsePath(window.location.pathname)
      : { page: 'home', guideId: null, serviceSlug: null };

  const [page, setPage] = useState(initialRoute.page);
  const [quotePreset, setQuotePreset] = useState('freight');
  const [activeGuideId, setActiveGuideId] = useState(initialRoute.guideId);
  const [activeServiceSlug, setActiveServiceSlug] = useState(initialRoute.serviceSlug);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showFloatingWa, setShowFloatingWa] = useState(false);
  const [heroIdx, setHeroIdx] = useState(0);
  const [heroAutoPlay, setHeroAutoPlay] = useState(true);
  const [activeModelIdx, setActiveModelIdx] = useState(0);
  const [accraTime, setAccraTime] = useState('');

  const navigate = useCallback((nextPage, opts = {}) => {
    const nextGuideId = nextPage === 'guides' ? opts.guideId || null : null;
    const nextServiceSlug = nextPage === 'service-detail' ? opts.serviceSlug || SERVICES[0].slug : null;

    setPage(nextPage);
    setActiveGuideId(nextGuideId);
    setActiveServiceSlug(nextServiceSlug);
    setMegaOpen(false);
    setMobileMenuOpen(false);

    if (opts.quoteType) {
      setQuotePreset(opts.quoteType);
    }

    const nextUrl = routePath(nextPage, nextGuideId, nextServiceSlug);
    if (typeof window !== 'undefined' && window.location.pathname !== nextUrl) {
      window.history.pushState(
        { page: nextPage, guideId: nextGuideId, serviceSlug: nextServiceSlug },
        '',
        nextUrl
      );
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
      setActiveServiceSlug(parsed.serviceSlug);
      setMegaOpen(false);
      setMobileMenuOpen(false);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Live Accra GMT clock for Contact desk telemetry
  useEffect(() => {
    const updateClock = () => {
      try {
        const fmt = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Africa/Accra',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setAccraTime(`${fmt} GMT`);
      } catch {
        setAccraTime('GMT');
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(id);
  }, []);

  // Dynamic SEO title, meta description & canonical URL across all pages + 5 services + 3 guides
  useEffect(() => {
    const activeGuide = activeGuideId ? GUIDES.find((g) => g.id === activeGuideId) : null;
    const activeService =
      page === 'service-detail' && activeServiceSlug
        ? SERVICES.find((s) => s.slug === activeServiceSlug)
        : null;

    const baseSeo = PAGE_SEO[page] || PAGE_SEO.home;
    const nextTitle = activeService
      ? activeService.seoTitle
      : activeGuide
      ? `${activeGuide.title} | Portiva Logistics Consult`
      : baseSeo.title;
    const nextDesc = activeService
      ? activeService.seoDescription
      : activeGuide
      ? activeGuide.summary
      : baseSeo.description;
    const nextCanonical = `${COMPANY_INFO.canonicalBase}${routePath(
      page,
      activeGuideId,
      activeServiceSlug
    )}`;

    document.title = nextTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', nextDesc);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', nextCanonical);
  }, [page, activeGuideId, activeServiceSlug]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      setScrollProgress(Math.min(100, Math.max(0, (y / maxScroll) * 100)));
      const heroThreshold = page === 'home' ? Math.max(window.innerHeight * 0.85, 620) : 340;
      setShowFloatingWa(y > heroThreshold);
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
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
  const activeService =
    SERVICES.find((s) => s.slug === activeServiceSlug) || SERVICES[0];

  // Dark glass header sits transparently over every cinema hero when at top & mega menu closed
  const darkHeader = !scrolled && !megaOpen;

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        {/* Adaptive Editorial Sticky Glass Header with Visual Services Mega Menu */}
        <header className={`site-header ${darkHeader ? 'is-dark-top' : 'is-scrolled'}`}>
          <div className="container header-inner">
            <a
              href="/"
              className="brand-btn"
              onClick={(e) => handleLinkClick(e, 'home')}
              onMouseEnter={() => setMegaOpen(false)}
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
                const isServicesActive =
                  item.id === 'services' && (page === 'services' || page === 'service-detail');
                const isActive = page === item.id || isServicesActive;

                if (item.hasMega) {
                  return (
                    <div
                      key={item.id}
                      className="nav-mega-wrap"
                      onMouseEnter={() => setMegaOpen(true)}
                    >
                      <button
                        type="button"
                        className={`nav-link nav-mega-trigger ${isActive || megaOpen ? 'active' : ''}`}
                        aria-expanded={megaOpen}
                        aria-haspopup="true"
                        onClick={() => setMegaOpen((v) => !v)}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          size={14}
                          className={`nav-chevron ${megaOpen ? 'is-open' : ''}`}
                          aria-hidden="true"
                        />
                        {isActive && (
                          <motion.span
                            layoutId="header-nav-indicator"
                            className="nav-active-dot"
                            transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                          />
                        )}
                      </button>
                    </div>
                  );
                }

                return (
                  <a
                    key={item.id}
                    href={item.href}
                    className={`nav-link ${isActive ? 'active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onMouseEnter={() => setMegaOpen(false)}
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

            <div className="header-actions" onMouseEnter={() => setMegaOpen(false)}>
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

          {/* Interactive Visual Services Mega Menu */}
          <ServicesMegaMenu
            open={megaOpen}
            activeServiceSlug={page === 'service-detail' ? activeServiceSlug : null}
            onClose={() => setMegaOpen(false)}
            onSelectService={(slug) => navigate('service-detail', { serviceSlug: slug })}
            onViewAllServices={() => navigate('services')}
            onQuoteService={(preset) => navigate('quote', { quoteType: preset })}
            onViewGuides={() => navigate('guides')}
            onOpenProfile={() => setProfileOpen(true)}
          />
        </header>

        {/* Full-Screen Luxury Dark Maritime Mobile Drawer with Expandable 5 Services */}
        <MobileDrawer
          open={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
          navItems={NAV_ITEMS}
          activePage={page}
          activeServiceSlug={page === 'service-detail' ? activeServiceSlug : null}
          onNavigate={(nextPage, opts) => navigate(nextPage, opts)}
          onOpenProfile={() => setProfileOpen(true)}
          whatsappUrl={quickWhatsAppUrl}
        />

        {/* Smooth Page Transitions */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${page}-${activeServiceSlug || ''}-${activeGuideId || 'root'}`}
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
                    <div className="hero-top-telemetry">
                      <span className="hero-coords">
                        <span className="pulse-green" aria-hidden="true" />
                        05°36′N 00°11′W • ACCRA, GHANA
                      </span>
                      <span className="hero-gateway-tag">{HERO_SLIDES[heroIdx].location}</span>
                    </div>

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

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <HeroCommandBar onStartQuote={(svc) => navigate('quote', { quoteType: svc })} />
                    </motion.div>
                  </div>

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

                {/* CHAPTER 2: EDITORIAL FIVE-DIVISION INDEX */}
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
                            Explore every division below — or open its dedicated page for workflows,
                            capabilities, and instant quoting.
                          </p>
                          <a
                            href="/services"
                            className="text-link-btn"
                            style={{ marginTop: 12 }}
                            onClick={(e) => handleLinkClick(e, 'services')}
                          >
                            All 5 Divisions Overview <ArrowRight size={15} />
                          </a>
                        </div>
                      </div>
                    </Reveal>

                    <Reveal delay={60}>
                      <ServiceShowcase
                        onQuoteService={(preset) => navigate('quote', { quoteType: preset })}
                        onViewAll={(slug) => navigate('service-detail', { serviceSlug: slug })}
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

                {/* CHAPTER 4: INTERACTIVE GHANA IMPORTER STUDIO */}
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

            {/* PAGE: DEDICATED INDIVIDUAL SERVICE DETAIL (/services/:slug) */}
            {page === 'service-detail' && (
              <ServiceDetailPage
                service={activeService}
                onNavigate={(nextPage, opts) => navigate(nextPage, opts)}
                onQuoteService={(preset) => navigate('quote', { quoteType: preset })}
              />
            )}

            {/* PAGE: SERVICES HUB (/services) — VISUAL ASYMMETRIC SHOWCASE */}
            {page === 'services' && (
              <main>
                <PageCinemaHero
                  eyebrow="FIVE CORE DIVISIONS • ACCRA, TEMA & KIA"
                  title="Five specialised operations."
                  accent="One accountable desk."
                  lead="Engage Portiva for a single shipment or bring freight, ICUMS prep, warehousing, haulage, and corporate fleet under one coordinator."
                  image="/images/optimized/tema-port-container-vessel.webp"
                  imageAlt="Container vessel arriving at berth alongside yellow gantry cranes"
                />

                <section className="section">
                  <div className="container">
                    <div className="services-hub-stack">
                      {SERVICES.map((svc, idx) => (
                        <Reveal key={svc.id} delay={idx * 50}>
                          <article className={`hub-showcase-row ${idx % 2 === 1 ? 'is-flipped' : ''}`}>
                            <a
                              href={`/services/${svc.slug}`}
                              className="hub-showcase-media"
                              onClick={(e) =>
                                handleLinkClick(e, 'service-detail', { serviceSlug: svc.slug })
                              }
                            >
                              <img
                                src={svc.image}
                                alt={svc.imageAlt}
                                loading="lazy"
                                decoding="async"
                                className="editorial-img"
                              />
                              <div className="hub-showcase-scrim" />
                              <span className="hub-showcase-num">{svc.code}</span>
                              <span className="hub-showcase-open" aria-hidden="true">
                                <ArrowUpRight size={18} />
                              </span>
                            </a>

                            <div className="hub-showcase-body">
                              <div className="card-tag">
                                DIVISION {svc.code} • {svc.badge}
                              </div>
                              <h2>{svc.title}</h2>
                              <p className="hub-showcase-summary">{svc.summary}</p>

                              <div className="hub-cap-pills">
                                {(svc.capabilities || []).map((c) => (
                                  <span key={c.title} className="hub-cap-pill">
                                    {c.title}
                                  </span>
                                ))}
                              </div>

                              <div className="hub-showcase-actions">
                                <a
                                  href={`/services/${svc.slug}`}
                                  className="btn btn-primary"
                                  onClick={(e) =>
                                    handleLinkClick(e, 'service-detail', { serviceSlug: svc.slug })
                                  }
                                >
                                  Explore Division <ArrowRight size={15} />
                                </a>
                                <button
                                  type="button"
                                  className="btn btn-outline"
                                  onClick={() => navigate('quote', { quoteType: svc.quotePreset })}
                                >
                                  Quick Quote
                                </button>
                              </div>
                            </div>
                          </article>
                        </Reveal>
                      ))}
                    </div>
                  </div>
                </section>
              </main>
            )}

            {/* PAGE: QUOTE BUILDER (/quote) */}
            {page === 'quote' && (
              <main>
                <PageCinemaHero
                  eyebrow="SMART QUOTE STUDIO • ITEMISED CEDI BREAKDOWN"
                  title="Tell us what you are moving."
                  accent="Get straight figures."
                  lead="Statutory GRA duties, terminal fees, haulage, and Portiva’s service fee always sit on separate lines in writing."
                  image="/images/optimized/hero-kia-air-cargo.webp"
                  imageAlt="Wide-body cargo aircraft on tarmac at dusk with staged freight pallets"
                >
                  <div className="subpage-hero-pills">
                    <span>GRA Duties Separated</span>
                    <span>Instant PTV-Q Reference</span>
                    <span>1-Tap WhatsApp & Email</span>
                  </div>
                </PageCinemaHero>

                <section className="section">
                  <div className="container">
                    <QuoteBuilder initialType={quotePreset} />
                  </div>
                </section>
              </main>
            )}

            {/* PAGE: GHANA GUIDES (/guides & /guides/:slug) */}
            {page === 'guides' && (
              <main>
                <PageCinemaHero
                  eyebrow={activeGuide ? `${activeGuide.category} • ${activeGuide.readTime}` : 'GHANA IMPORT & CORRIDOR GUIDES'}
                  title={activeGuide ? activeGuide.title : 'Field notes from Accra,'}
                  accent={activeGuide ? null : 'Tema Port & KIA.'}
                  lead={
                    activeGuide
                      ? activeGuide.summary
                      : 'Plain-English checks to stop avoidable demurrage, read port charges clearly, and calculate true landed cost.'
                  }
                  image={activeGuide ? activeGuide.image : '/images/optimized/tema-port-aerial-berth.webp'}
                  imageAlt={activeGuide ? activeGuide.imageAlt : 'Aerial view of container vessel berthed beneath gantry cranes'}
                />

                <section className="section">
                  <div className="container">
                    {activeGuide ? (
                      <article className="guide-article">
                        <a
                          href="/guides"
                          className="text-link-btn"
                          style={{ marginBottom: 24 }}
                          onClick={(e) => handleLinkClick(e, 'guides')}
                        >
                          <ArrowLeft size={15} /> Back to All Guides
                        </a>

                        {activeGuide.sections.map((sec) => (
                          <section key={sec.heading} className="guide-sec-block">
                            <h2>{sec.heading}</h2>
                            <p>{sec.text}</p>
                          </section>
                        ))}

                        <div className="guide-takeaway">
                          <div style={{ fontWeight: 700, color: 'var(--navy-900)', marginBottom: 6 }}>
                            Have a supplier preparing to ship?
                          </div>
                          <p style={{ margin: '0 0 14px', fontSize: '0.94rem', color: 'var(--ink-700)' }}>
                            {activeGuide.takeaway}
                          </p>
                          <a
                            href="/quote"
                            className="btn btn-primary btn-sm"
                            onClick={(e) => handleLinkClick(e, 'quote', { quoteType: 'customs' })}
                          >
                            Send Draft Papers for Pre-Check <ArrowRight size={14} />
                          </a>
                        </div>
                      </article>
                    ) : (
                      <div className="guides-editorial-layout">
                        {/* Featured Lead Guide */}
                        <Reveal>
                          <article className="guide-featured-card">
                            <a
                              href={`/guides/${GUIDES[0].id}`}
                              className="guide-featured-media"
                              onClick={(e) => handleLinkClick(e, 'guides', { guideId: GUIDES[0].id })}
                            >
                              <img
                                src={GUIDES[0].image}
                                alt={GUIDES[0].imageAlt}
                                loading="eager"
                                decoding="async"
                                className="editorial-img"
                              />
                              <span className="guide-card-badge">{GUIDES[0].readTime}</span>
                            </a>
                            <div className="guide-featured-body">
                              <div className="card-tag">FEATURED GUIDE • {GUIDES[0].category}</div>
                              <h2>{GUIDES[0].title}</h2>
                              <p>{GUIDES[0].summary}</p>
                              <a
                                href={`/guides/${GUIDES[0].id}`}
                                className="btn btn-primary btn-sm"
                                style={{ alignSelf: 'flex-start', marginTop: 18 }}
                                onClick={(e) => handleLinkClick(e, 'guides', { guideId: GUIDES[0].id })}
                              >
                                Read Featured Guide <ArrowRight size={14} />
                              </a>
                            </div>
                          </article>
                        </Reveal>

                        {/* Secondary Guides Deck */}
                        <div className="grid-2" style={{ marginTop: 28 }}>
                          {GUIDES.slice(1).map((g, idx) => (
                            <Reveal key={g.id} delay={idx * 70}>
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
                            </Reveal>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </section>
              </main>
            )}

            {/* PAGE: ABOUT & STANDARDS (/about) — VISUAL EDITORIAL MANIFESTO */}
            {page === 'about' && (
              <main>
                <PageCinemaHero
                  eyebrow="ABOUT PORTIVA LOGISTICS CONSULT • ACCRA, GHANA"
                  title="A focused Accra team"
                  accent="built to fix the basics."
                  lead="Single-coordinator accountability paired with appropriately licensed partners across Ghana’s ports, warehouses, and highways."
                  image="/images/optimized/tema-port-yard-coordinator.webp"
                  imageAlt="Port operations coordinator checking container release on laptop beside reach stacker"
                  objectPosition="center 22%"
                />

                {/* Editorial Split: Vision/Mission + Visual Duo Portrait */}
                <section className="section">
                  <div className="container">
                    <div className="about-manifesto-grid">
                      <Reveal>
                        <div className="about-manifesto-copy">
                          <div className="eyebrow">WHY WE EXIST</div>
                          <h2 className="editorial-h2" style={{ marginBottom: 18 }}>
                            Good logistics does not need big slogans. It needs discipline before
                            the ship docks.
                          </h2>
                          <div className="about-vm-stack">
                            <div className="about-vm-row">
                              <span className="about-vm-label">VISION</span>
                              <p>
                                To be the firm Ghanaian businesses, importers, and institutions
                                call first when cargo, storage, or corporate travel simply has to
                                run right across Ghana and ECOWAS.
                              </p>
                            </div>
                            <div className="about-vm-row">
                              <span className="about-vm-label">MISSION</span>
                              <p>
                                Removing guesswork, avoidable demurrage, and bundled fees through
                                early paper audits, itemised cedi quotes, and one coordinator who
                                owns your file.
                              </p>
                            </div>
                          </div>
                        </div>
                      </Reveal>

                      <Reveal delay={80}>
                        <div className="about-duo-collage">
                          <figure className="about-duo-main">
                            <img
                              src="/images/optimized/accra-freight-coordinator.webp"
                              alt="Portiva field coordinator managing container yard dispatch in Ghana"
                              loading="lazy"
                              decoding="async"
                              className="editorial-img"
                              style={{ objectPosition: 'center 18%' }}
                            />
                          </figure>
                          <figure className="about-duo-inset">
                            <img
                              src="/images/optimized/accra-warehouse-inventory-audit.webp"
                              alt="Warehouse supervisors checking inventory records on tablet"
                              loading="lazy"
                              decoding="async"
                              className="editorial-img"
                              style={{ objectPosition: 'center 20%' }}
                            />
                            <figcaption>ACCRA • TEMA • KIA FIELD COORDINATION</figcaption>
                          </figure>
                        </div>
                      </Reveal>
                    </div>
                  </div>
                </section>

                {/* Dark Maritime 5 Operating Rules */}
                <section className="section section-navy">
                  <div className="container">
                    <Reveal>
                      <div className="editorial-section-head is-dark">
                        <div>
                          <div className="eyebrow">FIVE OPERATING STANDARDS</div>
                          <h2 className="editorial-h2">Five rules you can hold us to.</h2>
                        </div>
                        <p className="lead">
                          Applied to every container, warehouse pallet, and KIA executive pickup.
                        </p>
                      </div>
                    </Reveal>

                    <div className="about-rules-grid">
                      {PRINCIPLES.map((p, idx) => (
                        <Reveal key={p.title} delay={idx * 55}>
                          <div className="about-rule-card">
                            <span className="about-rule-num">0{idx + 1}</span>
                            <h3>{p.title}</h3>
                            <p>{p.body}</p>
                          </div>
                        </Reveal>
                      ))}
                    </div>
                  </div>
                </section>

                {/* Interactive Engagement Models + Compliance Seal */}
                <section className="section section-subtle">
                  <div className="container">
                    <Reveal>
                      <div className="editorial-section-head">
                        <div>
                          <div className="eyebrow">WORKING ARRANGEMENTS</div>
                          <h2 className="editorial-h2">Terms built around your cash flow.</h2>
                        </div>
                        <div className="sector-pills" style={{ marginTop: 0 }}>
                          {CLIENT_SECTORS.slice(0, 5).map((s) => (
                            <span className="sector-pill" key={s}>
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    </Reveal>

                    <div className="about-models-grid">
                      {ENGAGEMENT_MODELS.map((m, idx) => {
                        const isActive = idx === activeModelIdx;
                        return (
                          <button
                            key={m.name}
                            type="button"
                            className={`about-model-card ${isActive ? 'is-active' : ''}`}
                            onClick={() => setActiveModelIdx(idx)}
                            onMouseEnter={() => setActiveModelIdx(idx)}
                          >
                            <span className="about-model-idx">MODEL 0{idx + 1}</span>
                            <h3>{m.name}</h3>
                            <p className="about-model-best">{m.bestFor}</p>
                            <p className="about-model-detail">{m.detail}</p>
                          </button>
                        );
                      })}
                    </div>

                    {/* Regulatory Honesty & Compliance Seal */}
                    <Reveal delay={70}>
                      <div className="compliance-seal-band">
                        <div className="compliance-seal-left">
                          <div className="compliance-badge">
                            <ShieldCheck size={18} aria-hidden="true" /> ORC • GRA ICUMS • GHANA SHIPPERS’ AUTHORITY
                          </div>
                          <h3>Transparent about how we operate in Ghana.</h3>
                          <p>
                            Where specialised regulatory licensing is required — such as customs
                            house agency or heavy haulage — Portiva works strictly through
                            appropriately licensed and authorised partners while keeping single-point
                            accountability to you.
                          </p>
                        </div>
                        <div className="compliance-seal-actions">
                          <button
                            type="button"
                            className="btn btn-amber"
                            onClick={() => setProfileOpen(true)}
                          >
                            <FileText size={16} aria-hidden="true" /> Company Profile (PDF)
                          </button>
                          <a
                            href="/quote"
                            className="btn btn-outline-light"
                            onClick={(e) => handleLinkClick(e, 'quote')}
                          >
                            Request Quote <ArrowRight size={15} />
                          </a>
                        </div>
                      </div>
                    </Reveal>
                  </div>
                </section>
              </main>
            )}

            {/* PAGE: CONTACT (/contact) — LIVE ACCRA DESK */}
            {page === 'contact' && (
              <main>
                <PageCinemaHero
                  eyebrow="ACCRA OPERATIONS DESK • DIRECT COORDINATOR"
                  title="Speak directly with"
                  accent="our desk in Accra."
                  lead="Send draft shipping papers, an upcountry haulage route, or a KIA flight schedule for an itemised cedi quote."
                  image="/images/optimized/accra-customs-desk-support.webp"
                  imageAlt="Accra logistics support coordinator assisting importers at desk"
                  objectPosition="center 22%"
                >
                  <div className="subpage-hero-pills">
                    <span>
                      <Clock size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} />
                      Accra Local Time: {accraTime || 'GMT'}
                    </span>
                    <span>{COMPANY_INFO.hoursWeekday}</span>
                  </div>
                </PageCinemaHero>

                <section className="section">
                  <div className="container">
                    <div className="contact-channels-grid">
                      <a
                        href={quickWhatsAppUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="contact-channel-card is-wa"
                      >
                        <div className="contact-ch-top">
                          <span className="card-tag" style={{ margin: 0 }}>01 / FASTEST CHANNEL</span>
                          <ArrowUpRight size={18} />
                        </div>
                        <h2>WhatsApp Accra Desk</h2>
                        <p>Share invoices, packing lists, or urgent dispatch briefs in one tap.</p>
                        <span className="contact-ch-cta">{COMPANY_INFO.phoneDisplay} →</span>
                      </a>

                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="contact-channel-card"
                      >
                        <div className="contact-ch-top">
                          <span className="card-tag" style={{ margin: 0 }}>02 / FORMAL QUOTES & RFPs</span>
                          <Mail size={18} />
                        </div>
                        <h2 style={{ wordBreak: 'break-word' }}>{COMPANY_INFO.email}</h2>
                        <p>Vendor onboarding, monthly retainers, and corporate tender packs.</p>
                        <span className="contact-ch-cta">Open Email Client →</span>
                      </a>

                      <div className="contact-channel-card">
                        <div className="contact-ch-top">
                          <span className="card-tag" style={{ margin: 0 }}>03 / HEAD OFFICE</span>
                          <MapPin size={18} />
                        </div>
                        <h2>Accra, Ghana</h2>
                        <p>
                          {COMPANY_INFO.address} • GhanaPostGPS: {COMPANY_INFO.digitalAddress}
                        </p>
                        <span className="contact-ch-cta">{COMPANY_INFO.hoursSaturday}</span>
                      </div>
                    </div>

                    <div style={{ marginTop: 64 }}>
                      <div className="editorial-section-head">
                        <div>
                          <div className="eyebrow">STRUCTURED BRIEF</div>
                          <h2 className="editorial-h2">Or build an itemised quote brief right now.</h2>
                        </div>
                        <p className="lead">
                          Generates an instant reference code ready to send via WhatsApp or email.
                        </p>
                      </div>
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
                <h3 className="footer-heading">Five Divisions</h3>
                <ul className="footer-links">
                  {SERVICES.map((svc) => (
                    <li key={svc.id}>
                      <a
                        href={`/services/${svc.slug}`}
                        onClick={(e) =>
                          handleLinkClick(e, 'service-detail', { serviceSlug: svc.slug })
                        }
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

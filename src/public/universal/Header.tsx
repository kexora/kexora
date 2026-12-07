import React, { useState, useEffect, useRef } from 'react';
import { ActiveTab } from '../../types';
import {
  SERVICE_CATALOG,
  SERVICE_PILLAR_META,
  type ServicePillarId,
} from '../../data/servicesCatalog';
import { ServicesMegaMenu } from './Dropdown';
import { useCurrency } from './currencyContext';
import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  ArrowRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onNavigatePath?: (path: string) => void;
  openContactModal: (serviceName?: string) => void;
  isLightTopPage?: boolean;
  hideActiveNav?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onNavigatePath,
  isLightTopPage = false,
  hideActiveNav = false,
}) => {
  const { currency, symbol, usdToInrRate, toggleCurrency } = useCurrency();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesExpanded, setMobileServicesExpanded] = useState(false);
  const [mobileActivePillar, setMobileActivePillar] =
    useState<ServicePillarId>('web-dev');
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const headerRef = useRef<HTMLElement | null>(null);
  const hoverCloseTimerRef = useRef<number | null>(null);

  const clearHoverCloseTimer = () => {
    if (hoverCloseTimerRef.current !== null) {
      window.clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
  };

  const openServicesMenu = () => {
    clearHoverCloseTimer();
    setServicesMenuOpen(true);
  };

  const scheduleCloseServicesMenu = () => {
    clearHoverCloseTimer();
    hoverCloseTimerRef.current = window.setTimeout(() => {
      setServicesMenuOpen(false);
    }, 180);
  };

  useEffect(() => {
    return () => clearHoverCloseTimer();
  }, []);

  useEffect(() => {
    let ticking = false;

    const updateScrollState = () => {
      const scrolled = window.scrollY > 24;
      setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollState);
        ticking = true;
      }
    };

    updateScrollState();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close anchored mega-menu cleanly when clicking outside <header>
  useEffect(() => {
    if (!servicesMenuOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setServicesMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [servicesMenuOpen]);

  const navItems: {
    id: ActiveTab;
    label: string;
    path: string;
    hasMegaMenu?: boolean;
  }[] = [
    { id: 'home', label: 'Home', path: '/' },
    { id: 'services', label: 'Services', path: '/services', hasMegaMenu: true },
    { id: 'pricing', label: 'Pricing Plan', path: '/pricing' },
    { id: 'tools', label: 'Our Tools', path: '/our-tools' },
    { id: 'about', label: 'About Us', path: '/about-us' },
    { id: 'news', label: 'News', path: '/news' },
  ];

  const handleNavClick = (tab: ActiveTab) => {
    clearHoverCloseTimer();
    setActiveTab(tab);
    setMobileMenuOpen(false);
    setMobileServicesExpanded(false);
    setServicesMenuOpen(false);
  };

  const handlePathNavigate = (path: string) => {
    clearHoverCloseTimer();
    setMobileMenuOpen(false);
    setMobileServicesExpanded(false);
    setServicesMenuOpen(false);
    if (onNavigatePath) {
      onNavigatePath(path);
      return;
    }
    if (path === '/pricing') {
      setActiveTab('pricing');
    } else if (path === '/services' || path.startsWith('/services/')) {
      setActiveTab('services');
    } else {
      window.location.href = path;
    }
  };

  // Adaptive crisp surface: light porcelain frosted glass when scrolled, on light-top pages, when mega-menu is open, or when mobile menu is open
  const useLightSurface =
    isScrolled || isLightTopPage || mobileMenuOpen || servicesMenuOpen;

  const mobilePillarServices = SERVICE_CATALOG.filter(
    (srv) => srv.pillarId === mobileActivePillar
  );

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        useLightSurface
          ? 'bg-white/95 backdrop-blur-2xl backdrop-saturate-180 border-b border-slate-200/80 text-slate-900 shadow-[0_8px_28px_-12px_rgba(15,23,42,0.10)]'
          : 'bg-zinc-950/72 backdrop-blur-xl backdrop-saturate-150 border-b border-white/12 text-white shadow-[0_4px_24px_-8px_rgba(0,0,0,0.45)]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Official Kexora Brand Wordmark */}
        <a
          href="/"
          aria-label="Kexora Home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className={`kexora-logo-font inline-flex items-center shrink-0 whitespace-nowrap text-xl sm:text-2xl tracking-wider leading-none select-none transition-opacity duration-150 ${
            useLightSurface
              ? 'text-slate-900 hover:opacity-75'
              : 'text-white hover:opacity-85'
          }`}
        >
          Kexora
        </a>

        {/* Zone 2: Clean Single-Line Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 lg:gap-8 text-[15px] font-semibold"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id && !hideActiveNav;

            if (item.hasMegaMenu) {
              return (
                <div
                  key={item.id}
                  onMouseEnter={openServicesMenu}
                  onMouseLeave={scheduleCloseServicesMenu}
                  className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-3 -my-3"
                >
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      useLightSurface
                        ? isActive
                          ? 'text-slate-900 font-bold'
                          : 'text-slate-600 hover:text-slate-900'
                        : isActive
                          ? 'text-white font-bold'
                          : 'text-zinc-200 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="kexora-nav-underline"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 34,
                        }}
                        className={`absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full ${
                          useLightSurface ? 'bg-slate-900' : 'bg-white'
                        }`}
                      />
                    )}
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      clearHoverCloseTimer();
                      setServicesMenuOpen((open) => !open);
                    }}
                    aria-label="Browse all 24 Kexora services"
                    aria-expanded={servicesMenuOpen}
                    aria-controls="kexora-services-mega-menu"
                    className={`p-1.5 rounded-full transition-colors duration-150 cursor-pointer ${
                      useLightSurface
                        ? servicesMenuOpen
                          ? 'bg-slate-900 text-white'
                          : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                        : servicesMenuOpen
                          ? 'bg-white text-slate-900'
                          : 'text-zinc-300 hover:text-white hover:bg-white/15'
                    }`}
                  >
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        servicesMenuOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>
              );
            }

            return (
              <a
                key={item.id}
                href={item.path}
                onMouseEnter={() => {
                  if (servicesMenuOpen) {
                    setServicesMenuOpen(false);
                  }
                }}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  useLightSurface
                    ? isActive
                      ? 'text-slate-900 font-bold'
                      : 'text-slate-600 hover:text-slate-900'
                    : isActive
                      ? 'text-white font-bold'
                      : 'text-zinc-200 hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="kexora-nav-underline"
                    transition={{
                      type: 'spring',
                      stiffness: 420,
                      damping: 34,
                    }}
                    className={`absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full ${
                      useLightSurface ? 'bg-slate-900' : 'bg-white'
                    }`}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Symbol Currency Toggle Button (₹ / $) & Primary CTA */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleCurrency}
            aria-label={`Currency: ${currency}. Click to switch to ${
              currency === 'INR' ? 'USD ($)' : 'INR (₹)'
            }`}
            title={
              currency === 'INR'
                ? `Showing ₹ (INR) · Click for $ (USD) (~₹${Math.round(usdToInrRate)}/$)`
                : `Showing $ (USD) at ₹${Math.round(usdToInrRate)}/$ · Click for ₹ (INR)`
            }
            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full border inline-flex items-center justify-center text-sm sm:text-base font-bold leading-none transition-colors duration-150 cursor-pointer shrink-0 ${
              useLightSurface
                ? 'bg-slate-100 hover:bg-slate-200/80 border-slate-200/90 text-slate-900'
                : 'bg-white/12 hover:bg-white/20 border-white/20 text-white'
            }`}
          >
            <span className="currency-symbol">{symbol}</span>
          </button>

          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className={`group px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-extrabold rounded-full whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-1.5 sm:gap-2 transition-colors duration-150 cursor-pointer ${
              useLightSurface
                ? 'bg-slate-900 text-white hover:bg-slate-800 shadow-xs'
                : 'bg-white text-slate-900 hover:bg-zinc-200 shadow-md'
            }`}
          >
            <span>Contact Us</span>
            <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <button
            type="button"
            aria-label={
              mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            onClick={() => {
              setServicesMenuOpen(false);
              setMobileMenuOpen((v) => !v);
            }}
            className={`md:hidden p-2.5 rounded-full transition-colors cursor-pointer ${
              useLightSurface
                ? 'text-slate-900 hover:bg-slate-100'
                : 'text-white hover:bg-white/15'
            }`}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Anchored Light-Glass Services Mega-Menu (Desktop — Zero Dark Backdrop, Zero Prices) */}
      <ServicesMegaMenu
        isOpen={servicesMenuOpen}
        onClose={() => setServicesMenuOpen(false)}
        onNavigatePath={handlePathNavigate}
        onMouseEnter={openServicesMenu}
        onMouseLeave={scheduleCloseServicesMenu}
      />

      {/* Clean High-Contrast Mobile Navigation Drawer with Expandable Services Links */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile Navigation"
            className="md:hidden border-t border-slate-200/80 bg-white text-slate-900 px-4 py-4 space-y-1 shadow-xl max-h-[82vh] overflow-y-auto"
          >
            {navItems.map((item) => {
              if (item.hasMegaMenu) {
                return (
                  <div key={item.id} className="space-y-1">
                    <div className="flex items-center justify-between gap-1">
                      <a
                        href={item.path}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(item.id);
                        }}
                        className={`flex-1 py-2.5 px-4 text-sm font-semibold rounded-full transition-colors ${
                          activeTab === item.id && !hideActiveNav
                            ? 'bg-slate-900 text-white font-bold'
                            : 'text-slate-800 hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                        {item.label}
                      </a>
                      <button
                        type="button"
                        aria-label="Toggle 24 services list"
                        aria-expanded={mobileServicesExpanded}
                        onClick={() =>
                          setMobileServicesExpanded((prev) => !prev)
                        }
                        className="p-2.5 rounded-full text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            mobileServicesExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>

                    <AnimatePresence initial={false}>
                      {mobileServicesExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden pl-2 pr-1 pb-2"
                        >
                          <div className="pt-2 pb-3 border-y border-slate-200/80 space-y-3">
                            <div className="flex flex-wrap gap-1.5">
                              {SERVICE_PILLAR_META.map((pillar) => {
                                const isCurrent =
                                  mobileActivePillar === pillar.id;
                                return (
                                  <button
                                    key={pillar.id}
                                    type="button"
                                    onClick={() =>
                                      setMobileActivePillar(pillar.id)
                                    }
                                    className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                                      isCurrent
                                        ? 'bg-slate-900 text-white'
                                        : 'bg-slate-100 text-slate-600 hover:text-slate-900'
                                    }`}
                                  >
                                    {pillar.shortName}
                                  </button>
                                );
                              })}
                            </div>

                            <div className="divide-y divide-slate-200/70">
                              {mobilePillarServices.map((srv) => (
                                <a
                                  key={srv.id}
                                  href={srv.path}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    handlePathNavigate(srv.path);
                                  }}
                                  className="py-2.5 px-2 flex items-center justify-between gap-2 text-xs font-semibold text-slate-800 hover:text-indigo-700 transition-colors"
                                >
                                  <span className="truncate">{srv.title}</span>
                                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                </a>
                              ))}
                            </div>

                            <a
                              href="/services"
                              onClick={(e) => {
                                e.preventDefault();
                                handlePathNavigate('/services');
                              }}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-100 text-slate-900 text-xs font-bold"
                            >
                              <span>Explore All 24 Services</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <a
                  key={item.id}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`block py-2.5 px-4 text-sm font-semibold rounded-full transition-colors ${
                    activeTab === item.id && !hideActiveNav
                      ? 'bg-slate-900 text-white font-bold'
                      : 'text-slate-800 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact');
              }}
              className={`block py-2.5 px-4 text-sm font-semibold rounded-full transition-colors ${
                activeTab === 'contact' && !hideActiveNav
                  ? 'bg-slate-900 text-white font-bold'
                  : 'text-slate-800 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              Contact Us
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

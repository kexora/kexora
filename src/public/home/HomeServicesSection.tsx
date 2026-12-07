import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ActiveTab } from '../../types';
import { KEXORA_THEME, BlurKex, useCurrency } from '../universal';
import {
  KEXORA_SERVICE_PILLARS,
  INDIVIDUAL_SERVICE_PRICING,
} from '../../data/agencyData';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

interface HomeServicesSectionProps {
  openContactModal: (serviceName?: string, details?: string) => void;
  onNavigatePage: (page: ActiveTab) => void;
}

const PILLAR_IDS = [
  'web-dev',
  'app-game',
  'seo-marketing',
  'creative-business',
] as const;

const ENGINEERING_METRICS = [
  {
    value: '0.3s',
    label: 'Load-Time Standard',
    detail: 'Hand-coded React, Vite & edge caching',
  },
  {
    value: '60fps',
    label: 'Native Apps & Games',
    detail: 'Android, iOS, Flutter & 2D/3D engines',
  },
  {
    value: 'Top 1%',
    label: 'AI-SEO & Sitelinks',
    detail: 'Schema.org JSON-LD & Google rich snippets',
  },
  {
    value: 'Turnkey',
    label: 'Brand, GST & ISO',
    detail: 'Logo, video, trademark & company filing',
  },
] as const;

export const HomeServicesSection: React.FC<HomeServicesSectionProps> = ({
  openContactModal,
  onNavigatePage,
}) => {
  const { symbol, formatFromInr } = useCurrency();
  const [activePillarIdx, setActivePillarIdx] = useState<number>(0);
  const activePillar = KEXORA_SERVICE_PILLARS[activePillarIdx];
  const activePillarId = PILLAR_IDS[activePillarIdx];

  const pillarServices = INDIVIDUAL_SERVICE_PRICING.filter(
    (srv) => srv.pillarId === activePillarId
  );

  return (
    <section
      id="home-services-showcase"
      aria-labelledby="home-services-heading"
      data-accent-focus="indigo"
      itemScope
      itemType="https://schema.org/OfferCatalog"
      className="py-20 sm:py-28 bg-white border-b border-slate-200/80"
    >
      <meta itemProp="url" content="https://kexora.in/services" />
      <div className={KEXORA_THEME.classes.container}>
        {/* Clean Executive Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-10 sm:mb-12">
          <BlurKex direction="up" blurPx={10} className="max-w-2xl space-y-3.5">
            <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
              <span className="text-indigo-700 font-mono">01</span>
              <span aria-hidden="true" className="mx-2 text-slate-300">
                /
              </span>
              <span>Full-Lifecycle Engineering Studio</span>
            </div>
            <h2
              id="home-services-heading"
              itemProp="name"
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-slate-900 font-[Outfit] leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              Four Specialized Studios Under One Roof
            </h2>
            <p
              itemProp="description"
              className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl"
            >
              Custom 0.3s web architecture, native mobile apps, 2D/3D games, AI-SEO search dominance, and turnkey company compliance—engineered by one senior team.
            </p>
          </BlurKex>

          <BlurKex direction="left" delay={0.06} blurPx={10} className="shrink-0">
            <motion.a
              whileHover={{ y: -1.5 }}
              whileTap={{ scale: 0.98 }}
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePage('services');
              }}
              className="px-6 py-3 text-sm font-bold text-slate-900 bg-white hover:bg-slate-900 hover:text-white border border-slate-200 hover:border-slate-900 rounded-full transition-colors duration-200 inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Full Service Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </motion.a>
          </BlurKex>
        </div>

        {/* Unified Segmented Pill Switcher */}
        <BlurKex direction="up" blurPx={10} className="mb-8 sm:mb-10">
          <div className="overflow-x-auto pb-1 -mx-1 px-1">
            <div
              role="tablist"
              aria-label="Kexora service studio pillars"
              className="inline-flex lg:flex w-max lg:w-full items-center gap-1 p-1.5 rounded-full bg-slate-100/90 border border-slate-200/70"
            >
              {KEXORA_SERVICE_PILLARS.map((pillar, idx) => {
                const isSelected = activePillarIdx === idx;
                return (
                  <button
                    key={pillar.category}
                    type="button"
                    role="tab"
                    id={`pillar-tab-${idx}`}
                    aria-selected={isSelected}
                    aria-controls={`pillar-panel-${idx}`}
                    onClick={() => setActivePillarIdx(idx)}
                    className={`relative lg:flex-1 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold font-[Outfit] transition-colors duration-200 whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? 'text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="home-services-active-tab"
                        transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                        className="absolute inset-0 rounded-full bg-slate-900 shadow-xs"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center justify-center gap-2">
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          isSelected ? 'text-slate-400' : 'text-slate-400'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span>{pillar.category}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </BlurKex>

        {/* Refined Editorial 2-Column Service List (Zero Boxes, Pure 1px Hairlines) */}
        <div
          id={`pillar-panel-${activePillarIdx}`}
          role="tabpanel"
          aria-labelledby={`pillar-tab-${activePillarIdx}`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activePillar.category}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 border-t border-slate-200/80">
                {pillarServices.map((srv, srvIdx) => (
                  <li
                    key={srv.id}
                    itemProp="itemListElement"
                    itemScope
                    itemType="https://schema.org/Service"
                    className="group py-6 border-b border-slate-200/80 hover:border-slate-400/80 flex items-start justify-between gap-5 transition-colors duration-200"
                  >
                    <meta itemProp="url" content={`https://kexora.in/services#${srv.id}`} />
                    <meta itemProp="serviceType" content={srv.pillarName} />
                    <div
                      itemProp="provider"
                      itemScope
                      itemType="https://schema.org/Organization"
                      className="sr-only"
                    >
                      <meta itemProp="name" content="Kexora" />
                      <meta itemProp="url" content="https://kexora.in/" />
                    </div>

                    <div className="flex items-start gap-4 min-w-0">
                      <span
                        className="text-xs font-mono font-medium text-slate-400 tabular-nums pt-1 shrink-0"
                        aria-hidden="true"
                      >
                        0{srvIdx + 1}
                      </span>
                      <div className="min-w-0 space-y-1.5">
                        <h3
                          itemProp="name"
                          className="text-base sm:text-[17px] font-bold text-slate-900 group-hover:text-indigo-700 font-[Outfit] leading-snug transition-colors"
                        >
                          {srv.title}
                        </h3>
                        <p
                          itemProp="description"
                          className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2"
                        >
                          {srv.shortDesc}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 pt-1 text-xs tabular-nums">
                          <span className="font-bold text-slate-900 price-num">
                            From <span className="currency-symbol">{symbol}</span>
                            {formatFromInr(srv.kexoraPriceInr)}
                            {srv.billingCycle === 'monthly' ? '/mo' : ''}
                          </span>
                          <span aria-hidden="true" className="text-slate-300">
                            ·
                          </span>
                          <span className="font-medium text-slate-500">
                            {srv.turnaround}
                          </span>
                        </div>
                      </div>
                    </div>

                    <a
                      href="/contact"
                      onClick={(e) => {
                        e.preventDefault();
                        openContactModal(srv.title);
                      }}
                      className="px-3.5 py-1.5 rounded-full border border-slate-200 text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900 text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0 mt-0.5 transition-colors cursor-pointer"
                    >
                      <span>Quote</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </li>
                ))}
              </ul>

              {/* Single Calm Action Strip Below Services */}
              <div className="py-6 border-b border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-slate-600">
                  Direct architecture &amp; scoping with{' '}
                  <strong className="font-semibold text-slate-900">Rajan Singh</strong> &amp;{' '}
                  <strong className="font-semibold text-slate-900">Aditya Singh</strong> — 24 specialized services ready to launch.
                </p>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <motion.a
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    href="/contact"
                    onClick={(e) => {
                      e.preventDefault();
                      openContactModal(activePillar.category);
                    }}
                    className="px-5 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer"
                  >
                    <span>Request Custom Scope</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </motion.a>

                  <a
                    href="/pricing"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigatePage('pricing');
                    }}
                    className="px-4 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
                  >
                    <span>Compare Studio Pricing</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Unified Monochrome Editorial 4-Column Metrics Bar */}
        <BlurKex direction="up" delay={0.04} blurPx={10} className="mt-10 sm:mt-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-7 gap-x-6 lg:gap-x-0 lg:divide-x lg:divide-slate-200">
            {ENGINEERING_METRICS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`${idx === 0 ? 'lg:pr-7' : 'lg:px-7'} space-y-1`}
              >
                <div className="text-2xl sm:text-3xl font-extrabold font-mono tabular-nums tracking-tight text-slate-900">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm font-bold text-slate-900 font-[Outfit]">
                  {stat.label}
                </div>
                <div className="text-xs text-slate-500 leading-snug">
                  {stat.detail}
                </div>
              </div>
            ))}
          </div>
        </BlurKex>
      </div>
    </section>
  );
};

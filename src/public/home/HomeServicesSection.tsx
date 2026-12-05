import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ActiveTab } from '../../types';
import { KEXORA_THEME, BlurKex } from '../universal';
import { SERVICES_DATA, KEXORA_SERVICE_PILLARS } from '../../data/agencyData';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Zap,
  Search,
  Palette,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';

interface HomeServicesSectionProps {
  openContactModal: (serviceName?: string, details?: string) => void;
  onNavigatePage: (page: ActiveTab) => void;
}

const renderServiceIcon = (iconName: string) => {
  switch (iconName) {
    case 'Zap':
      return <Zap className="w-5 h-5" />;
    case 'Code2':
      return <Code2 className="w-5 h-5" />;
    case 'Search':
      return <Search className="w-5 h-5" />;
    case 'Palette':
      return <Palette className="w-5 h-5" />;
    case 'ShoppingBag':
      return <ShoppingBag className="w-5 h-5" />;
    case 'ShieldCheck':
      return <ShieldCheck className="w-5 h-5" />;
    default:
      return <Code2 className="w-5 h-5" />;
  }
};

export const HomeServicesSection: React.FC<HomeServicesSectionProps> = ({
  openContactModal,
  onNavigatePage,
}) => {
  const [activePillarIdx, setActivePillarIdx] = useState<number>(0);
  const activePillar = KEXORA_SERVICE_PILLARS[activePillarIdx];

  return (
    <section
      id="home-services-showcase"
      aria-labelledby="home-services-heading"
      itemScope
      itemType="https://schema.org/OfferCatalog"
      className="py-20 sm:py-28 bg-white border-b border-zinc-200/80"
    >
      <meta itemProp="url" content="https://kexora.in/services" />
      <div className={KEXORA_THEME.classes.container}>
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-12 sm:mb-14">
          <BlurKex direction="up" blurPx={10} className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-zinc-100 border border-zinc-200/90 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-zinc-700">
              <span>01</span>
              <span aria-hidden="true" className="text-zinc-400">·</span>
              <span>Full-Lifecycle Digital Engineering Studio</span>
            </div>
            <h2
              id="home-services-heading"
              itemProp="name"
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-950 font-[Outfit] leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              Four Specialized Studios Under One Roof
            </h2>
            <p
              itemProp="description"
              className="text-sm sm:text-base text-zinc-600 leading-relaxed"
            >
              Unlike generic template agencies, Kexora pairs custom 0.3s web architecture with native mobile apps, 2D/3D game engines, AI-SEO search dominance, and legal company compliance.
            </p>
          </BlurKex>

          <BlurKex direction="left" delay={0.06} blurPx={10} className="shrink-0">
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePage('services');
              }}
              className="px-6 sm:px-7 py-3.5 text-sm sm:text-base font-extrabold text-zinc-950 bg-zinc-100 hover:bg-zinc-950 hover:text-white border border-zinc-300/90 hover:border-zinc-950 rounded-full transition-colors duration-200 inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Full Service Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </motion.a>
          </BlurKex>
        </div>

        {/* Interactive Floating Pill Tabs + Animated Capsule Showcase */}
        <BlurKex direction="up" blurPx={10} className="mb-12 sm:mb-14 space-y-5">
          {/* 4 Separate Floating Pill Tabs */}
          <div
            role="tablist"
            aria-label="Kexora service studio pillars"
            className="flex flex-wrap items-center justify-center lg:justify-between gap-3 sm:gap-3.5"
          >
            {KEXORA_SERVICE_PILLARS.map((pillar, idx) => {
              const isSelected = activePillarIdx === idx;
              return (
                <motion.button
                  key={pillar.category}
                  type="button"
                  role="tab"
                  id={`pillar-tab-${idx}`}
                  aria-selected={isSelected}
                  aria-controls={`pillar-panel-${idx}`}
                  onClick={() => setActivePillarIdx(idx)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex-1 min-w-[210px] sm:min-w-fit px-5 sm:px-6 py-3.5 rounded-full border text-sm font-extrabold font-[Outfit] transition-all duration-200 inline-flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-zinc-950 text-white border-zinc-950 shadow-[0_14px_30px_-10px_rgba(9,9,11,0.45)]'
                      : 'bg-white text-zinc-800 border-zinc-200/90 shadow-[0_8px_24px_-12px_rgba(9,9,11,0.14)] hover:border-zinc-950 hover:text-zinc-950'
                  }`}
                >
                  <span
                    className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-[11px] font-mono font-extrabold tabular-nums transition-colors ${
                      isSelected
                        ? 'bg-white text-zinc-950'
                        : 'bg-zinc-100 text-zinc-700 border border-zinc-200/80'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span>{pillar.category}</span>
                </motion.button>
              );
            })}
          </div>

          {/* Active Pillar Sub-Services Band — Open Hairline-Divided Editorial Layout */}
          <div
            id={`pillar-panel-${activePillarIdx}`}
            role="tabpanel"
            aria-labelledby={`pillar-tab-${activePillarIdx}`}
            className="border-y border-zinc-200/90 py-7 sm:py-9"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activePillar.category}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-zinc-200/80">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center rounded-full bg-zinc-100 border border-zinc-200/90 px-3.5 py-1 text-xs font-mono font-bold uppercase tracking-wider text-zinc-700 tabular-nums">
                      Pillar 0{activePillarIdx + 1} · {activePillar.items.length} Services
                    </span>
                    <h3 className="text-lg sm:text-xl font-extrabold font-[Outfit] text-zinc-950">
                      {activePillar.category}
                    </h3>
                  </div>

                  <motion.a
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    href="/contact"
                    onClick={(e) => {
                      e.preventDefault();
                      openContactModal(activePillar.category);
                    }}
                    className="px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white bg-zinc-950 hover:bg-zinc-800 rounded-full transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Request Custom Scope</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </motion.a>
                </div>

                {/* Clickable Pill-Shaped Sub-Services */}
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 py-6">
                  {activePillar.items.map((srv, srvIdx) => (
                    <motion.li
                      key={srv}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.22,
                        delay: srvIdx * 0.03,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <a
                        href="/contact"
                        onClick={(e) => {
                          e.preventDefault();
                          openContactModal(srv);
                        }}
                        className="group w-full px-4 py-3 rounded-full bg-zinc-50 hover:bg-zinc-950 border border-zinc-200/90 hover:border-zinc-950 text-zinc-900 hover:text-white transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer"
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <span className="w-6 h-6 rounded-full bg-zinc-950 group-hover:bg-white text-white group-hover:text-zinc-950 flex items-center justify-center shrink-0 transition-colors">
                            <Check className="w-3.5 h-3.5" />
                          </span>
                          <span className="text-sm font-semibold leading-snug truncate">
                            {srv}
                          </span>
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-zinc-500 group-hover:text-zinc-200 shrink-0 transition-colors">
                          <span>Quote</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </a>
                    </motion.li>
                  ))}
                </ul>

                <div className="pt-5 border-t border-zinc-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs sm:text-sm text-zinc-600">
                    Direct architecture &amp; strategy consultation with{' '}
                    <strong className="text-zinc-950">Rajan Singh</strong> &amp;{' '}
                    <strong className="text-zinc-950">Aditya Singh</strong> — 24 specialized services ready to launch.
                  </p>
                  <a
                    href="/pricing"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigatePage('pricing');
                    }}
                    className="px-4 py-2 rounded-full bg-zinc-100 hover:bg-zinc-950 hover:text-white border border-zinc-200/90 hover:border-zinc-950 text-xs sm:text-sm font-bold text-zinc-900 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors self-start sm:self-auto"
                  >
                    <span>Compare Studio Pricing</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </BlurKex>

        {/* Balanced 3-Column Core Capabilities — Box-Free Hairline-Divided Editorial Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {SERVICES_DATA.map((service, idx) => {
            const capabilityTags = service.category
              .split('·')
              .map((tag) => tag.trim())
              .filter(Boolean);
            const primaryMetric = service.metrics.split('·')[0].trim();

            return (
              <BlurKex
                key={service.id}
                direction="up"
                staggerIndex={idx}
                blurPx={10}
                className="h-full"
              >
                <article
                  itemProp="itemListElement"
                  itemScope
                  itemType="https://schema.org/Service"
                  className="group h-full pt-7 border-t border-zinc-200 hover:border-zinc-950 flex flex-col justify-between transition-colors duration-200"
                >
                  <meta itemProp="url" content={`https://kexora.in/services#${service.id}`} />
                  <meta itemProp="serviceType" content={service.category} />
                  <div itemProp="provider" itemScope itemType="https://schema.org/Organization" className="sr-only">
                    <meta itemProp="name" content="Kexora" />
                    <meta itemProp="url" content="https://kexora.in/" />
                  </div>

                  <div>
                    {/* Top Row: Circular Pill Icon Medallion + Pill Metric Badge */}
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="w-11 h-11 rounded-full bg-zinc-950 text-white flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
                        {renderServiceIcon(service.iconName)}
                      </div>
                      <span className="inline-flex items-center rounded-full bg-zinc-100 border border-zinc-200/90 px-3.5 py-1.5 text-xs font-bold text-zinc-700 tabular-nums whitespace-nowrap">
                        {service.index} · {primaryMetric}
                      </span>
                    </div>

                    <h3
                      itemProp="name"
                      className="text-xl font-extrabold text-zinc-950 font-[Outfit] leading-snug mb-2.5"
                    >
                      {service.title}
                    </h3>

                    <p
                      itemProp="description"
                      className="text-sm text-zinc-600 leading-relaxed mb-5"
                    >
                      {service.shortDesc}
                    </p>

                    {/* Untruncated Pill-Shaped Capability Tags */}
                    <div className="flex flex-wrap gap-2 mb-6" aria-label={`${service.title} specialties`}>
                      {capabilityTags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center rounded-full bg-zinc-50 border border-zinc-200/90 px-3 py-1 text-xs font-semibold text-zinc-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Clean Pill-Shaped Action Bar */}
                  <div className="pt-4 border-t border-zinc-200/75 flex items-center justify-between gap-3">
                    <a
                      href="/services"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigatePage('services');
                      }}
                      className="px-3.5 py-2 rounded-full text-xs font-bold text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100 transition-colors inline-flex items-center gap-1 whitespace-nowrap"
                    >
                      <span>Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>

                    <a
                      href="/contact"
                      onClick={(e) => {
                        e.preventDefault();
                        openContactModal(service.title);
                      }}
                      className="px-5 py-2.5 text-xs sm:text-sm font-extrabold text-zinc-950 bg-zinc-100 group-hover:bg-zinc-950 group-hover:text-white border border-zinc-200/90 group-hover:border-zinc-950 rounded-full inline-flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Book Service</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              </BlurKex>
            );
          })}
        </div>
      </div>
    </section>
  );
};

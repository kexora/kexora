import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ActiveTab, ServiceTierId } from '../../types';
import { KEXORA_THEME, BlurKex, useCurrency } from '../universal';
import { PRICING_PLANS, INDIVIDUAL_SERVICE_PRICING } from '../../data/agencyData';
import {
  buildQuotationForServiceTier,
  formatTierOptionValue,
  getServiceTiers,
  TIER_ORDER,
} from '../../data/tieredPricingEngine';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';

interface HomePricingSectionProps {
  openContactModal: (serviceName?: string, details?: string) => void;
  onNavigatePage: (page: ActiveTab) => void;
}

type PricingMode = 'standalone' | 'retainer';

const HOME_NEED_CATEGORIES = [
  { id: 'web-dev', label: 'Websites & E-Commerce' },
  { id: 'app-game', label: 'Mobile Apps & Games' },
  { id: 'seo-marketing', label: 'Google SEO & AI-SEO' },
  { id: 'creative-business', label: 'Branding & GST / ISO' },
] as const;

const TIER_SWITCH_OPTIONS: { id: ServiceTierId; label: string }[] = [
  { id: 'basic', label: 'Basic' },
  { id: 'standard', label: 'Standard' },
  { id: 'premium', label: 'Premium' },
];

export const HomePricingSection: React.FC<HomePricingSectionProps> = ({
  openContactModal,
  onNavigatePage,
}) => {
  const { currency, symbol, usdToInrRate, convertFromInr, formatAmount } =
    useCurrency();
  const [pricingMode, setPricingMode] = useState<PricingMode>('standalone');
  const [selectedNeedId, setSelectedNeedId] = useState<string>('web-dev');
  const [homeActiveTier, setHomeActiveTier] = useState<ServiceTierId>('standard');
  const [homeCardTiers, setHomeCardTiers] = useState<Record<string, ServiceTierId>>({});

  const needServices = INDIVIDUAL_SERVICE_PRICING.filter(
    (item) => item.pillarId === selectedNeedId
  ).slice(0, 4);

  return (
    <section
      id="home-pricing-preview"
      aria-label="Kexora Transparent Pricing Preview"
      data-accent-focus="indigo"
      className="py-20 sm:py-28 bg-white border-b border-slate-200/80"
    >
      <div className={KEXORA_THEME.classes.container}>
        {/* Executive Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-10 sm:mb-12">
          <BlurKex direction="up" blurPx={10} className="max-w-2xl space-y-3.5">
            <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
              <span className="text-indigo-700 font-mono">03</span>
              <span aria-hidden="true" className="mx-2 text-slate-300">
                /
              </span>
              <span>Transparent Studio Pricing · 30% Below Market</span>
            </div>
            <h2
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-slate-900 font-[Outfit] leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              Pricing Built Around Your Exact Need
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
              Toggle between fixed one-time project builds (Basic, Standard, Premium) or all-in-one monthly studio retainers with hosting, SEO, and direct engineer access.
            </p>
          </BlurKex>

          <BlurKex direction="left" delay={0.06} blurPx={10} className="shrink-0">
            <motion.button
              type="button"
              whileHover={{ y: -1.5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigatePage('pricing')}
              className="px-6 py-3 text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-full transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Full 24-Service Price List</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </BlurKex>
        </div>

        {/* Top Segmented Mode Toggle: One-Time Project Builds vs Monthly Studio Retainers */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-7 mb-8 border-b border-slate-200/80">
          <div
            role="tablist"
            aria-label="Pricing model selector"
            className="inline-flex items-center p-1.5 rounded-full bg-slate-100/90 border border-slate-200/70 self-start"
          >
            {(
              [
                { id: 'standalone', label: 'One-Time Project Builds' },
                { id: 'retainer', label: 'Monthly Studio Retainers' },
              ] as const
            ).map((mode) => {
              const isSelected = pricingMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setPricingMode(mode.id)}
                  className={`relative px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="home-pricing-mode-pill"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                      className="absolute inset-0 rounded-full bg-slate-900 shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{mode.label}</span>
                </button>
              );
            })}
          </div>

          <span className="text-xs sm:text-sm font-medium text-slate-500">
            {pricingMode === 'standalone'
              ? 'Fixed scope · No hidden fees · Guaranteed 30% below market'
              : 'Includes hosting support, updates, AI-SEO & direct team access'}
          </span>
        </div>

        {/* Mode Content Panel */}
        <AnimatePresence mode="wait">
          {pricingMode === 'standalone' ? (
            <motion.div
              key="standalone-pricing"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Sub-Controls: Category Pills + Unified Monochrome Global Tier Switcher */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-9">
                <div
                  role="tablist"
                  aria-label="Service requirement category"
                  className="flex flex-wrap items-center gap-2"
                >
                  {HOME_NEED_CATEGORIES.map((cat) => {
                    const active = selectedNeedId === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedNeedId(cat.id)}
                        className={`px-4 py-2 rounded-full border text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400 hover:text-slate-900'
                        }`}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                </div>

                {/* Global Tier Switcher */}
                <div
                  role="group"
                  aria-label="Global scope tier"
                  className="inline-flex items-center p-1 bg-slate-100/90 rounded-full border border-slate-200/70 self-start lg:self-auto"
                >
                  {TIER_SWITCH_OPTIONS.map((t) => {
                    const isSelected =
                      homeActiveTier === t.id &&
                      Object.keys(homeCardTiers).length === 0;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => {
                          setHomeActiveTier(t.id);
                          setHomeCardTiers({});
                        }}
                        className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                          isSelected
                            ? 'bg-slate-900 text-white shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {t.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 4 Box-Free Hairline-Divided Standalone Service Columns */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedNeedId}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-10"
                >
                  {needServices.map((item) => {
                    const tiers = getServiceTiers(item.id);
                    const cardTierId = homeCardTiers[item.id] || homeActiveTier;
                    const activeTier = tiers[cardTierId];
                    const kexoraPrice = convertFromInr(activeTier.kexoraPriceInr);
                    const marketPrice = convertFromInr(activeTier.marketPriceInr);
                    const savedAmount = Math.max(0, marketPrice - kexoraPrice);
                    const isStandard = cardTierId === 'standard';

                    return (
                      <div
                        key={item.id}
                        className={`group pt-6 flex flex-col justify-between transition-colors duration-200 ${
                          isStandard
                            ? 'border-t-2 border-indigo-700'
                            : 'border-t border-slate-200 hover:border-slate-900'
                        }`}
                      >
                        <div className="space-y-4">
                          <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-slate-500">
                            <span>{item.billingLabel}</span>
                            <span className="font-semibold text-slate-800 tabular-nums">
                              {activeTier.turnaround}
                            </span>
                          </div>

                          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-[Outfit] leading-snug min-h-[2.75rem]">
                            {item.title}
                          </h3>

                          {/* Per-Column Tier Pill Switcher */}
                          <div className="grid grid-cols-3 gap-1 p-1 rounded-full bg-slate-100/90 border border-slate-200/70">
                            {TIER_ORDER.map((tId) => {
                              const pkg = tiers[tId];
                              const isCurrent = cardTierId === tId;
                              return (
                                <button
                                  key={tId}
                                  type="button"
                                  onClick={() =>
                                    setHomeCardTiers((prev) => ({
                                      ...prev,
                                      [item.id]: tId,
                                    }))
                                  }
                                  className={`py-1.5 px-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                                    isCurrent
                                      ? 'bg-slate-900 text-white shadow-xs'
                                      : 'text-slate-600 hover:text-slate-900'
                                  }`}
                                >
                                  {pkg.tierLabel}
                                </button>
                              );
                            })}
                          </div>

                          {/* Hairline-Divided Price & Muted Semantic Emerald Savings Pill */}
                          <div className="pt-2 pb-4 border-b border-slate-200/80 space-y-2">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs line-through text-slate-400 price-num tabular-nums">
                                <span className="currency-symbol">{symbol}</span>
                                {formatAmount(marketPrice)}
                              </span>
                              <span className="inline-flex items-center rounded-full bg-emerald-50/90 border border-emerald-200/70 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 price-num tabular-nums">
                                Save <span className="currency-symbol ml-0.5">{symbol}</span>
                                {formatAmount(savedAmount)}
                              </span>
                            </div>
                            <div className="text-2xl sm:text-[1.8rem] font-extrabold text-slate-900 price-num tabular-nums tracking-tight">
                              <span className="currency-symbol">{symbol}</span>
                              {formatAmount(kexoraPrice)}
                              {item.billingCycle === 'monthly' && (
                                <span className="text-xs font-medium text-slate-500">
                                  {' '}
                                  /mo
                                </span>
                              )}
                            </div>
                          </div>

                          <p className="text-xs text-slate-600 leading-relaxed">
                            {activeTier.subtitle}
                          </p>
                        </div>

                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.98 }}
                          onClick={() => {
                            const quote = buildQuotationForServiceTier(
                              item.title,
                              formatTierOptionValue(cardTierId),
                              currency,
                              [],
                              usdToInrRate
                            );
                            openContactModal(
                              `${item.title} — ${activeTier.tierLabel} Tier`,
                              quote.formattedBrief
                            );
                          }}
                          className={`mt-6 w-full py-2.5 px-4 rounded-full border text-xs sm:text-sm font-bold transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer ${
                            isStandard
                              ? 'bg-slate-900 hover:bg-slate-800 text-white border-slate-900'
                              : 'bg-white hover:bg-slate-900 text-slate-900 hover:text-white border-slate-200 hover:border-slate-900'
                          }`}
                        >
                          <span>Book {activeTier.tierLabel} Quote</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </motion.button>
                      </div>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="retainer-pricing"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-x-8 gap-y-10"
            >
              {PRICING_PLANS.map((plan) => {
                const isPopular = Boolean(plan.popular);
                const monthlyRate = convertFromInr(plan.monthlyPriceInr);
                const marketMonthlyRate = convertFromInr(plan.marketMonthlyPriceInr);
                const setupFee = convertFromInr(plan.setupFeeInr);
                return (
                  <div
                    key={plan.id}
                    className={`h-full pt-7 flex flex-col justify-between transition-colors ${
                      isPopular
                        ? 'border-t-2 border-indigo-700'
                        : 'border-t border-slate-200 hover:border-slate-900'
                    }`}
                  >
                    <div className="space-y-5">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-medium tabular-nums text-slate-500">
                          {plan.deliveryTimeline}
                        </span>
                        {isPopular && (
                          <span className="inline-flex items-center rounded-full bg-indigo-50 border border-indigo-200/80 text-indigo-700 px-3 py-0.5 text-[11px] font-bold">
                            Most Popular
                          </span>
                        )}
                      </div>

                      <div>
                        <h3 className="text-2xl font-extrabold font-[Outfit] text-slate-900">
                          {plan.name}
                        </h3>
                        <p className="text-xs sm:text-sm mt-1.5 leading-relaxed text-slate-600">
                          {plan.tagline}
                        </p>
                      </div>

                      {/* Hairline-Separated Price Readout + Semantic Emerald Save 30% Badge */}
                      <div className="py-4 border-y border-slate-200/80 space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="line-through text-slate-400 price-num tabular-nums">
                            Market: <span className="currency-symbol">{symbol}</span>
                            {formatAmount(marketMonthlyRate)}/mo
                          </span>
                          <span className="inline-flex items-center rounded-full bg-emerald-50/90 border border-emerald-200/70 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                            Save 30%
                          </span>
                        </div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-3xl sm:text-4xl font-extrabold price-num tabular-nums tracking-tight text-slate-900">
                            <span className="currency-symbol">{symbol}</span>
                            {formatAmount(monthlyRate)}
                          </span>
                          <span className="text-xs font-medium text-slate-500">
                            / month
                          </span>
                        </div>
                        <div className="text-xs price-num tabular-nums text-slate-500">
                          + <span className="currency-symbol">{symbol}</span>
                          {formatAmount(setupFee)}
                          {plan.customSetupSuffix || ''} one-time setup
                        </div>
                      </div>

                      <ul className="space-y-2.5 text-xs sm:text-sm">
                        {plan.features.slice(0, 5).map((feat, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <Check
                              className="w-4 h-4 text-indigo-700 shrink-0 mt-0.5 stroke-[2.25]"
                              aria-hidden="true"
                            />
                            <span className="text-slate-700">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        const quote = buildQuotationForServiceTier(
                          'Ecommerce & Custom Web Design',
                          plan.name,
                          currency,
                          [],
                          usdToInrRate
                        );
                        openContactModal(plan.name, quote.formattedBrief);
                      }}
                      className={`mt-7 w-full py-3 px-6 rounded-full text-sm font-bold transition-colors flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer ${
                        isPopular
                          ? 'bg-slate-900 hover:bg-slate-800 text-white'
                          : 'bg-white text-slate-900 hover:bg-slate-900 hover:text-white border border-slate-200 hover:border-slate-900'
                      }`}
                    >
                      <span>{plan.ctaText}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </motion.button>
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

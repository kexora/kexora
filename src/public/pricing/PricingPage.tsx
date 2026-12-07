import React, { useState, useMemo } from 'react';
import {
  ActiveTab,
  ServicePillarId,
  ServiceTierId,
} from '../../types';
import {
  INDIVIDUAL_SERVICE_PRICING,
  PRICING_PLANS,
} from '../../data/agencyData';
import {
  SERVICE_PILLAR_META,
  getServiceByIdOrTitle,
} from '../../data/servicesCatalog';
import {
  buildQuotationForServiceTier,
  formatTierOptionValue,
  getServiceTiers,
  TIER_ORDER,
} from '../../data/tieredPricingEngine';
import { BlurKex, useContextualTabTitle, useCurrency } from '../universal';
import { PricingSection } from './PricingSection';
import { TestimonialsFaq } from './TestimonialsFaq';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Clock,
  Code2,
  Layers,
  Megaphone,
  Palette,
  Plus,
  RotateCcw,
  Search,
  Smartphone,
  X,
} from 'lucide-react';

interface PricingPageProps {
  openContactModal: (serviceName?: string, details?: string) => void;
  onNavigatePage: (page: ActiveTab) => void;
  onNavigatePath?: (path: string) => void;
  onNavigateTool?: (slug: string) => void;
}

type PillarFilter = 'all' | ServicePillarId;
type BillingFilter = 'all' | 'one-time' | 'monthly';

interface BundledServiceSelection {
  serviceId: string;
  tierId: ServiceTierId;
}

const PILLAR_ICONS: Record<ServicePillarId, React.ReactNode> = {
  'web-dev': <Code2 className="w-3.5 h-3.5" />,
  'app-game': <Smartphone className="w-3.5 h-3.5" />,
  'seo-marketing': <Megaphone className="w-3.5 h-3.5" />,
  'creative-business': <Palette className="w-3.5 h-3.5" />,
};

export const PricingPage: React.FC<PricingPageProps> = ({
  openContactModal,
  onNavigatePage,
  onNavigatePath,
}) => {
  const { currency, symbol, usdToInrRate, convertFromInr, formatAmount } =
    useCurrency();
  const [selectedPillar, setSelectedPillar] = useState<PillarFilter>('all');
  const [billingFilter, setBillingFilter] = useState<BillingFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Global default tier & per-service tier selection across all 24 services
  const [globalTier] = useState<ServiceTierId>('standard');
  const [cardTierOverrides, setCardTierOverrides] = useState<
    Record<string, ServiceTierId>
  >({});

  // Multi-service bundle state storing exact serviceId + tierId
  const [selectedBundleItems, setSelectedBundleItems] = useState<
    BundledServiceSelection[]
  >([]);

  const pricingTabContext = (() => {
    if (selectedBundleItems.length > 0) {
      return `Bundle (${selectedBundleItems.length} Selected, ${currency})`;
    }
    if (searchQuery.trim()) {
      return `Pricing: ${searchQuery.trim()}`;
    }
    const pillarLabels: Record<PillarFilter, string | null> = {
      all: null,
      'web-dev': 'Web Pricing',
      'app-game': 'App & Game Pricing',
      'seo-marketing': 'SEO Pricing',
      'creative-business': 'Creative & Legal Pricing',
    };
    const pillarName = pillarLabels[selectedPillar];
    if (pillarName) {
      return `${pillarName} (${currency})`;
    }
    return currency === 'USD' ? 'Pricing (USD)' : null;
  })();

  useContextualTabTitle(pricingTabContext, 10);

  const getActiveTierForCard = (serviceId: string): ServiceTierId => {
    return cardTierOverrides[serviceId] || globalTier;
  };

  const handleCardTierSwitch = (serviceId: string, nextTier: ServiceTierId) => {
    setCardTierOverrides((prev) => ({
      ...prev,
      [serviceId]: nextTier,
    }));
  };

  const filteredServices = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return INDIVIDUAL_SERVICE_PRICING.filter((item) => {
      if (selectedPillar !== 'all' && item.pillarId !== selectedPillar) {
        return false;
      }
      if (billingFilter !== 'all' && item.billingCycle !== billingFilter) {
        return false;
      }
      if (query) {
        const tiers = getServiceTiers(item.id);
        const allDeliverables = [
          ...tiers.basic.deliverables,
          ...tiers.standard.deliverables,
          ...tiers.premium.deliverables,
        ].join(' ');
        const haystack =
          `${item.title} ${item.shortDesc} ${item.pillarName} ${allDeliverables}`.toLowerCase();
        return haystack.includes(query);
      }
      return true;
    });
  }, [selectedPillar, billingFilter, searchQuery]);

  const toggleBundleService = (serviceId: string, tierId: ServiceTierId) => {
    setSelectedBundleItems((prev) => {
      const existingIdx = prev.findIndex((b) => b.serviceId === serviceId);
      if (existingIdx !== -1) {
        if (prev[existingIdx].tierId === tierId) {
          return prev.filter((b) => b.serviceId !== serviceId);
        }
        const updated = [...prev];
        updated[existingIdx] = { serviceId, tierId };
        return updated;
      }
      return [...prev, { serviceId, tierId }];
    });
  };

  const resolvedBundleDetails = useMemo(() => {
    return selectedBundleItems
      .map((entry) => {
        const srv = INDIVIDUAL_SERVICE_PRICING.find(
          (s) => s.id === entry.serviceId
        );
        if (!srv) return null;
        const tiers = getServiceTiers(srv.id);
        const tierPkg = tiers[entry.tierId];
        const kexora = convertFromInr(tierPkg.kexoraPriceInr);
        const market = convertFromInr(tierPkg.marketPriceInr);
        return {
          service: srv,
          tierId: entry.tierId,
          tierPkg,
          kexora,
          market,
          saved: Math.max(0, market - kexora),
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [selectedBundleItems, convertFromInr]);

  const bundleTotals = useMemo(() => {
    return resolvedBundleDetails.reduce(
      (acc, item) => {
        acc.kexoraTotal += item.kexora;
        acc.marketTotal += item.market;
        acc.savedTotal += item.saved;
        return acc;
      },
      { kexoraTotal: 0, marketTotal: 0, savedTotal: 0 }
    );
  }, [resolvedBundleDetails]);

  const handleEnquireBundle = () => {
    if (resolvedBundleDetails.length === 0) return;

    if (resolvedBundleDetails.length === 1) {
      const single = resolvedBundleDetails[0];
      const quote = buildQuotationForServiceTier(
        single.service.title,
        formatTierOptionValue(single.tierId),
        currency,
        [],
        usdToInrRate
      );
      openContactModal(
        `${single.service.title} — ${single.tierPkg.tierLabel} Tier`,
        quote.formattedBrief
      );
      return;
    }

    const taskTitles = resolvedBundleDetails.map(
      (i) => `${i.service.title} (${i.tierPkg.tierLabel})`
    );
    const primaryLabel = `Custom ${resolvedBundleDetails.length}-Service Bundle (${taskTitles.slice(0, 2).join(', ')}${resolvedBundleDetails.length > 2 ? '...' : ''})`;

    const breakdownLines = resolvedBundleDetails
      .map((item) => {
        return `• ${item.service.title} [${item.tierPkg.tierLabel} Tier · ${item.tierPkg.turnaround}]: ${symbol}${formatAmount(item.kexora)} (Market: ${symbol}${formatAmount(item.market)} · Save ${symbol}${formatAmount(item.saved)})`;
      })
      .join('\n');

    const details = [
      `Hi Kexora Engineering Desk,`,
      `I would like an official combined Studio Quotation for the following ${resolvedBundleDetails.length} selected services & tiers:`,
      breakdownLines,
      ``,
      `• Combined Kexora Studio Rate: ${symbol}${formatAmount(bundleTotals.kexoraTotal)}`,
      `• Industry Market Total: ${symbol}${formatAmount(bundleTotals.marketTotal)} (Total Savings: ${symbol}${formatAmount(bundleTotals.savedTotal)})`,
      `Please share the combined timeline and kickoff steps.`,
    ].join('\n');

    openContactModal(primaryLabel, details);
  };

  const handleOpenServiceLink = (
    event: React.MouseEvent<HTMLAnchorElement>,
    path: string
  ) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    if (onNavigatePath) {
      event.preventDefault();
      onNavigatePath(path);
    }
  };

  const scrollToRateCard = () => {
    const el = document.getElementById('service-rate-card');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Currency-aware Managed Retainer comparison rows sourced directly from PRICING_PLANS
  const [beginnerPlan, creativePlan, expertPlan] = PRICING_PLANS;
  const formatPlanMonthly = (plan: typeof beginnerPlan) => {
    const rate = convertFromInr(plan.monthlyPriceInr);
    const market = convertFromInr(plan.marketMonthlyPriceInr);
    return `${symbol}${formatAmount(rate)}/mo (Market ${symbol}${formatAmount(market)})`;
  };
  const formatPlanSetup = (plan: typeof beginnerPlan, plusSuffix = false) => {
    const fee = convertFromInr(plan.setupFeeInr);
    const market = convertFromInr(plan.marketSetupFeeInr);
    const saved = Math.max(0, market - fee);
    const plus = plusSuffix ? '+' : '';
    return `${symbol}${formatAmount(fee)}${plus} (Save ${symbol}${formatAmount(saved)}${plus})`;
  };

  const comparisonRows = [
    {
      feature: 'Monthly Managed Retainer (30% Below Market)',
      beginner: formatPlanMonthly(beginnerPlan),
      creative: formatPlanMonthly(creativePlan),
      expert: formatPlanMonthly(expertPlan),
    },
    {
      feature: 'One-Time Setup & Engineering Fee',
      beginner: formatPlanSetup(beginnerPlan),
      creative: formatPlanSetup(creativePlan),
      expert: formatPlanSetup(expertPlan, true),
    },
    {
      feature: 'Included Custom Designed Pages',
      beginner: 'Single Page / Portfolio',
      creative: 'Up to 5–10 Custom Pages',
      expert: 'Unlimited Pages / Full Store',
    },
    {
      feature: 'Delivery Timeline',
      beginner: beginnerPlan.deliveryTimeline,
      creative: creativePlan.deliveryTimeline,
      expert: expertPlan.deliveryTimeline,
    },
    {
      feature: 'Core Web Vitals & Speed Guarantee',
      beginner: 'Mobile-Responsive Fast Build',
      creative: '99+ PageSpeed Guarantee',
      expert: '99+ PageSpeed + Edge CDN',
    },
    {
      feature: 'UI/UX Design Revisions',
      beginner: beginnerPlan.revisions,
      creative: creativePlan.revisions,
      expert: expertPlan.revisions,
    },
    {
      feature: 'SEO, Schema.org JSON-LD & Google Maps',
      beginner: 'Foundational On-Page SEO',
      creative: 'Full GMB, Social & JSON-LD',
      expert: 'Enterprise AI-SEO & Sitelinks',
    },
    {
      feature: 'Engineering Support & Backup SLA',
      beginner: beginnerPlan.supportLevel,
      creative: creativePlan.supportLevel,
      expert: expertPlan.supportLevel,
    },
  ];

  const handleSelectManagedPlan = (plan: typeof beginnerPlan) => {
    const quote = buildQuotationForServiceTier(
      'Ecommerce & Custom Web Design',
      plan.name,
      currency,
      [],
      usdToInrRate
    );
    openContactModal(plan.name, quote.formattedBrief);
  };

  return (
    <div className="bg-white text-slate-900" data-accent-focus="indigo">
      {/* Executive Light Editorial Hero */}
      <section className="pt-28 sm:pt-36 pb-16 sm:pb-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlurKex direction="up" blurPx={10}>
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-6"
            >
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePage('home');
                }}
                className="hover:text-slate-900 rounded-full transition-colors"
              >
                Home
              </a>
              <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
              <span className="text-slate-900">Pricing Plan</span>
            </nav>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div className="max-w-3xl space-y-5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-[11px] font-bold uppercase tracking-[0.16em] text-indigo-700">
                  <span>3-Tier Transparent Rate Card · Basic, Standard &amp; Premium</span>
                </div>

                <h1
                  className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-slate-900 font-[Outfit] leading-[1.08]"
                  style={{ textWrap: 'balance' }}
                >
                  Clear, Fixed Pricing for Every Digital Build
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                  Every one of Kexora&apos;s 24 services is structured into
                  three fixed packages—Basic, Standard, and Premium—priced 30%
                  below typical agency rates with zero surprise invoices.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={scrollToRateCard}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition-colors cursor-pointer"
                  >
                    <span>Browse All 24-Service Rates</span>
                    <ArrowDown className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      openContactModal(
                        'Ecommerce & Custom Web Design — Standard Tier'
                      )
                    }
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-slate-900 border border-slate-200 hover:border-slate-900 text-sm font-bold transition-colors cursor-pointer"
                  >
                    <span>Open Live Quotation Desk</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Clean Hairline Key Facts Bar */}
            <div className="mt-14 pt-8 border-t border-slate-200/80 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {[
                { label: 'Services Priced', value: '24 Individual Services' },
                { label: 'Package Structure', value: 'Basic · Standard · Premium' },
                { label: 'Studio Advantage', value: '30% Below Agency Rates' },
                { label: 'Ownership', value: '100% Source & Credentials' },
              ].map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                    {stat.label}
                  </div>
                  <div className="text-sm sm:text-base font-extrabold text-slate-900 font-[Outfit]">
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>
          </BlurKex>
        </div>
      </section>

      {/* Section 1: Quick Single-Service 3-Tier Comparator */}
      <PricingSection
        onNavigatePath={onNavigatePath}
        hideQuickServicePreview
        openContactModalWithService={(serviceName, details) =>
          openContactModal(serviceName, details)
        }
      />

      {/* Section 2: Complete 24-Service Individual Rate Card & Bundle Builder */}
      <section
        id="service-rate-card"
        className="py-16 sm:py-24 bg-white text-slate-900 border-b border-slate-200/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header + Search Pill */}
          <BlurKex
            direction="up"
            blurPx={12}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200/80"
          >
            <div className="max-w-2xl">
              <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-700 mb-2.5">
                Complete 24-Service Rate Card · Custom Bundle Builder
              </div>
              <h2
                className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-[Outfit] leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                Compare All 24 Services &amp; Build a Bundle Quote
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Switch between Basic, Standard, and Premium on any service
                below, open its full guide, or add multiple services to generate
                one combined studio quotation.
              </p>
            </div>

            <div className="w-full lg:w-80 shrink-0">
              <label htmlFor="pricing-rate-card-search" className="sr-only">
                Search all 24 priced services
              </label>
              <div className="relative flex items-center">
                <Search className="w-4 h-4 text-slate-400 absolute left-4 pointer-events-none" />
                <input
                  id="pricing-rate-card-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search services (WordPress, App, SEO, Logo)..."
                  className="w-full pl-11 pr-10 py-3 rounded-full bg-slate-50 border border-slate-200/90 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search query"
                    className="absolute right-3 p-1 rounded-full text-slate-400 hover:text-slate-900 hover:bg-slate-200/60 transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </BlurKex>

          {/* Unified Segmented Pillar Filter Pills + Billing Type Toggle */}
          <div className="py-6 border-b border-slate-200/80 mb-10 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter priced services by capability pillar"
              className="flex flex-wrap items-center gap-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedPillar === 'all'}
                onClick={() => setSelectedPillar('all')}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer inline-flex items-center gap-2 ${
                  selectedPillar === 'all'
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100/80 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900'
                }`}
              >
                <span>All 24</span>
                <span
                  className={`text-[11px] font-mono tabular-nums ${
                    selectedPillar === 'all' ? 'text-slate-300' : 'text-slate-400'
                  }`}
                >
                  24
                </span>
              </button>

              {SERVICE_PILLAR_META.map((pillar) => {
                const isSelected = selectedPillar === pillar.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedPillar(pillar.id)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer inline-flex items-center gap-2 ${
                      isSelected
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100/80 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900'
                    }`}
                  >
                    <span
                      className={isSelected ? 'text-indigo-300' : 'text-slate-500'}
                    >
                      {PILLAR_ICONS[pillar.id]}
                    </span>
                    <span>{pillar.shortName}</span>
                    <span
                      className={`text-[11px] font-mono tabular-nums ${
                        isSelected ? 'text-slate-300' : 'text-slate-400'
                      }`}
                    >
                      6
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <span className="text-xs text-slate-500 font-semibold">
                Billing:
              </span>
              <div className="inline-flex items-center p-1 bg-slate-100 rounded-full border border-slate-200/80">
                {(
                  [
                    { id: 'all', label: 'All' },
                    { id: 'one-time', label: 'One-Time (20)' },
                    { id: 'monthly', label: 'Monthly (4)' },
                  ] as const
                ).map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setBillingFilter(b.id)}
                    className={`px-3.5 py-1.5 text-xs font-bold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      billingFilter === b.id
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 3-Column Tier Guide Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-8 mb-10 border-b border-slate-200/80">
            <div className="space-y-1">
              <div className="text-xs font-bold text-slate-900">
                01 · Basic (Starter Scope)
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Essential build for lean launches and early-stage founders with
                fast turnaround and clear fixed scope.
              </p>
            </div>
            <div className="space-y-1 md:pl-6 md:border-l border-slate-200/80">
              <div className="text-xs font-bold text-indigo-700">
                02 · Standard (Most Popular)
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Custom brand UI/UX, 99+ speed tuning, full core integrations,
                and 2–3 dedicated revision rounds.
              </p>
            </div>
            <div className="space-y-1 md:pl-6 md:border-l border-slate-200/80">
              <div className="text-xs font-bold text-slate-900">
                03 · Premium (Enterprise Scale)
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Advanced automation, AI-SEO graphs, unlimited revisions, and
                priority senior engineering SLA.
              </p>
            </div>
          </div>

          {/* Empty Search State */}
          {filteredServices.length === 0 ? (
            <div className="py-16 text-center border-b border-slate-200/80 space-y-4">
              <p className="text-base font-bold text-slate-900 font-[Outfit]">
                No matching service found for &ldquo;{searchQuery}&rdquo;
              </p>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Try clearing your filter or request a tailored custom quote for
                your exact requirement.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedPillar('all');
                    setBillingFilter('all');
                  }}
                  className="px-5 py-2.5 text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-full transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Filters</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openContactModal(searchQuery || 'Custom Project Quote')
                  }
                  className="px-5 py-2.5 text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white rounded-full transition-colors cursor-pointer"
                >
                  Request Custom Quote
                </button>
              </div>
            </div>
          ) : (
            /* 24 Service Pricing Columns — Open Hairline-Divided Editorial Layout */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-9 gap-y-12 items-stretch">
              {filteredServices.map((srv, idx) => {
                const tiers = getServiceTiers(srv.id);
                const catalogEntry = getServiceByIdOrTitle(srv.id);
                const activeTierId = getActiveTierForCard(srv.id);
                const activeTier = tiers[activeTierId];

                const kexoraPrice = convertFromInr(activeTier.kexoraPriceInr);
                const marketPrice = convertFromInr(activeTier.marketPriceInr);
                const savedAmount = Math.max(0, marketPrice - kexoraPrice);
                const priceSuffix = srv.billingCycle === 'monthly' ? '/mo' : '';

                const bundledEntry = selectedBundleItems.find(
                  (b) => b.serviceId === srv.id
                );
                const isSelectedInBundle = Boolean(
                  bundledEntry && bundledEntry.tierId === activeTierId
                );

                return (
                  <BlurKex
                    key={srv.id}
                    direction="up"
                    staggerIndex={idx % 6}
                    blurPx={12}
                    className={`group pt-6 flex flex-col justify-between transition-colors duration-200 ${
                      isSelectedInBundle
                        ? 'border-t-2 border-slate-900'
                        : 'border-t border-slate-200/90 hover:border-slate-900/50'
                    }`}
                  >
                    <div>
                      {/* Top Metadata Row */}
                      <div className="flex items-center justify-between gap-2 text-[11px] font-semibold mb-2.5 text-slate-500">
                        <span className="truncate">
                          <span className="font-mono text-slate-400">
                            {srv.index}
                          </span>{' '}
                          · {srv.pillarName}
                        </span>
                        {isSelectedInBundle ? (
                          <span className="inline-flex items-center rounded-full bg-slate-900 text-white px-2.5 py-0.5 text-[10px] font-bold shrink-0">
                            In Bundle
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-slate-500 tabular-nums shrink-0">
                            <Clock className="w-3 h-3 text-slate-400" />
                            {activeTier.turnaround}
                          </span>
                        )}
                      </div>

                      {/* Service Title (Clickable to /services/<slug>) */}
                      <div className="mb-3.5">
                        {catalogEntry ? (
                          <h3 className="text-lg sm:text-xl font-extrabold font-[Outfit] tracking-tight text-slate-900 leading-snug">
                            <a
                              href={catalogEntry.path}
                              onClick={(e) =>
                                handleOpenServiceLink(e, catalogEntry.path)
                              }
                              className="hover:text-indigo-700 transition-colors"
                            >
                              {srv.title}
                            </a>
                          </h3>
                        ) : (
                          <h3 className="text-lg sm:text-xl font-extrabold font-[Outfit] tracking-tight text-slate-900 leading-snug">
                            {srv.title}
                          </h3>
                        )}
                      </div>

                      {/* 3-Tier In-Card Pill Switcher */}
                      <div className="grid grid-cols-3 gap-1 p-1 rounded-full mb-4 bg-slate-100 border border-slate-200/80">
                        {TIER_ORDER.map((tId) => {
                          const pkg = tiers[tId];
                          const tPrice = convertFromInr(pkg.kexoraPriceInr);
                          const isCurrentTier = activeTierId === tId;
                          return (
                            <button
                              key={tId}
                              type="button"
                              onClick={() => handleCardTierSwitch(srv.id, tId)}
                              className={`py-2 px-2 rounded-full text-center transition-colors cursor-pointer ${
                                isCurrentTier
                                  ? 'bg-slate-900 text-white font-bold'
                                  : 'text-slate-600 hover:text-slate-900'
                              }`}
                            >
                              <div className="text-[11px] font-bold leading-none">
                                {pkg.tierLabel}
                              </div>
                              <div className="text-[11px] font-extrabold tabular-nums mt-1">
                                {symbol}
                                {formatAmount(tPrice)}
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {/* Active Tier Subtitle */}
                      <p className="text-xs sm:text-[13px] leading-relaxed mb-4 text-slate-600">
                        {activeTier.subtitle}
                      </p>

                      {/* Active Tier Price & Savings Readout */}
                      <div className="py-3.5 mb-4 border-y border-slate-200/80 flex items-baseline justify-between gap-2 flex-wrap">
                        <div className="flex items-baseline gap-1">
                          <span className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 font-[Outfit] tabular-nums">
                            {symbol}
                            {formatAmount(kexoraPrice)}
                          </span>
                          <span className="text-xs text-slate-500 font-medium">
                            {priceSuffix || `· ${srv.billingLabel}`}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 text-xs">
                          <span className="text-slate-400 line-through tabular-nums">
                            {symbol}
                            {formatAmount(marketPrice)}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-[11px] font-bold text-emerald-700 tabular-nums">
                            Save {symbol}
                            {formatAmount(savedAmount)}
                          </span>
                        </div>
                      </div>

                      {/* Deliverables List for Selected Tier */}
                      <ul className="space-y-2 mb-5 text-xs sm:text-[13px] text-slate-700">
                        {activeTier.deliverables.map((deliv, dIdx) => (
                          <li key={dIdx} className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 shrink-0 mt-0.5 text-emerald-700" />
                            <span className="leading-snug">{deliv}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-3 pt-2">
                      {catalogEntry && (
                        <a
                          href={catalogEntry.path}
                          onClick={(e) =>
                            handleOpenServiceLink(e, catalogEntry.path)
                          }
                          className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700 hover:text-slate-900 transition-colors"
                        >
                          <span>View full scope &amp; FAQs</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                      )}

                      {/* Dual Pill Action Row */}
                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() =>
                            toggleBundleService(srv.id, activeTierId)
                          }
                          className={`py-2.5 px-3 text-xs font-bold rounded-full border transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer ${
                            isSelectedInBundle
                              ? 'bg-emerald-700 border-emerald-700 text-white hover:bg-emerald-800'
                              : 'bg-white border-slate-200 text-slate-800 hover:border-slate-900 hover:text-slate-900'
                          }`}
                        >
                          {isSelectedInBundle ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Added</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" />
                              <span>Add Bundle</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            const quote = buildQuotationForServiceTier(
                              srv.title,
                              formatTierOptionValue(activeTierId),
                              currency,
                              [],
                              usdToInrRate
                            );
                            openContactModal(
                              `${srv.title} — ${activeTier.tierLabel} Tier`,
                              quote.formattedBrief
                            );
                          }}
                          className="py-2.5 px-3 text-xs font-bold rounded-full transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer bg-slate-900 text-white hover:bg-slate-800"
                        >
                          <span>Book {activeTier.tierLabel}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </BlurKex>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Section 3: Currency-Aware Monthly Managed Retainer Matrix */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] text-slate-900 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-200/80">
            <div className="max-w-2xl">
              <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-700 mb-2.5">
                Ongoing Managed Retainers · {currency}
              </div>
              <h2
                className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-[Outfit]"
                style={{ textWrap: 'balance' }}
              >
                Compare Beginner, Creative &amp; Expert Managed Plans
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                Prefer a single monthly engineering partner covering build,
                hosting, speed tuning, and updates? Compare our three managed
                retainers side by side.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
            <table className="w-full min-w-[680px] text-left text-xs sm:text-sm border-collapse tabular-nums">
              <thead>
                <tr className="border-b border-slate-200/90 text-xs font-bold text-slate-500 uppercase tracking-[0.12em]">
                  <th className="py-5 pr-6 w-[28%]">Deliverable / Capability</th>
                  <th className="py-5 px-5 w-[24%]">Beginner Plan</th>
                  <th className="py-5 px-5 w-[24%] text-slate-900 bg-white/80">
                    Creative Plan · Popular
                  </th>
                  <th className="py-5 pl-5 w-[24%]">Expert Plan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80 text-slate-700">
                {comparisonRows.map((row, i) => (
                  <tr key={i}>
                    <td className="py-4 pr-6 font-bold text-slate-900">
                      {row.feature}
                    </td>
                    <td className="py-4 px-5 text-slate-600 text-xs sm:text-sm">
                      {row.beginner}
                    </td>
                    <td className="py-4 px-5 text-slate-900 font-semibold text-xs sm:text-sm bg-white/80">
                      {row.creative}
                    </td>
                    <td className="py-4 pl-5 text-slate-700 text-xs sm:text-sm">
                      {row.expert}
                    </td>
                  </tr>
                ))}

                {/* Direct Action Row */}
                <tr>
                  <td className="py-6 pr-6 text-xs font-semibold text-slate-500">
                    Start a managed retainer
                  </td>
                  {PRICING_PLANS.map((plan) => (
                    <td
                      key={plan.id}
                      className={`py-6 ${
                        plan.popular
                          ? 'px-5 bg-white/80'
                          : plan.id === 'expert-plan'
                            ? 'pl-5'
                            : 'px-5'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleSelectManagedPlan(plan)}
                        className={`w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                          plan.popular
                            ? 'bg-slate-900 hover:bg-slate-800 text-white'
                            : 'bg-white text-slate-900 border border-slate-300 hover:border-slate-900'
                        }`}
                      >
                        <span>
                          {plan.popular
                            ? `Book ${plan.name.replace(' Plan', '')}`
                            : `Select ${plan.name.replace(' Plan', '')}`}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 4: Testimonials & FAQs */}
      <TestimonialsFaq />

      {/* Floating Glass Multi-Service Bundle Bar */}
      {resolvedBundleDetails.length > 0 && (
        <div className="fixed bottom-4 inset-x-0 z-40 px-4 pointer-events-none">
          <div className="max-w-5xl mx-auto pointer-events-auto rounded-3xl bg-slate-900/95 backdrop-blur-2xl backdrop-saturate-180 border border-white/15 text-white p-4 sm:px-6 sm:py-4 shadow-[0_24px_60px_rgba(15,23,42,0.42)] transition-all duration-300">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <Layers className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="font-bold text-white">
                    {resolvedBundleDetails.length} Service
                    {resolvedBundleDetails.length > 1 ? 's' : ''} in Quotation
                    Bundle
                  </span>
                  <span aria-hidden="true" className="text-slate-500">
                    ·
                  </span>
                  <span className="text-slate-300 truncate max-w-xs sm:max-w-md">
                    {resolvedBundleDetails
                      .map(
                        (i) => `${i.service.title} (${i.tierPkg.tierLabel})`
                      )
                      .join(' + ')}
                  </span>
                </div>

                <div className="flex flex-wrap items-baseline gap-3 text-xs tabular-nums">
                  <span className="text-slate-400">
                    Market Total:{' '}
                    <span className="line-through">
                      {symbol}
                      {formatAmount(bundleTotals.marketTotal)}
                    </span>
                  </span>
                  <span className="text-base sm:text-lg font-extrabold text-white font-[Outfit]">
                    Kexora Quote: {symbol}
                    {formatAmount(bundleTotals.kexoraTotal)}
                  </span>
                  <span className="text-emerald-400 font-bold">
                    Save {symbol}
                    {formatAmount(bundleTotals.savedTotal)}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 self-end lg:self-center shrink-0">
                <button
                  type="button"
                  onClick={() => setSelectedBundleItems([])}
                  className="px-4 py-2.5 text-xs font-bold text-slate-300 hover:text-white bg-white/10 hover:bg-white/15 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={handleEnquireBundle}
                  className="px-6 py-2.5 text-xs sm:text-sm font-extrabold bg-white hover:bg-slate-200 text-slate-900 rounded-full transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Open Bundle Quotation</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Schema.org Structured Data (JSON-LD) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Product',
                '@id': 'https://kexora.in/pricing#plans',
                name: 'Kexora 3-Tier Custom Web Design, App, Game & SEO Pricing',
                description:
                  'Transparent Basic, Standard, and Premium 3-tier pricing across all 24 Kexora services—engineered at 30% below standard market rates.',
                brand: {
                  '@type': 'Brand',
                  name: 'Kexora',
                },
                offers: {
                  '@type': 'AggregateOffer',
                  priceCurrency: 'INR',
                  lowPrice: '999',
                  highPrice: '57499',
                  offerCount: '72',
                },
              },
            ],
          }),
        }}
      />
    </div>
  );
};

import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ActiveTab, ServiceTierId } from '../../types';
import {
  getRelatedServices,
  getServiceBySlug,
  KEXORA_VS_OTHERS_ROWS,
} from '../../data/servicesCatalog';
import {
  buildQuotationForServiceTier,
  formatTierOptionValue,
  getServiceTiers,
  TIER_ORDER,
} from '../../data/tieredPricingEngine';
import { BlurKex, useCurrency } from '../universal';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Minus,
} from 'lucide-react';

interface ServiceDetailPageProps {
  slug: string;
  openContactModal: (serviceName?: string, details?: string) => void;
  onNavigatePage: (page: ActiveTab) => void;
  onNavigatePath: (path: string) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({
  slug,
  openContactModal,
  onNavigatePage,
  onNavigatePath,
}) => {
  const { currency, symbol, usdToInrRate, convertFromInr, formatAmount } =
    useCurrency();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const service = useMemo(() => getServiceBySlug(slug), [slug]);
  const tiers = useMemo(
    () => (service ? getServiceTiers(service.id) : null),
    [service]
  );
  const relatedServices = useMemo(
    () => (service ? getRelatedServices(service.slug, 5) : []),
    [service]
  );

  if (!service || !tiers) {
    return (
      <section
        className="pt-32 pb-28 bg-white text-slate-900"
        data-accent-focus="indigo"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-700">
            Service Not Found
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-[Outfit] text-slate-900">
            We couldn&apos;t find that service page.
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Explore all 24 Kexora services to find the exact web, app, game,
            SEO, or brand capability you need.
          </p>
          <div className="pt-2">
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePath('/services');
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Services</span>
            </a>
          </div>
        </div>
      </section>
    );
  }

  const priceSuffix = service.billingCycle === 'monthly' ? '/mo' : '';

  const handleSelectTier = (tierId: ServiceTierId) => {
    const quote = buildQuotationForServiceTier(
      service.title,
      formatTierOptionValue(tierId),
      currency,
      [],
      usdToInrRate
    );
    const tierLabel = tiers[tierId].tierLabel;
    openContactModal(`${service.title} — ${tierLabel} Tier`, quote.formattedBrief);
  };

  const scrollToPackages = () => {
    const el = document.getElementById('packages-pricing');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleLinkNavigation = (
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
    event.preventDefault();
    onNavigatePath(path);
  };

  return (
    <div className="bg-white text-slate-900" data-accent-focus="indigo">
      {/* 1. Breadcrumb & Service Hero */}
      <section className="pt-28 sm:pt-36 pb-16 sm:pb-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlurKex direction="up" blurPx={10}>
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500 mb-6"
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
              <ChevronRight className="w-3.5 h-3.5 text-slate-300 shrink-0" />
              <a
                href="/services"
                onClick={(e) => handleLinkNavigation(e, '/services')}
                className="hover:text-slate-900 rounded-full transition-colors"
              >
                Services
              </a>
              <ChevronRight className="w-3.5 h-3.5 text-slate-300 shrink-0" />
              <span className="text-slate-500">{service.pillarName}</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-300 shrink-0" />
              <span className="text-slate-900">{service.shortTitle}</span>
            </nav>

            <div className="max-w-4xl space-y-6">
              {/* Pillar + Delivery Timeline Pills */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-700">
                  <span className="font-mono text-slate-500">{service.index}</span>
                  <span>{service.pillarName}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200/80 text-xs font-semibold text-slate-700 tabular-nums">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>Typical Delivery: {service.turnaround}</span>
                </span>
              </div>

              {/* H1 Service Name */}
              <h1
                className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-slate-900 font-[Outfit] leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                {service.title}
              </h1>

              {/* Plain-English Overview */}
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl">
                {service.overview}
              </p>

              {/* Micro-Deliverables Pills */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {service.microDeliverables.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200/80 text-xs font-semibold text-slate-700"
                  >
                    <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>

              {/* Dual Hero CTA Pills */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={scrollToPackages}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition-colors cursor-pointer"
                >
                  <span>Compare Packages &amp; Pricing</span>
                  <ArrowDown className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    openContactModal(
                      service.title,
                      `Hi Kexora team, I would like a free consultation for ${service.title}.`
                    )
                  }
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-slate-900 border border-slate-200 hover:border-slate-900 text-sm font-bold transition-colors cursor-pointer"
                >
                  <span>Book Free Consultation</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </BlurKex>
        </div>
      </section>

      {/* 2. What This Service Includes & Who It's For */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left: Who Needs This */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-700 mb-2.5">
                  Who Needs This
                </div>
                <h2
                  className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 font-[Outfit]"
                  style={{ textWrap: 'balance' }}
                >
                  Built for Teams Ready to Move Faster
                </h2>
                <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                  {service.plainSummary}
                </p>
              </div>

              <ul className="divide-y divide-slate-200/80 border-t border-slate-200/80">
                {service.whoNeedsThis.map((point, idx) => (
                  <li
                    key={idx}
                    className="py-4 flex items-start gap-3 text-sm text-slate-700 leading-relaxed"
                  >
                    <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Core Capabilities & Deliverables */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-700 mb-2.5">
                  Core Capabilities &amp; Deliverables
                </div>
                <h2
                  className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 font-[Outfit]"
                  style={{ textWrap: 'balance' }}
                >
                  What Is Included in Every Kexora Build
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-2 border-t border-slate-200/80">
                {service.coreCapabilities.map((cap, idx) => (
                  <div
                    key={cap.title}
                    className="py-6 border-b border-slate-200/80 space-y-2"
                  >
                    <div className="text-[11px] font-mono font-bold text-indigo-700 tabular-nums">
                      0{idx + 1}
                    </div>
                    <h3 className="text-base font-extrabold text-slate-900 font-[Outfit]">
                      {cap.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {cap.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Tier Pricing & Feature Comparison (Basic vs Standard vs Premium) */}
      <section
        id="packages-pricing"
        className="py-16 sm:py-24 bg-white border-b border-slate-200/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl pb-8 border-b border-slate-200/80">
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-700 mb-2.5">
              Transparent 3-Tier Studio Packages · {service.billingLabel}
            </div>
            <h2
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-[Outfit]"
              style={{ textWrap: 'balance' }}
            >
              Compare Basic, Standard &amp; Premium
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              Every tier is fixed-scope and priced 30% below typical agency
              rates — with clear delivery timelines and zero surprise add-ons.
            </p>
          </div>

          {/* Borderless Outer-Edge Hairline Comparison Matrix */}
          <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
            <table className="w-full min-w-[720px] text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200/90 align-top">
                  <th className="py-7 pr-6 w-[24%] text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
                    Package Breakdown
                  </th>
                  {TIER_ORDER.map((tierId) => {
                    const pkg = tiers[tierId];
                    const price = convertFromInr(pkg.kexoraPriceInr);
                    const marketPrice = convertFromInr(pkg.marketPriceInr);
                    const saved = Math.max(0, marketPrice - price);
                    const isPopular = tierId === 'standard';

                    return (
                      <th
                        key={tierId}
                        className={`py-7 px-5 w-[25.33%] align-top ${
                          isPopular ? 'bg-slate-50/90' : ''
                        }`}
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-base font-extrabold text-slate-900 font-[Outfit]">
                              {pkg.tierLabel}
                            </span>
                            {isPopular && (
                              <span className="px-2.5 py-0.5 rounded-full bg-slate-900 text-white text-[10px] font-bold uppercase tracking-wider">
                                Most Popular
                              </span>
                            )}
                          </div>

                          <div className="pt-1">
                            <div className="text-2xl sm:text-3xl font-black text-slate-900 font-[Outfit] tabular-nums">
                              {symbol}
                              {formatAmount(price)}
                              {priceSuffix && (
                                <span className="text-xs font-semibold text-slate-500 ml-0.5">
                                  {priceSuffix}
                                </span>
                              )}
                            </div>
                            <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs">
                              <span className="line-through text-slate-400 tabular-nums font-medium">
                                {symbol}
                                {formatAmount(marketPrice)}
                                {priceSuffix}
                              </span>
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-[11px] font-bold text-emerald-700 tabular-nums">
                                Save {symbol}
                                {formatAmount(saved)}
                              </span>
                            </div>
                          </div>

                          <p className="text-xs font-normal text-slate-600 leading-relaxed pt-1">
                            {pkg.subtitle}
                          </p>
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200/80 text-sm">
                {/* Turnaround Row */}
                <tr>
                  <td className="py-4 pr-6 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Delivery Timeline
                  </td>
                  {TIER_ORDER.map((tierId) => (
                    <td
                      key={tierId}
                      className={`py-4 px-5 font-bold text-slate-900 tabular-nums ${
                        tierId === 'standard' ? 'bg-slate-50/90' : ''
                      }`}
                    >
                      {tiers[tierId].turnaround}
                    </td>
                  ))}
                </tr>

                {/* Revisions Row */}
                <tr>
                  <td className="py-4 pr-6 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Design &amp; Code Revisions
                  </td>
                  {TIER_ORDER.map((tierId) => (
                    <td
                      key={tierId}
                      className={`py-4 px-5 text-slate-700 font-medium ${
                        tierId === 'standard' ? 'bg-slate-50/90' : ''
                      }`}
                    >
                      {tiers[tierId].revisions}
                    </td>
                  ))}
                </tr>

                {/* Domain-Specific Comparison Rows */}
                {service.comparisonRows.map((row) => (
                  <tr key={row.feature}>
                    <td className="py-4 pr-6 text-xs font-bold uppercase tracking-wider text-slate-500">
                      {row.feature}
                    </td>
                    <td className="py-4 px-5 text-slate-700">{row.basic}</td>
                    <td className="py-4 px-5 text-slate-900 font-semibold bg-slate-50/90">
                      {row.standard}
                    </td>
                    <td className="py-4 px-5 text-slate-700">{row.premium}</td>
                  </tr>
                ))}

                {/* Deliverables Row */}
                <tr className="align-top">
                  <td className="py-6 pr-6 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Included Deliverables
                  </td>
                  {TIER_ORDER.map((tierId) => (
                    <td
                      key={tierId}
                      className={`py-6 px-5 ${
                        tierId === 'standard' ? 'bg-slate-50/90' : ''
                      }`}
                    >
                      <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                        {tiers[tierId].deliverables.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                            <span className="leading-snug">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>

                {/* Support SLA Row */}
                <tr>
                  <td className="py-4 pr-6 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Support SLA
                  </td>
                  {TIER_ORDER.map((tierId) => (
                    <td
                      key={tierId}
                      className={`py-4 px-5 text-xs sm:text-sm text-slate-700 font-medium ${
                        tierId === 'standard' ? 'bg-slate-50/90' : ''
                      }`}
                    >
                      {tiers[tierId].support}
                    </td>
                  ))}
                </tr>

                {/* Booking CTA Row */}
                <tr>
                  <td className="py-6 pr-6 text-xs font-semibold text-slate-500">
                    Ready to start?
                  </td>
                  {TIER_ORDER.map((tierId) => {
                    const isPopular = tierId === 'standard';
                    const pkg = tiers[tierId];
                    return (
                      <td
                        key={tierId}
                        className={`py-6 px-5 ${
                          isPopular ? 'bg-slate-50/90' : ''
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => handleSelectTier(tierId)}
                          className={`w-full inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                            isPopular
                              ? 'bg-slate-900 hover:bg-slate-800 text-white'
                              : 'bg-white text-slate-900 border border-slate-300 hover:border-slate-900'
                          }`}
                        >
                          <span>
                            {isPopular
                              ? `Book ${pkg.tierLabel}`
                              : `Select ${pkg.tierLabel}`}
                          </span>
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. Kexora vs Typical Freelancers / Template Agencies */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl pb-8 border-b border-slate-200/80">
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-700 mb-2.5">
              Why Businesses Switch to Kexora
            </div>
            <h2
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-[Outfit]"
              style={{ textWrap: 'balance' }}
            >
              Kexora vs. Typical Agencies &amp; Freelancers
            </h2>
          </div>

          <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
            <table className="w-full min-w-[640px] text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200/90 text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                  <th className="py-5 pr-6 w-[26%]">What Matters</th>
                  <th className="py-5 px-6 w-[38%] text-slate-900">
                    Kexora Engineering Studio
                  </th>
                  <th className="py-5 pl-6 w-[36%]">
                    Typical Agency / Freelancer
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80 text-sm">
                {KEXORA_VS_OTHERS_ROWS.map((row) => (
                  <tr key={row.criterion}>
                    <td className="py-5 pr-6 font-bold text-slate-900">
                      {row.criterion}
                    </td>
                    <td className="py-5 px-6 text-slate-800">
                      <div className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                        <span className="font-medium leading-relaxed">
                          {row.kexora}
                        </span>
                      </div>
                    </td>
                    <td className="py-5 pl-6 text-slate-500">
                      <div className="flex items-start gap-2.5">
                        <Minus className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">
                          {row.typicalAgency}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. Service-Specific FAQ Accordion */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="pb-8 border-b border-slate-200/80">
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-700 mb-2.5">
              Common Questions · {service.shortTitle}
            </div>
            <h2
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-[Outfit]"
              style={{ textWrap: 'balance' }}
            >
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-slate-200/80">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left py-1 rounded-full cursor-pointer group"
                  >
                    <span className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-indigo-700 transition-colors font-[Outfit]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-slate-900' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 pr-8 text-sm sm:text-base text-slate-600 leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Related Services in Same Pillar + Back Navigation */}
      <section className="py-16 sm:py-20 pb-24 sm:pb-28 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200/80">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-700 mb-2">
                More in {service.pillarName}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 font-[Outfit]">
                Related Services
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="/services"
                onClick={(e) => handleLinkNavigation(e, '/services')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white text-slate-900 border border-slate-200 hover:border-slate-900 text-xs font-bold transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to All Services</span>
              </a>

              <a
                href="/pricing"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePage('pricing');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-slate-900 text-white hover:bg-slate-800 text-xs font-bold transition-colors"
              >
                <span>View All 24-Service Price List</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10">
            {relatedServices.map((rel) => (
              <a
                key={rel.id}
                href={rel.path}
                onClick={(e) => handleLinkNavigation(e, rel.path)}
                className="group py-6 border-b border-slate-200/80 hover:border-slate-900/50 transition-colors flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
                    <span>{rel.index}</span>
                    <span>{rel.turnaround}</span>
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 group-hover:text-indigo-700 transition-colors font-[Outfit]">
                    {rel.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                    {rel.plainSummary}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">
                  <span>Explore Service</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

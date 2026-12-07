import React, { useState, useMemo } from 'react';
import {
  INDIVIDUAL_SERVICE_PRICING,
  KEXORA_SERVICE_PILLARS,
} from '../../data/agencyData';
import { getServiceByIdOrTitle } from '../../data/servicesCatalog';
import {
  buildQuotationForServiceTier,
  findServicePricingItem,
  formatTierOptionValue,
  getServiceTiers,
  TIER_ORDER,
} from '../../data/tieredPricingEngine';
import { ServiceTierId } from '../../types';
import { BlurKex, Dropdown, DropdownGroup, useCurrency } from '../universal';
import {
  Check,
  ArrowRight,
  ArrowUpRight,
  Clock,
} from 'lucide-react';

interface PricingProps {
  openContactModalWithService?: (serviceName: string, details?: string) => void;
  onViewAllPage?: () => void;
  onNavigatePath?: (path: string) => void;
  hideQuickServicePreview?: boolean;
}

export const PricingSection: React.FC<PricingProps> = ({
  openContactModalWithService,
  onViewAllPage,
  onNavigatePath,
}) => {
  const { currency, symbol, usdToInrRate, convertFromInr, formatAmount } =
    useCurrency();
  const [selectedServiceTitle, setSelectedServiceTitle] = useState<string>(
    INDIVIDUAL_SERVICE_PRICING[0].title
  );

  // Resolve the active service item, its catalog metadata, and its 3 tiers
  const activeService = useMemo(
    () => findServicePricingItem(selectedServiceTitle),
    [selectedServiceTitle]
  );

  const activeCatalogEntry = useMemo(
    () => getServiceByIdOrTitle(activeService.id),
    [activeService.id]
  );

  const activeTiers = useMemo(
    () => getServiceTiers(activeService.id),
    [activeService.id]
  );

  // Build grouped options for <Dropdown /> containing all 24 services + 4 main pillars
  const serviceDropdownGroups: DropdownGroup[] = useMemo(() => {
    const buildPillarGroup = (
      pillarId: 'web-dev' | 'app-game' | 'seo-marketing' | 'creative-business',
      label: string
    ): DropdownGroup => ({
      label,
      options: INDIVIDUAL_SERVICE_PRICING.filter(
        (srv) => srv.pillarId === pillarId
      ).map((srv) => {
        const t = getServiceTiers(srv.id);
        const basicPrice = convertFromInr(t.basic.kexoraPriceInr);
        const premPrice = convertFromInr(t.premium.kexoraPriceInr);
        return {
          value: srv.title,
          label: `${srv.index}. ${srv.title}`,
          sublabel: `${symbol}${formatAmount(basicPrice)} – ${symbol}${formatAmount(premPrice)}`,
        };
      }),
    });

    return [
      buildPillarGroup(
        'web-dev',
        '01 · Web Design & Development (6 Services)'
      ),
      buildPillarGroup(
        'app-game',
        '02 · App & Game Development (6 Services)'
      ),
      buildPillarGroup(
        'seo-marketing',
        '03 · Digital Marketing & SEO (6 Services)'
      ),
      buildPillarGroup(
        'creative-business',
        '04 · Creative & Business Services (6 Services)'
      ),
      {
        label: '4 Core Engineering Pillars',
        options: KEXORA_SERVICE_PILLARS.map((p, idx) => ({
          value: p.category,
          label: `Pillar 0${idx + 1}: ${p.category}`,
          sublabel: '3 Tiers Available',
        })),
      },
    ];
  }, [convertFromInr, formatAmount, symbol]);

  const handleBookServiceTier = (tierId: ServiceTierId) => {
    if (!openContactModalWithService) return;
    const tierPkg = activeTiers[tierId];
    const quote = buildQuotationForServiceTier(
      activeService.title,
      formatTierOptionValue(tierId),
      currency,
      [],
      usdToInrRate
    );
    openContactModalWithService(
      `${activeService.title} — ${tierPkg.tierLabel} Tier`,
      quote.formattedBrief
    );
  };

  const handleOpenServiceGuide = (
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

  const priceSuffix = activeService.billingCycle === 'monthly' ? '/mo' : '';

  return (
    <section
      id="pricing"
      className="py-16 sm:py-24 bg-[#F8FAFC] text-slate-900 border-b border-slate-200/80"
      data-accent-focus="indigo"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section Heading */}
        <BlurKex
          direction="up"
          blurPx={12}
          className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6"
        >
          <div className="max-w-3xl">
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-700 mb-2.5">
              Quick Package Explorer · 3 Fixed Tiers Per Service
            </div>
            <h2
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-[Outfit] leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              Inspect Basic, Standard &amp; Premium for Any Service
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              Pick any of Kexora&apos;s 24 services below to compare scope,
              turnaround, revisions, and transparent fixed rates side by side.
            </p>
          </div>

          {onViewAllPage && (
            <button
              type="button"
              onClick={onViewAllPage}
              className="px-5 py-2.5 text-xs sm:text-sm font-bold text-slate-900 bg-white hover:bg-slate-900 hover:text-white border border-slate-200 hover:border-slate-900 rounded-full transition-colors inline-flex items-center gap-2 whitespace-nowrap self-start lg:self-end shrink-0 cursor-pointer"
            >
              <span>View All 24 Services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </BlurKex>

        {/* Hairline-Divided Service Selector Bar */}
        <div className="relative z-30 py-6 border-y border-slate-200/80 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold uppercase tracking-[0.14em] text-indigo-700">
                  Step 1 · Choose Any Service (All 24)
                </span>
                <span className="font-medium text-slate-500">
                  {activeService.pillarName}
                </span>
              </div>

              <Dropdown
                id="pricing-section-service-dropdown"
                label="Select Service to Compare Basic, Standard & Premium"
                value={selectedServiceTitle}
                onChange={(nextService) => setSelectedServiceTitle(nextService)}
                groups={serviceDropdownGroups}
                searchable
                accent="indigo"
                searchPlaceholder="Search all 24 services (e.g. WordPress, Mobile App, SEO, Logo, GST)..."
              />
            </div>

            <div className="lg:col-span-5 lg:pl-7 lg:border-l lg:border-slate-200/80 flex flex-col sm:flex-row lg:flex-col xl:flex-row sm:items-center lg:items-start xl:items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-[11px] font-mono text-slate-500">
                  Service {activeService.index} · {activeService.billingLabel}
                </div>
                <div className="text-base font-extrabold text-slate-900 font-[Outfit] truncate">
                  {activeService.title}
                </div>
                <div className="text-xs text-slate-600 font-semibold mt-0.5 tabular-nums">
                  {symbol}
                  {formatAmount(convertFromInr(activeTiers.basic.kexoraPriceInr))}
                  {priceSuffix} – {symbol}
                  {formatAmount(convertFromInr(activeTiers.premium.kexoraPriceInr))}
                  {priceSuffix}
                </div>
              </div>

              {activeCatalogEntry && (
                <a
                  href={activeCatalogEntry.path}
                  onClick={(e) =>
                    handleOpenServiceGuide(e, activeCatalogEntry.path)
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 hover:border-slate-900 text-xs font-bold text-slate-900 transition-colors whitespace-nowrap shrink-0 self-start sm:self-center lg:self-start xl:self-center"
                >
                  <span>Full Service Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* 3 Side-by-Side Box-Free Hairline-Divided Tier Columns */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-x-10 gap-y-12 items-stretch">
          {TIER_ORDER.map((tierId, idx) => {
            const tierPkg = activeTiers[tierId];
            const isPopular = tierId === 'standard';
            const kexoraPrice = convertFromInr(tierPkg.kexoraPriceInr);
            const marketPrice = convertFromInr(tierPkg.marketPriceInr);
            const savedAmount = Math.max(0, marketPrice - kexoraPrice);

            const tierIndexLabel =
              tierId === 'basic'
                ? '01 · Starter Scope'
                : tierId === 'standard'
                  ? '02 · Balanced Growth'
                  : '03 · Enterprise Scale';

            return (
              <BlurKex
                key={`${activeService.id}-${tierId}`}
                direction="up"
                staggerIndex={idx}
                blurPx={12}
                className={`pt-7 flex flex-col justify-between transition-colors duration-200 ${
                  isPopular
                    ? 'border-t-2 border-slate-900'
                    : 'border-t border-slate-300/90 hover:border-slate-900'
                }`}
              >
                <div className="space-y-5">
                  {/* Top Metadata Line */}
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className={`font-bold uppercase tracking-[0.12em] ${
                        isPopular ? 'text-indigo-700' : 'text-slate-500'
                      }`}
                    >
                      {tierIndexLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-slate-500 font-medium tabular-nums">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {tierPkg.turnaround}
                    </span>
                  </div>

                  {/* Tier Heading */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <h3 className="text-2xl font-extrabold font-[Outfit] tracking-tight text-slate-900">
                        {tierPkg.tierLabel}
                      </h3>
                      {isPopular && (
                        <span className="inline-flex items-center rounded-full bg-slate-900 text-white px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                          Most Popular
                        </span>
                      )}
                    </div>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {tierPkg.subtitle}
                    </p>
                  </div>

                  {/* Price & Savings Hairline Readout */}
                  <div className="py-5 border-y border-slate-200/80 space-y-2">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 font-[Outfit] tabular-nums">
                        {symbol}
                        {formatAmount(kexoraPrice)}
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        {priceSuffix || `· ${activeService.billingLabel}`}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="text-slate-400 line-through tabular-nums font-medium">
                        Market {symbol}
                        {formatAmount(marketPrice)}
                        {priceSuffix}
                      </span>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-[11px] font-bold text-emerald-700 tabular-nums">
                        Save {symbol}
                        {formatAmount(savedAmount)}
                      </span>
                    </div>
                  </div>

                  {/* Revisions & Support Summary */}
                  <div className="pb-4 border-b border-slate-200/80 text-xs space-y-2 text-slate-700">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-slate-500">Revisions</span>
                      <span className="font-semibold text-slate-900 text-right">
                        {tierPkg.revisions}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-slate-500">Support SLA</span>
                      <span className="font-semibold text-slate-900 text-right">
                        {tierPkg.support}
                      </span>
                    </div>
                  </div>

                  {/* Deliverables List */}
                  <div className="space-y-2.5">
                    <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                      Included Deliverables
                    </div>
                    <ul className="space-y-2.5 text-sm">
                      {tierPkg.deliverables.map((deliv, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" />
                          <span className="leading-snug text-slate-700">
                            {deliv}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleBookServiceTier(tierId)}
                  className={`w-full mt-8 py-3.5 px-5 text-sm font-bold rounded-full transition-colors inline-flex items-center justify-center gap-2 cursor-pointer ${
                    isPopular
                      ? 'bg-slate-900 text-white hover:bg-slate-800'
                      : 'bg-white text-slate-900 border border-slate-300 hover:border-slate-900'
                  }`}
                >
                  <span>
                    {isPopular
                      ? `Book ${tierPkg.tierLabel} (${symbol}${formatAmount(kexoraPrice)})`
                      : `Select ${tierPkg.tierLabel} (${symbol}${formatAmount(kexoraPrice)})`}
                  </span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </BlurKex>
            );
          })}
        </div>
      </div>
    </section>
  );
};

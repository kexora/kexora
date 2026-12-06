import React, { useState, useEffect, useMemo } from 'react';
import { CurrencyCode, ProposalFormData, ServiceTierId } from '../../types';
import {
  KEXORA_SERVICE_PILLARS,
  INDIVIDUAL_SERVICE_PRICING,
  PRICING_PLANS,
} from '../../data/agencyData';
import {
  buildQuotationForServiceTier,
  detectTierFromText,
  findServicePricingItem,
  formatTierOptionValue,
  getServiceTiers,
  TIER_ORDER,
} from '../../data/tieredPricingEngine';
import {
  Send,
  CheckCircle2,
  ArrowUpRight,
  Copy,
  Check,
  RotateCcw,
  Wand2,
  Clock,
  ShieldCheck,
  Layers,
  FileText,
} from 'lucide-react';
import { Dropdown, DropdownGroup, DropdownOption } from './Dropdown';
import { useContextualTabTitle } from './tabTitle';

interface ContactFormProps {
  initialService?: string;
  initialDetails?: string;
  variant?: 'page' | 'compact';
  onSuccessClose?: () => void;
}

const QUICK_ADD_TAGS: {
  label: string;
  activeClass: string;
  inactiveClass: string;
}[] = [
  {
    label: 'Need Fast Delivery',
    activeClass: 'bg-amber-500 text-white border-amber-500 shadow-xs shadow-amber-500/25 font-semibold',
    inactiveClass: 'bg-amber-50/80 text-amber-800 border-amber-200/70 hover:bg-amber-100/90 hover:border-amber-300',
  },
  {
    label: 'Include Google SEO',
    activeClass: 'bg-cyan-600 text-white border-cyan-600 shadow-xs shadow-cyan-500/25 font-semibold',
    inactiveClass: 'bg-cyan-50/80 text-cyan-800 border-cyan-200/70 hover:bg-cyan-100/90 hover:border-cyan-300',
  },
  {
    label: 'Need Logo & Branding',
    activeClass: 'bg-rose-600 text-white border-rose-600 shadow-xs shadow-rose-500/25 font-semibold',
    inactiveClass: 'bg-rose-50/80 text-rose-800 border-rose-200/70 hover:bg-rose-100/90 hover:border-rose-300',
  },
  {
    label: 'Connect on WhatsApp',
    activeClass: 'bg-emerald-600 text-white border-emerald-600 shadow-xs shadow-emerald-500/25 font-semibold',
    inactiveClass: 'bg-emerald-50/80 text-emerald-800 border-emerald-200/70 hover:bg-emerald-100/90 hover:border-emerald-300',
  },
];

/**
 * Smart Enquiry & Tier Matcher:
 * Automatically maps any clicked button, service, tier (Basic / Standard / Premium),
 * or monthly plan across the website to the exact Service Dropdown, Tier Dropdown,
 * and Live Studio Quotation Card.
 */
function resolveSmartEnquirySelection(
  rawService?: string,
  rawDetails?: string,
  currency: CurrencyCode = 'INR'
): {
  serviceType: string;
  budgetRange: string;
  projectDetails: string;
  isBundleEnquiry: boolean;
} {
  const input = (rawService || '').trim();
  const detailsText = (rawDetails || '').trim();
  const combinedLower = `${input} ${detailsText}`.toLowerCase();

  const isBundleEnquiry =
    combinedLower.includes('bundle') && detailsText.includes('•');

  // 1. Check if a Monthly Retainer Plan was clicked directly
  if (combinedLower.includes('beginner plan')) {
    const srv = 'Landing Page & News Website Designing';
    const planLabel = 'Beginner Plan (₹999/mo + ₹8,000 setup)';
    const quote = buildQuotationForServiceTier(srv, planLabel, currency);
    return {
      serviceType: srv,
      budgetRange: planLabel,
      projectDetails: detailsText || quote.formattedBrief,
      isBundleEnquiry: false,
    };
  }
  if (combinedLower.includes('creative plan')) {
    const srv = 'Ecommerce & Custom Web Design';
    const planLabel = 'Creative Plan (₹2,499/mo + ₹18,000 setup)';
    const quote = buildQuotationForServiceTier(srv, planLabel, currency);
    return {
      serviceType: srv,
      budgetRange: planLabel,
      projectDetails: detailsText || quote.formattedBrief,
      isBundleEnquiry: false,
    };
  }
  if (combinedLower.includes('expert plan')) {
    const srv = 'Multi-Vendor Ecommerce Solutions';
    const planLabel = 'Expert Plan (₹4,999/mo + ₹40,000+ setup)';
    const quote = buildQuotationForServiceTier(srv, planLabel, currency);
    return {
      serviceType: srv,
      budgetRange: planLabel,
      projectDetails: detailsText || quote.formattedBrief,
      isBundleEnquiry: false,
    };
  }

  // 2. Resolve the matched service from all 24 services / 4 pillars
  const matchedServiceItem = findServicePricingItem(
    input || 'Ecommerce & Custom Web Design'
  );
  const detectedTier: ServiceTierId = detectTierFromText(
    `${input} ${detailsText}`,
    'standard'
  );
  const tierOptionValue = formatTierOptionValue(detectedTier);
  const quote = buildQuotationForServiceTier(
    matchedServiceItem.title,
    tierOptionValue,
    currency
  );

  return {
    serviceType: isBundleEnquiry ? input : matchedServiceItem.title,
    budgetRange: isBundleEnquiry
      ? 'Custom Multi-Service Bundle Quotation'
      : tierOptionValue,
    projectDetails:
      detailsText.length > 0 ? detailsText : quote.formattedBrief,
    isBundleEnquiry,
  };
}

export const ContactForm: React.FC<ContactFormProps> = ({
  initialService = '',
  initialDetails = '',
  variant = 'page',
  onSuccessClose,
}) => {
  const [quoteCurrency, setQuoteCurrency] = useState<CurrencyCode>('INR');
  const initialResolved = resolveSmartEnquirySelection(
    initialService,
    initialDetails,
    quoteCurrency
  );

  const [formData, setFormData] = useState<ProposalFormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    websiteUrl: '',
    serviceType: initialResolved.serviceType,
    budgetRange: initialResolved.budgetRange,
    projectDetails: initialResolved.projectDetails,
  });

  const [selectedQuickTags, setSelectedQuickTags] = useState<string[]>([]);
  const [userEditedMessage, setUserEditedMessage] = useState(false);
  const [copiedQuote, setCopiedQuote] = useState(false);

  // Sync automatically whenever the user clicks a service/tier button from any page
  useEffect(() => {
    const resolved = resolveSmartEnquirySelection(
      initialService,
      initialDetails,
      quoteCurrency
    );
    setFormData((prev) => ({
      ...prev,
      serviceType: resolved.serviceType,
      budgetRange: resolved.budgetRange,
      projectDetails: resolved.projectDetails,
    }));
    setUserEditedMessage(
      Boolean(initialDetails && initialDetails.includes('Bundle'))
    );
  }, [initialService, initialDetails]);

  // Compute active service tiers and live quotation object
  const activeServiceItem = useMemo(
    () => findServicePricingItem(formData.serviceType),
    [formData.serviceType]
  );

  const activeServiceTiers = useMemo(
    () => getServiceTiers(activeServiceItem.id),
    [activeServiceItem.id]
  );

  const liveQuotation = useMemo(
    () =>
      buildQuotationForServiceTier(
        activeServiceItem.title,
        formData.budgetRange,
        quoteCurrency,
        selectedQuickTags
      ),
    [
      activeServiceItem.title,
      formData.budgetRange,
      quoteCurrency,
      selectedQuickTags,
    ]
  );

  const symbol = quoteCurrency === 'INR' ? '₹' : '$';

  // Build grouped service dropdown options (All 24 services across 4 pillars + 6 core solutions)
  const allCatalogTitles = INDIVIDUAL_SERVICE_PRICING.map((s) => s.title);
  const corePillars = [
    'Web Design & Custom Development',
    'Mobile App & Game Development',
    'Multi-Vendor E-Commerce & Online Stores',
    'Digital Marketing, SEO & AI-SEO',
    'Creative UI/UX, Logo & Video Design',
    'Business, GST, Trademark & ISO Registration',
  ];

  const isCustomServiceValue =
    formData.serviceType &&
    !allCatalogTitles.includes(formData.serviceType) &&
    !corePillars.includes(formData.serviceType);

  const serviceDropdownGroups: DropdownGroup[] = [
    ...(isCustomServiceValue
      ? [
          {
            label: 'Selected From Page',
            options: [
              {
                value: formData.serviceType,
                label: formData.serviceType,
                sublabel: 'Auto-Matched',
              },
            ],
          },
        ]
      : []),
    {
      label: '01 · Web Design & Development (6 Services)',
      options: INDIVIDUAL_SERVICE_PRICING.filter(
        (s) => s.pillarId === 'web-dev'
      ).map((s) => {
        const t = getServiceTiers(s.id);
        const basicPrice =
          quoteCurrency === 'INR'
            ? t.basic.kexoraPriceInr
            : t.basic.kexoraPriceUsd;
        return {
          value: s.title,
          label: s.title,
          sublabel: `From ${symbol}${basicPrice.toLocaleString()}`,
        };
      }),
    },
    {
      label: '02 · App & Game Development (6 Services)',
      options: INDIVIDUAL_SERVICE_PRICING.filter(
        (s) => s.pillarId === 'app-game'
      ).map((s) => {
        const t = getServiceTiers(s.id);
        const basicPrice =
          quoteCurrency === 'INR'
            ? t.basic.kexoraPriceInr
            : t.basic.kexoraPriceUsd;
        return {
          value: s.title,
          label: s.title,
          sublabel: `From ${symbol}${basicPrice.toLocaleString()}`,
        };
      }),
    },
    {
      label: '03 · Digital Marketing & SEO (6 Services)',
      options: INDIVIDUAL_SERVICE_PRICING.filter(
        (s) => s.pillarId === 'seo-marketing'
      ).map((s) => {
        const t = getServiceTiers(s.id);
        const basicPrice =
          quoteCurrency === 'INR'
            ? t.basic.kexoraPriceInr
            : t.basic.kexoraPriceUsd;
        return {
          value: s.title,
          label: s.title,
          sublabel: `From ${symbol}${basicPrice.toLocaleString()}`,
        };
      }),
    },
    {
      label: '04 · Creative & Business Compliance (6 Services)',
      options: INDIVIDUAL_SERVICE_PRICING.filter(
        (s) => s.pillarId === 'creative-business'
      ).map((s) => {
        const t = getServiceTiers(s.id);
        const basicPrice =
          quoteCurrency === 'INR'
            ? t.basic.kexoraPriceInr
            : t.basic.kexoraPriceUsd;
        return {
          value: s.title,
          label: s.title,
          sublabel: `From ${symbol}${basicPrice.toLocaleString()}`,
        };
      }),
    },
    {
      label: '4 Core Studio Pillars',
      options: KEXORA_SERVICE_PILLARS.map((p) => ({
        value: p.category,
        label: p.category,
        sublabel: 'Full Pillar Scope',
      })),
    },
  ];

  // Build dynamic Tier / Plan options based on the currently selected Service
  const dynamicTierGroups: DropdownGroup[] = useMemo(() => {
    const basicPrice =
      quoteCurrency === 'INR'
        ? activeServiceTiers.basic.kexoraPriceInr
        : activeServiceTiers.basic.kexoraPriceUsd;
    const stdPrice =
      quoteCurrency === 'INR'
        ? activeServiceTiers.standard.kexoraPriceInr
        : activeServiceTiers.standard.kexoraPriceUsd;
    const premPrice =
      quoteCurrency === 'INR'
        ? activeServiceTiers.premium.kexoraPriceInr
        : activeServiceTiers.premium.kexoraPriceUsd;

    const serviceTierOptions: DropdownOption[] = [
      {
        value: formatTierOptionValue('basic'),
        label: 'Basic Tier (Sabse Sasta)',
        sublabel: `${symbol}${basicPrice.toLocaleString()} · Starter`,
      },
      {
        value: formatTierOptionValue('standard'),
        label: 'Standard Tier (Middle · Popular)',
        sublabel: `${symbol}${stdPrice.toLocaleString()} · Recommended`,
      },
      {
        value: formatTierOptionValue('premium'),
        label: 'Premium Tier (Max Scope)',
        sublabel: `${symbol}${premPrice.toLocaleString()} · Enterprise`,
      },
    ];

    const retainerOptions: DropdownOption[] = PRICING_PLANS.map((plan) => {
      const mPrice =
        quoteCurrency === 'INR' ? plan.monthlyPriceInr : plan.monthlyPriceUsd;
      const sPrice =
        quoteCurrency === 'INR' ? plan.setupFeeInr : plan.setupFeeUsd;
      return {
        value: `${plan.name} (₹${plan.monthlyPriceInr.toLocaleString()}/mo + ₹${plan.setupFeeInr.toLocaleString()} setup)`,
        label: plan.name,
        sublabel: `${symbol}${mPrice.toLocaleString()}/mo + ${symbol}${sPrice.toLocaleString()} setup`,
      };
    });

    return [
      {
        label: `3 Tiers for ${activeServiceItem.title}`,
        options: serviceTierOptions,
      },
      {
        label: 'All-Inclusive Monthly Studio Plans',
        options: retainerOptions,
      },
    ];
  }, [activeServiceItem.title, activeServiceTiers, quoteCurrency, symbol]);

  const handleServiceChange = (nextService: string) => {
    const currentTierId =
      liveQuotation.tierId === 'monthly-plan' ||
      liveQuotation.tierId === 'custom-bundle'
        ? 'standard'
        : liveQuotation.tierId;
    const nextPlanValue = formatTierOptionValue(currentTierId);
    const nextQuote = buildQuotationForServiceTier(
      nextService,
      nextPlanValue,
      quoteCurrency,
      selectedQuickTags
    );

    setFormData((prev) => ({
      ...prev,
      serviceType: nextService,
      budgetRange: nextPlanValue,
      projectDetails: userEditedMessage
        ? prev.projectDetails
        : nextQuote.formattedBrief,
    }));
  };

  const handlePlanChange = (nextPlan: string) => {
    const nextQuote = buildQuotationForServiceTier(
      formData.serviceType,
      nextPlan,
      quoteCurrency,
      selectedQuickTags
    );
    setFormData((prev) => ({
      ...prev,
      budgetRange: nextPlan,
      projectDetails: userEditedMessage
        ? prev.projectDetails
        : nextQuote.formattedBrief,
    }));
  };

  const handleDirectTierClick = (tierId: ServiceTierId) => {
    const nextPlanValue = formatTierOptionValue(tierId);
    const nextQuote = buildQuotationForServiceTier(
      activeServiceItem.title,
      nextPlanValue,
      quoteCurrency,
      selectedQuickTags
    );
    setUserEditedMessage(false);
    setFormData((prev) => ({
      ...prev,
      serviceType: activeServiceItem.title,
      budgetRange: nextPlanValue,
      projectDetails: nextQuote.formattedBrief,
    }));
  };

  const handleCurrencyToggle = (nextCurrency: CurrencyCode) => {
    setQuoteCurrency(nextCurrency);
    const nextQuote = buildQuotationForServiceTier(
      formData.serviceType,
      formData.budgetRange,
      nextCurrency,
      selectedQuickTags
    );
    if (!userEditedMessage) {
      setFormData((prev) => ({
        ...prev,
        projectDetails: nextQuote.formattedBrief,
      }));
    }
  };

  const toggleQuickTag = (tag: string) => {
    const exists = selectedQuickTags.includes(tag);
    const nextTags = exists
      ? selectedQuickTags.filter((t) => t !== tag)
      : [...selectedQuickTags, tag];
    setSelectedQuickTags(nextTags);

    const nextQuote = buildQuotationForServiceTier(
      formData.serviceType,
      formData.budgetRange,
      quoteCurrency,
      nextTags
    );
    setFormData((prev) => ({
      ...prev,
      projectDetails: nextQuote.formattedBrief,
    }));
    setUserEditedMessage(false);
  };

  const handleCopyQuotation = () => {
    const summaryLines = [
      `KEXORA STUDIO OFFICIAL QUOTATION (${liveQuotation.quotationCode})`,
      `Service: ${liveQuotation.serviceTitle} (${liveQuotation.pillarName})`,
      `Selected Tier: ${liveQuotation.tierLabel} — ${liveQuotation.tierBadge}`,
      `Kexora Direct Rate: ${liveQuotation.symbol}${liveQuotation.kexoraPrice.toLocaleString()} (${liveQuotation.billingLabel})`,
      `Market Rate: ${liveQuotation.symbol}${liveQuotation.marketPrice.toLocaleString()} (You Save ${liveQuotation.symbol}${liveQuotation.savedAmount.toLocaleString()} · ~${liveQuotation.savingsPercent}% Off)`,
      `Delivery SLA: ${liveQuotation.turnaround} · ${liveQuotation.revisions}`,
      `Included Deliverables:`,
      ...liveQuotation.deliverables.map((d) => `  ✓ ${d}`),
    ].join('\n');

    navigator.clipboard.writeText(summaryLines);
    setCopiedQuote(true);
    setTimeout(() => setCopiedQuote(false), 2000);
  };

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedRef, setCopiedRef] = useState(false);

  useContextualTabTitle(
    submittedRef
      ? 'Proposal Sent'
      : formData.serviceType && formData.serviceType !== initialResolved.serviceType
        ? `Quote: ${formData.serviceType}`
        : null,
    submittedRef ? 25 : 20
  );

  const validateEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!formData.email.trim() || !validateEmail(formData.email)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setSubmittedRef(
            data.referenceId ||
              `${liveQuotation.quotationCode}-${Math.floor(1000 + Math.random() * 9000)}`
          );
          return;
        }
      }
      const localRef = `${liveQuotation.quotationCode}-${Math.floor(1000 + Math.random() * 9000)}`;
      setSubmittedRef(localRef);
    } catch {
      const localRef = `${liveQuotation.quotationCode}-${Math.floor(1000 + Math.random() * 9000)}`;
      setSubmittedRef(localRef);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyRef = () => {
    if (!submittedRef) return;
    navigator.clipboard.writeText(submittedRef);
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 2000);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setErrorMsg('');
    setSelectedQuickTags([]);
    setUserEditedMessage(false);
  };

  if (submittedRef) {
    return (
      <div
        data-accent-focus="indigo"
        className="text-slate-950 space-y-6 pt-2"
      >
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div className="w-11 h-11 rounded-full bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100 text-xs font-mono font-bold tabular-nums">
            SLA · {liveQuotation.turnaround}
          </span>
        </div>

        <div className="space-y-1.5">
          <h3 className="text-2xl font-extrabold text-slate-950 font-[Outfit] tracking-tight">
            Quotation &amp; Enquiry Logged by Kexora Studio
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Thank you,{' '}
            <strong className="text-slate-950 font-semibold">
              {formData.name}
            </strong>
            . Rajan Singh and Aditya Singh’s engineering desk has registered your quotation request and will reach out to{' '}
            <strong className="text-indigo-700 font-semibold">
              {formData.email}
            </strong>
            .
          </p>
        </div>

        {/* Open Hairline-Divided Official Quotation Receipt */}
        <div className="border-y border-slate-200 divide-y divide-slate-200 text-xs">
          <div className="py-3.5 flex items-center justify-between gap-2">
            <span className="text-slate-500">Quotation Reference ID</span>
            <div className="inline-flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 font-mono font-bold tabular-nums">
                {submittedRef}
              </span>
              <button
                type="button"
                onClick={handleCopyRef}
                aria-label="Copy Reference ID"
                className={`p-1.5 rounded-full transition-colors cursor-pointer border ${
                  copiedRef
                    ? 'bg-emerald-50 text-emerald-600 border-emerald-200'
                    : 'bg-slate-100 text-slate-700 border-transparent hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-200'
                }`}
              >
                {copiedRef ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>

          <div className="py-3.5 flex items-center justify-between gap-4">
            <span className="text-slate-500">Selected Service</span>
            <span className="font-bold text-slate-950 text-right">
              {liveQuotation.serviceTitle}
            </span>
          </div>

          <div className="py-3.5 flex items-center justify-between gap-4">
            <span className="text-slate-500">Selected Tier / Package</span>
            <span className="font-bold text-indigo-700 text-right">
              {liveQuotation.tierLabel} ({liveQuotation.tierBadge})
            </span>
          </div>

          <div className="py-3.5 flex items-center justify-between gap-4">
            <span className="text-slate-500">Estimated Studio Rate</span>
            <span className="text-base font-extrabold text-slate-950 price-num">
              <span className="currency-symbol">{liveQuotation.symbol}</span>
              {liveQuotation.kexoraPrice.toLocaleString()}{' '}
              <span className="text-[11px] font-semibold text-emerald-700">
                ({liveQuotation.billingLabel} · Save{' '}
                <span className="currency-symbol">{liveQuotation.symbol}</span>
                {liveQuotation.savedAmount.toLocaleString()})
              </span>
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2.5 text-xs font-bold text-slate-700 hover:text-indigo-700 bg-slate-100 hover:bg-indigo-50 border border-transparent hover:border-indigo-200 rounded-full transition-colors inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Modify or New Quotation</span>
          </button>

          {onSuccessClose && (
            <button
              type="button"
              onClick={onSuccessClose}
              className="px-5 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:brightness-110 shadow-sm shadow-indigo-500/25 rounded-full transition-all cursor-pointer"
            >
              Done
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      data-accent-focus="indigo"
      className={`${
        variant === 'page'
          ? 'lg:border-l lg:border-slate-200/90 lg:pl-10'
          : ''
      } text-slate-950`}
    >
      {/* Header with Subtle Soft Tinted Wash & Vibrant Currency Switcher */}
      <div
        className={`relative flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 mb-5 border-b border-slate-200/85 bg-gradient-to-r from-indigo-50/75 via-cyan-50/35 to-transparent rounded-2xl px-4 pt-3.5 -mx-4 sm:px-5 sm:-mx-5 ${
          variant === 'compact' ? 'pr-12 sm:pr-14' : 'lg:-mt-3.5'
        }`}
      >
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-600 mb-1">
            <Wand2 className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
            <span>Dynamic Pricing &amp; Quotation Desk</span>
          </div>
          <h2
            id="contact-modal-title"
            className="text-xl sm:text-2xl font-extrabold text-slate-950 font-[Outfit] tracking-tight"
          >
            Instant Quotation &amp; Project Booking
          </h2>
          <p className="text-xs text-slate-600 mt-1">
            Choose any service and compare Basic (Sasta), Standard (Middle), or Premium (Max) tiers live below.
          </p>
        </div>

        {/* Currency Switcher for Live Quotation — Indigo-to-Violet Gradient Active Pill */}
        <div className="inline-flex items-center p-1 bg-slate-100/95 rounded-full border border-slate-200/90 self-start sm:self-center shrink-0">
          <button
            type="button"
            onClick={() => handleCurrencyToggle('INR')}
            className={`px-3.5 py-1 text-xs font-bold rounded-full transition-all cursor-pointer price-num ${
              quoteCurrency === 'INR'
                ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-sm shadow-indigo-500/25'
                : 'text-slate-600 hover:text-indigo-700'
            }`}
          >
            <span className="currency-symbol">₹</span> INR
          </button>
          <button
            type="button"
            onClick={() => handleCurrencyToggle('USD')}
            className={`px-3.5 py-1 text-xs font-bold rounded-full transition-all cursor-pointer price-num ${
              quoteCurrency === 'USD'
                ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-sm shadow-indigo-500/25'
                : 'text-slate-600 hover:text-indigo-700'
            }`}
          >
            <span className="currency-symbol">$</span> USD
          </button>
        </div>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="px-4 py-2.5 mb-5 rounded-full bg-rose-50 border border-rose-200 text-rose-800 font-semibold text-xs flex items-center justify-between gap-3"
        >
          <span>{errorMsg}</span>
          <button
            type="button"
            onClick={() => setErrorMsg('')}
            className="text-rose-600 hover:text-rose-900 underline text-[11px] shrink-0 cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Row 1: Dynamic Service Selector + Dynamic Tier Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <Dropdown
            id="kexora-service-select"
            label="1. Select Service / Requirement (All 24)"
            value={formData.serviceType}
            onChange={handleServiceChange}
            groups={serviceDropdownGroups}
            searchable
            searchPlaceholder="Search all 24 Kexora services..."
            accent="indigo"
          />

          <Dropdown
            id="kexora-plan-select"
            label="2. Select Tier (Basic / Standard / Premium)"
            value={formData.budgetRange}
            onChange={handlePlanChange}
            groups={dynamicTierGroups}
            accent="indigo"
          />
        </div>

        {/* =====================================================================
            LIVE STUDIO QUOTATION STRIP (100% BOX-FREE HAIRLINE-DIVIDED)
           ===================================================================== */}
        <div className="py-6 border-y border-slate-200/90 space-y-5">
          {/* Top Bar: Indigo Quotation Code Pill, Pillar & Copy Quote Pill */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200/80">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-500">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100 font-bold">
                <FileText className="w-3 h-3 text-indigo-600 shrink-0" />
                <span>LIVE QUOTATION · {liveQuotation.quotationCode}</span>
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="font-medium text-slate-600">
                {liveQuotation.pillarName}
              </span>
            </div>

            <button
              type="button"
              onClick={handleCopyQuotation}
              className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold transition-all inline-flex items-center gap-1.5 cursor-pointer border ${
                copiedQuote
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-slate-100/90 text-slate-700 border-transparent hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-200'
              }`}
            >
              {copiedQuote ? (
                <>
                  <Check className="w-3 h-3 text-emerald-600" />
                  <span>Quotation Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  <span>Copy Quote Summary</span>
                </>
              )}
            </button>
          </div>

          {/* Interactive 3-Tier Pill Switcher (Sky Basic / Indigo-Violet Standard / Fuchsia-Rose Premium) */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
              <span>
                Compare &amp; Switch Tier for{' '}
                <strong className="text-slate-950">{activeServiceItem.title}</strong>:
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70 font-mono font-bold">
                30% Below Market Rate
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {TIER_ORDER.map((tId) => {
                const pkg = activeServiceTiers[tId];
                const tPrice =
                  quoteCurrency === 'INR'
                    ? pkg.kexoraPriceInr
                    : pkg.kexoraPriceUsd;
                const isSelected = liveQuotation.tierId === tId;
                const tierHints: Record<ServiceTierId, string> = {
                  basic: 'Sabse Sasta',
                  standard: 'Middle Tier',
                  premium: 'Max Scope',
                };

                const tierStyles: Record<
                  ServiceTierId,
                  { active: string; inactive: string; hintActive: string; priceInactive: string }
                > = {
                  basic: {
                    active:
                      'bg-gradient-to-r from-sky-600 to-cyan-600 text-white border-transparent shadow-sm shadow-sky-500/25',
                    inactive:
                      'bg-sky-50/55 text-slate-800 border-sky-200/70 hover:bg-sky-100/75 hover:border-sky-300',
                    hintActive: 'text-sky-100',
                    priceInactive: 'text-sky-900',
                  },
                  standard: {
                    active:
                      'bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 text-white border-transparent shadow-md shadow-indigo-500/25',
                    inactive:
                      'bg-indigo-50/60 text-slate-800 border-indigo-200/80 hover:bg-indigo-100/80 hover:border-indigo-300',
                    hintActive: 'text-indigo-100',
                    priceInactive: 'text-indigo-900',
                  },
                  premium: {
                    active:
                      'bg-gradient-to-r from-fuchsia-600 to-rose-600 text-white border-transparent shadow-sm shadow-rose-500/25',
                    inactive:
                      'bg-rose-50/55 text-slate-800 border-rose-200/70 hover:bg-rose-100/75 hover:border-rose-300',
                    hintActive: 'text-rose-100',
                    priceInactive: 'text-rose-900',
                  },
                };

                const style = tierStyles[tId];

                return (
                  <button
                    key={tId}
                    type="button"
                    onClick={() => handleDirectTierClick(tId)}
                    className={`px-4 py-2.5 rounded-full text-left transition-all duration-150 cursor-pointer border flex items-center justify-between gap-2 ${
                      isSelected ? style.active : style.inactive
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-extrabold font-[Outfit] leading-tight">
                          {pkg.tierLabel}
                        </span>
                        {tId === 'standard' && (
                          <span
                            className={`px-1.5 py-0.5 rounded-full text-[9px] font-bold leading-none whitespace-nowrap ${
                              isSelected
                                ? 'bg-amber-300/25 text-amber-200'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            Popular
                          </span>
                        )}
                      </div>
                      <span
                        className={`text-[10px] font-mono block mt-0.5 ${
                          isSelected ? style.hintActive : 'text-slate-500'
                        }`}
                      >
                        {tierHints[tId]}
                      </span>
                    </div>
                    <div
                      className={`text-sm font-black price-num shrink-0 ${
                        isSelected ? 'text-white' : style.priceInactive
                      }`}
                    >
                      <span className="currency-symbol">{symbol}</span>
                      {tPrice.toLocaleString()}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Quotation Price, Savings & Deliverables Breakdown — Open Hairline Split */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 pt-3 items-start">
            {/* Price & SLA Summary (5 cols) */}
            <div className="sm:col-span-5 sm:pr-5 sm:border-r sm:border-slate-200 space-y-3">
              <div>
                <div className="text-[11px] font-mono text-indigo-600 font-bold">
                  {liveQuotation.tierLabel} · {liveQuotation.tierBadge}
                </div>
                <div className="flex items-baseline gap-1.5 mt-1">
                  <span className="currency-symbol text-xl font-bold text-slate-950">
                    {liveQuotation.symbol}
                  </span>
                  <span className="price-num text-3xl font-extrabold text-slate-950 tracking-tight">
                    {liveQuotation.kexoraPrice.toLocaleString()}
                  </span>
                  <span className="text-xs text-slate-500 font-mono">
                    / {liveQuotation.billingLabel}
                  </span>
                </div>

                {liveQuotation.setupFee !== undefined && (
                  <div className="text-xs font-mono text-slate-600 mt-1">
                    + <span className="currency-symbol">{liveQuotation.symbol}</span>
                    <span className="price-num">
                      {liveQuotation.setupFee.toLocaleString()}
                    </span>{' '}
                    one-time setup
                  </div>
                )}

                <div className="mt-2.5">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70 text-[11px] font-mono font-bold price-num">
                    Save <span className="currency-symbol ml-1">{liveQuotation.symbol}</span>
                    {liveQuotation.savedAmount.toLocaleString()} (-{liveQuotation.savingsPercent}%)
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 space-y-1.5 text-[11px] font-mono">
                <div className="flex items-center justify-between text-slate-500">
                  <span>Market Rate:</span>
                  <span className="line-through price-num">
                    <span className="currency-symbol">{liveQuotation.symbol}</span>
                    {liveQuotation.marketPrice.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-700 pt-1">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-cyan-600" /> Delivery:
                  </span>
                  <span className="font-bold text-slate-950">
                    {liveQuotation.turnaround}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-700">
                  <span className="inline-flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-violet-600" /> Revisions:
                  </span>
                  <span className="font-semibold text-slate-900">
                    {liveQuotation.revisions}
                  </span>
                </div>
              </div>
            </div>

            {/* Itemized Deliverables Checklist (7 cols) */}
            <div className="sm:col-span-7 space-y-2.5">
              <div className="text-xs font-bold text-slate-950 font-[Outfit]">
                {liveQuotation.subtitle}
              </div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-indigo-600/80 font-semibold">
                Included in {liveQuotation.tierLabel} Quotation:
              </div>
              <ul className="space-y-2 text-xs text-slate-700">
                {liveQuotation.deliverables.map((deliv, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="leading-snug">{deliv}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-1 flex items-center gap-1.5 text-[11px] text-slate-600">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>Support SLA: {liveQuotation.support}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Essential Contact Details (Name & Email) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="kexora-form-name"
              className="text-xs font-bold text-slate-800 block mb-1.5"
            >
              Your Full Name <span className="text-indigo-600">*</span>
            </label>
            <input
              id="kexora-form-name"
              type="text"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="e.g., Vikram Sharma"
              className="w-full px-4 py-2.5 bg-slate-50/80 hover:bg-slate-50 focus:bg-white border border-slate-200/90 hover:border-indigo-300/80 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 rounded-full text-xs sm:text-[13px] text-slate-950 placeholder-slate-400 transition-all"
            />
          </div>

          <div>
            <label
              htmlFor="kexora-form-email"
              className="text-xs font-bold text-slate-800 block mb-1.5"
            >
              Email Address <span className="text-indigo-600">*</span>
            </label>
            <input
              id="kexora-form-email"
              type="email"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              placeholder="name@company.com"
              className="w-full px-4 py-2.5 bg-slate-50/80 hover:bg-slate-50 focus:bg-white border border-slate-200/90 hover:border-indigo-300/80 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 rounded-full text-xs sm:text-[13px] text-slate-950 placeholder-slate-400 transition-all"
            />
          </div>
        </div>

        {/* Row 3: Phone/WhatsApp & Optional Website/Brand */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="kexora-form-phone"
              className="text-xs font-bold text-slate-800 block mb-1.5"
            >
              Phone / WhatsApp Number
            </label>
            <input
              id="kexora-form-phone"
              type="tel"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              placeholder="+91 98765 43210"
              className="w-full px-4 py-2.5 bg-slate-50/80 hover:bg-slate-50 focus:bg-white border border-slate-200/90 hover:border-indigo-300/80 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 rounded-full text-xs sm:text-[13px] text-slate-950 placeholder-slate-400 transition-all"
            />
          </div>

          <div>
            <label
              htmlFor="kexora-form-company"
              className="text-xs font-bold text-slate-800 block mb-1.5"
            >
              Business Name or Website (Optional)
            </label>
            <input
              id="kexora-form-company"
              type="text"
              value={formData.company}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  company: e.target.value,
                  websiteUrl: e.target.value,
                })
              }
              placeholder="e.g., Apex Retail / yoursite.com"
              className="w-full px-4 py-2.5 bg-slate-50/80 hover:bg-slate-50 focus:bg-white border border-slate-200/90 hover:border-indigo-300/80 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 rounded-full text-xs sm:text-[13px] text-slate-950 placeholder-slate-400 transition-all"
            />
          </div>
        </div>

        {/* Row 4: Auto-Generated Formal Quotation Brief + Colorful 1-Tap Add-On Pills */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="kexora-form-details"
              className="text-xs font-bold text-slate-800"
            >
              Auto-Generated Quotation Note{' '}
              <span className="font-normal text-slate-500">
                (Synced with your selected tier)
              </span>
            </label>

            <div className="flex flex-wrap items-center gap-1.5">
              {QUICK_ADD_TAGS.map((tag) => {
                const active = selectedQuickTags.includes(tag.label);
                return (
                  <button
                    key={tag.label}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleQuickTag(tag.label)}
                    className={`px-3 py-1 rounded-full text-[11px] font-medium border transition-all cursor-pointer whitespace-nowrap ${
                      active ? tag.activeClass : tag.inactiveClass
                    }`}
                  >
                    {active ? `✓ ${tag.label}` : `+ ${tag.label}`}
                  </button>
                );
              })}
            </div>
          </div>

          <textarea
            id="kexora-form-details"
            rows={4}
            value={formData.projectDetails}
            onChange={(e) => {
              setUserEditedMessage(true);
              setFormData({ ...formData, projectDetails: e.target.value });
            }}
            className="w-full px-4 py-3 bg-slate-50/80 hover:bg-slate-50 focus:bg-white border border-slate-200/90 hover:border-indigo-300/80 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 rounded-3xl text-xs sm:text-[13px] text-slate-800 transition-all leading-relaxed font-mono"
          />
        </div>

        {/* Row 5: Vibrant High-Conversion Gradient Submit Button */}
        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span className="text-[11px] text-slate-500">
            Direct review by Rajan Singh &amp; Aditya Singh · Lock in{' '}
            <strong className="text-indigo-700 price-num">
              <span className="currency-symbol">{liveQuotation.symbol}</span>
              {liveQuotation.kexoraPrice.toLocaleString()}
            </strong>{' '}
            ({liveQuotation.tierLabel})
          </span>

          <button
            type="submit"
            disabled={isSubmitting}
            className="group px-7 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base font-extrabold text-white bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 hover:brightness-110 disabled:opacity-60 rounded-full transition-all duration-200 inline-flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0 shadow-lg shadow-indigo-500/25 cursor-pointer"
          >
            {isSubmitting ? (
              <span>Locking Quotation...</span>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Lock Quotation &amp; Send Enquiry</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

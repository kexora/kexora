import React, { useState } from 'react';
import { ActiveTab } from '../../types';
import { KEXORA_COMPANY_INFO } from '../../data/agencyData';
import {
  ContactForm,
  ProtectedImage,
  KEXORA_MEDIA_VAULT,
  BlurKex,
} from '../universal';
import {
  Mail,
  MapPin,
  Clock,
  Copy,
  Check,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';

interface ContactPageProps {
  initialService?: string;
  initialDetails?: string;
  onNavigatePage: (page: ActiveTab) => void;
}

const EMAIL_DESK_ACCENTS: Record<
  string,
  { dotClass: string; labelClass: string; hoverLinkClass: string }
> = {
  'contact@kexora.in': {
    dotClass: 'bg-indigo-500',
    labelClass: 'text-indigo-600',
    hoverLinkClass: 'hover:text-indigo-700',
  },
  'support@kexora.in': {
    dotClass: 'bg-emerald-500',
    labelClass: 'text-emerald-600',
    hoverLinkClass: 'hover:text-emerald-700',
  },
  'admin@kexora.in': {
    dotClass: 'bg-amber-500',
    labelClass: 'text-amber-600',
    hoverLinkClass: 'hover:text-amber-700',
  },
  'aditya@kexora.in': {
    dotClass: 'bg-violet-500',
    labelClass: 'text-violet-600',
    hoverLinkClass: 'hover:text-violet-700',
  },
};

export const ContactPage: React.FC<ContactPageProps> = ({
  initialService,
  initialDetails,
  onNavigatePage,
}) => {
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const handleCopyEmail = (emailAddress: string) => {
    navigator.clipboard.writeText(emailAddress);
    setCopiedEmail(emailAddress);
    setTimeout(() => setCopiedEmail(null), 2000);
  };

  const heroMetrics = [
    {
      value: '1–2 Days',
      label: 'Proposal & Audit Turnaround',
      accentClass: 'text-cyan-300',
    },
    {
      value: '24/7',
      label: 'Priority Client Support',
      accentClass: 'text-emerald-300',
    },
    {
      value: '841226',
      label: 'Siwan, Bihar Headquarters',
      accentClass: 'text-violet-300',
    },
    {
      value: '0.3s',
      label: 'Target Load-Time Standard',
      accentClass: 'text-amber-300',
    },
  ];

  const onboardingSteps = [
    {
      index: '01',
      title: 'Technical & Strategy Review',
      desc: 'Rajan Singh (CEO) and Aditya Singh (CTO) personally review your project brief, current website speed, and business goals.',
      badgeClass: 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200/80',
    },
    {
      index: '02',
      title: 'Clear Scope, Timeline & Pricing',
      desc: 'Within 1–2 business days, you receive a transparent proposal with exact deliverables, milestone dates, and zero hidden costs.',
      badgeClass: 'bg-cyan-50 text-cyan-700 ring-1 ring-cyan-200/80',
    },
    {
      index: '03',
      title: 'Kickoff & 0.3s Custom Engineering',
      desc: 'We begin designing and coding your custom website, e-commerce store, mobile app, or game with weekly live preview links.',
      badgeClass: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80',
    },
  ];

  return (
    <div className="bg-white text-slate-950 min-h-screen">
      {/* 1. Deep Obsidian Hero Banner with Ambient Radial Mesh Glows */}
      <section
        data-dark-surface="true"
        className="relative pt-28 pb-14 sm:pt-32 sm:pb-16 overflow-hidden bg-[#090B12] text-white border-b border-white/10"
      >
        {/* Ambient Mesh Glow Layer — Clean & Modern, Zero Boxy Containers */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -top-28 -left-24 w-[34rem] h-[34rem] rounded-full bg-indigo-600/25 blur-[120px]" />
          <div className="absolute top-12 left-1/4 w-[24rem] h-[24rem] rounded-full bg-violet-600/18 blur-[110px]" />
          <div className="absolute -top-20 -right-16 w-[30rem] h-[30rem] rounded-full bg-cyan-500/20 blur-[120px]" />
          <div className="absolute -bottom-32 right-1/4 w-[24rem] h-[24rem] rounded-full bg-rose-500/12 blur-[110px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#090B12]/35 to-[#090B12]/90" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <BlurKex
            trigger="mount"
            direction="up"
            delay={0.05}
            blurPx={12}
            className="space-y-4 max-w-3xl"
          >
            {/* Eyebrow Pill with Pulsing Emerald Live-Availability Dot */}
            <div>
              <span className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-indigo-500/15 border border-indigo-400/25 text-indigo-100 text-xs font-semibold tracking-wide backdrop-blur-sm">
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span>Accepting New Projects · Direct Engineering Desk</span>
              </span>
            </div>

            <h1
              className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white font-[Outfit] leading-[1.1]"
              style={{ textWrap: 'balance' }}
            >
              Let’s Build Your{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                Website, App, or Digital Brand
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              Have a project in mind or want to launch a fast custom website, e-commerce store, or mobile app? Reach out directly to our engineering team in{' '}
              <span className="text-white font-semibold">
                Siwan, Bihar (841226)
              </span>{' '}
              — serving businesses across India and globally.
            </p>
          </BlurKex>

          {/* Hairline-Divided Hero Metrics Strip with Distinct Accent Numbers */}
          <BlurKex
            trigger="mount"
            direction="up"
            delay={0.14}
            blurPx={10}
            className="pt-4 border-t border-white/10"
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-5 sm:gap-y-0 sm:divide-x sm:divide-white/10">
              {heroMetrics.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={idx === 0 ? 'pr-4 sm:pr-6' : 'pr-4 sm:px-6'}
                >
                  <div
                    className={`text-2xl sm:text-3xl font-extrabold font-[Outfit] tabular-nums tracking-tight ${metric.accentClass}`}
                  >
                    {metric.value}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5 leading-snug">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </BlurKex>
        </div>
      </section>

      {/* 2. Main 2-Column Split: Aligned Cleanly at Exact Same Top Baseline Immediately on Load */}
      <section
        data-accent-focus="indigo"
        className="py-12 sm:py-16 bg-[#FAFAFC] text-slate-950"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Direct Studio Channels, Leadership & Onboarding Timeline */}
            <BlurKex
              trigger="mount"
              direction="up"
              delay={0.08}
              blurPx={10}
              className="lg:col-span-5 space-y-8"
            >
              {/* Direct Contact Details */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="text-xs font-bold uppercase tracking-[0.14em] text-indigo-600">
                    Direct Studio Channels
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950 font-[Outfit] leading-tight">
                    Speak Directly With the Engineers Building Your Product
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    At Kexora, there are no middlemen or sales scripts. Every project enquiry goes straight to our leadership and core development team.
                  </p>
                </div>

                {/* Official @kexora.in Department Email Channels */}
                <div className="pt-1 space-y-5">
                  <div className="pb-5 border-b border-slate-200/85 space-y-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100 flex items-center justify-center shrink-0">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-slate-950">
                          Official Studio Email Desks (@kexora.in)
                        </div>
                        <div className="text-[11px] text-slate-500">
                          Direct departmental routing to our engineering &amp; support teams
                        </div>
                      </div>
                    </div>

                    <div className="divide-y divide-slate-200/80 border-t border-slate-200/80">
                      {KEXORA_COMPANY_INFO.contact.emails.map((item) => {
                        const isCopied = copiedEmail === item.address;
                        const accent = EMAIL_DESK_ACCENTS[item.address] ?? {
                          dotClass: 'bg-indigo-500',
                          labelClass: 'text-indigo-600',
                          hoverLinkClass: 'hover:text-indigo-700',
                        };
                        return (
                          <div
                            key={item.address}
                            className="py-3.5 flex items-center justify-between gap-3"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span
                                  aria-hidden="true"
                                  className={`w-1.5 h-1.5 rounded-full shrink-0 ${accent.dotClass}`}
                                />
                                <span
                                  className={`text-[11px] font-bold tracking-tight ${accent.labelClass}`}
                                >
                                  {item.label}
                                </span>
                              </div>
                              <a
                                href={`mailto:${item.address}`}
                                className={`text-sm sm:text-[15px] font-extrabold text-slate-950 ${accent.hoverLinkClass} hover:underline underline-offset-4 break-all font-mono transition-colors`}
                              >
                                {item.address}
                              </a>
                              <div className="text-[11px] text-slate-500 mt-0.5">
                                {item.desc}
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleCopyEmail(item.address)}
                              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all inline-flex items-center gap-1.5 shrink-0 cursor-pointer border ${
                                isCopied
                                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                  : 'bg-slate-100/90 text-slate-700 border-transparent hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-200'
                              }`}
                            >
                              {isCopied ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                                  <span>Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Operations & Studio Headquarters — Soft Sky/Cyan Tint */}
                  <div className="flex items-start gap-3.5 pb-5 border-b border-slate-200/85">
                    <div className="w-10 h-10 rounded-full bg-sky-50 text-sky-600 ring-1 ring-sky-100 flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-sky-700">
                        Operations &amp; Studio Headquarters
                      </div>
                      <div className="text-sm sm:text-base font-bold text-slate-950">
                        Siwan, Bihar — 841226, India
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        Rooted in Bihar · Serving Clients Across India &amp; Globally
                      </div>
                    </div>
                  </div>

                  {/* Response Time & Availability — Soft Emerald Tint */}
                  <div className="flex items-start gap-3.5 pb-5 border-b border-slate-200/85">
                    <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-emerald-700">
                        Response Time &amp; Availability
                      </div>
                      <div className="text-sm sm:text-base font-bold text-slate-950">
                        1–2 Business Days Proposal SLA
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        24/7 Priority Engineering Support for Active Clients
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Leadership Direct Desk with Subtle Accent Rings */}
              <div className="space-y-4">
                <div className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                  Leadership Reviewing Your Brief
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-4 border-y border-slate-200/85">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-full ring-2 ring-indigo-500/30 ring-offset-2 ring-offset-[#FAFAFC] bg-indigo-50/60 overflow-hidden flex items-center justify-center shrink-0">
                      <ProtectedImage
                        src={KEXORA_MEDIA_VAULT.RAJAN_KX}
                        alt="Rajan Singh — CEO & Strategy Head"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-slate-950 font-[Outfit] truncate">
                        Rajan Singh
                      </div>
                      <div className="text-xs font-semibold text-indigo-600 truncate">
                        CEO &amp; Strategy Head
                      </div>
                      <a
                        href="mailto:admin@kexora.in"
                        className="text-[11px] font-mono text-slate-600 hover:text-indigo-700 underline underline-offset-2 truncate block mt-0.5 transition-colors"
                      >
                        admin@kexora.in
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-full ring-2 ring-violet-500/30 ring-offset-2 ring-offset-[#FAFAFC] bg-violet-50/60 overflow-hidden flex items-center justify-center shrink-0">
                      <ProtectedImage
                        src={KEXORA_MEDIA_VAULT.ADITYA_CTO}
                        alt="Aditya Singh — CTO & Lead Developer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-slate-950 font-[Outfit] truncate">
                        Aditya Singh
                      </div>
                      <div className="text-xs font-semibold text-violet-600 truncate">
                        CTO &amp; Lead Developer
                      </div>
                      <a
                        href="mailto:aditya@kexora.in"
                        className="text-[11px] font-mono text-slate-600 hover:text-violet-700 underline underline-offset-2 truncate block mt-0.5 transition-colors"
                      >
                        aditya@kexora.in
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* What Happens After You Reach Out — Color-Tinted Circular Timeline */}
              <div className="space-y-4 pt-1">
                <div className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                  What Happens After You Reach Out
                </div>
                <div className="relative space-y-5">
                  <div
                    aria-hidden="true"
                    className="absolute left-[13px] top-3 bottom-3 w-[1.5px] bg-gradient-to-b from-indigo-300 via-cyan-300 to-emerald-300"
                  />
                  {onboardingSteps.map((step) => (
                    <div key={step.index} className="relative flex items-start gap-3.5">
                      <span
                        className={`relative z-10 w-7 h-7 rounded-full text-[11px] font-mono font-extrabold tabular-nums flex items-center justify-center shrink-0 mt-0.5 ${step.badgeClass}`}
                      >
                        {step.index}
                      </span>
                      <div className="space-y-0.5 pt-0.5">
                        <h3 className="text-sm font-bold text-slate-950 font-[Outfit]">
                          {step.title}
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Helpful Quick Pill Links with Tinted Indigo Hover */}
              <div className="pt-2 flex flex-wrap items-center gap-2.5 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => onNavigatePage('pricing')}
                  className="px-4 py-2 rounded-full bg-white border border-slate-200/90 text-slate-800 hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-200 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Compare Pricing Plans</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigatePage('services')}
                  className="px-4 py-2 rounded-full bg-white border border-slate-200/90 text-slate-800 hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-200 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Explore All 4 Service Pillars</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </BlurKex>

            {/* Right Column: Interactive Instant Quotation & Contact Form */}
            <BlurKex
              trigger="mount"
              direction="up"
              delay={0.12}
              blurPx={10}
              className="lg:col-span-7"
            >
              <ContactForm
                initialService={initialService}
                initialDetails={initialDetails}
                variant="page"
              />
            </BlurKex>
          </div>
        </div>
      </section>
    </div>
  );
};

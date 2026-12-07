import React from 'react';
import { ActiveTab, ToolTab } from '../../types';
import { BlurKex } from '../universal';
import { ServicesBento } from './ServicesBento';
import { Portfolio } from './Portfolio';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';

interface ServicesPageProps {
  openContactModal: (serviceName?: string, details?: string) => void;
  onNavigatePage: (page: ActiveTab) => void;
  onNavigatePath?: (path: string) => void;
  openToolsWithTab: (tool: ToolTab) => void;
}

const DELIVERY_STEPS = [
  {
    step: '01',
    title: 'Discovery & Blueprint',
    desc: 'We map your business goals, customer flow, and exact deliverables upfront so there are zero surprises once work starts.',
    deliverable: 'Clear scope & milestone timeline',
  },
  {
    step: '02',
    title: 'UI/UX Prototyping',
    desc: 'Our designers create clean, mobile-first screens in Figma so you can preview and approve the exact look before coding begins.',
    deliverable: 'Clickable Figma prototype',
  },
  {
    step: '03',
    title: 'Custom Code Engineering',
    desc: 'Senior engineers build your website, store, or mobile app with clean, lightweight code built for speed and long-term ownership.',
    deliverable: 'Fast, maintainable source code',
  },
  {
    step: '04',
    title: 'Launch & Google Indexing',
    desc: 'We deploy on fast cloud hosting, configure technical SEO and Search Console indexing, and hand over full credentials with support.',
    deliverable: 'Live launch & post-launch SLA',
  },
];

export const ServicesPage: React.FC<ServicesPageProps> = ({
  openContactModal,
  onNavigatePage,
  onNavigatePath,
}) => {
  const scrollToExplorer = () => {
    const el = document.getElementById('services-explorer');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-white text-slate-900" data-accent-focus="indigo">
      {/* Clean Executive Light Hero */}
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
              <span className="text-slate-900">Services</span>
            </nav>

            <div className="max-w-4xl space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-[11px] font-bold uppercase tracking-[0.16em] text-indigo-700">
                <span>24 Specialized Services · 4 Core Pillars</span>
              </div>

              <h1
                className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-slate-900 font-[Outfit] leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                Custom Websites, Mobile Apps, Games &amp; Growth Engineering
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Explore every capability Kexora builds in-house — from fast
                custom stores and Android/iOS apps to Google SEO, brand
                identity, and business registrations. Open any service to see
                exact deliverables, timelines, and package options.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={scrollToExplorer}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition-colors cursor-pointer"
                >
                  <span>Explore All 24 Services</span>
                  <ArrowDown className="w-4 h-4" />
                </button>

                <a
                  href="/pricing"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePage('pricing');
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-slate-900 border border-slate-200 hover:border-slate-900 text-sm font-bold transition-colors"
                >
                  <span>Compare Pricing Plans</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Clean Hairline Key Facts Bar */}
            <div className="mt-14 pt-8 border-t border-slate-200/80 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {[
                { label: 'Core Services', value: '24 Dedicated Solutions' },
                { label: 'Typical Delivery', value: '3 – 21 Days' },
                { label: 'Code & Design Ownership', value: '100% Client Owned' },
                { label: 'Performance Standard', value: '99+ Core Web Vitals' },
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

      {/* 24-Service Filterable Box-Free Explorer (Zero Prices) */}
      <ServicesBento
        onSelectService={(serviceTitle, details) =>
          openContactModal(serviceTitle, details)
        }
        onNavigatePath={onNavigatePath}
      />

      {/* 4-Step Engineering Workflow */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] text-slate-900 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlurKex direction="up" blurPx={12} className="mb-12 max-w-2xl">
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-700 mb-2.5">
              How We Work · Predictable 4-Step Delivery
            </div>
            <h2
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-[Outfit]"
              style={{ textWrap: 'balance' }}
            >
              From First Call to Live Launch Without Guesswork
            </h2>
          </BlurKex>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {DELIVERY_STEPS.map((item, idx) => (
              <BlurKex
                key={item.step}
                direction="up"
                staggerIndex={idx}
                blurPx={10}
                className="pt-6 border-t border-slate-300/90 hover:border-slate-900 transition-colors flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <div className="text-xs font-mono font-bold text-indigo-700 tabular-nums">
                    STEP {item.step}
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 font-[Outfit]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200/80 flex items-center gap-2 text-xs text-slate-700 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-indigo-700 shrink-0" />
                  <span>{item.deliverable}</span>
                </div>
              </BlurKex>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Case Studies */}
      <Portfolio
        openContactModal={(serviceTitle) => openContactModal(serviceTitle)}
      />

      {/* Clean Bottom Conversion Strip with Safe Back-to-Top Clearance */}
      <section className="py-16 sm:py-20 pb-24 sm:pb-28 bg-[#F8FAFC] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-2.5">
              <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-700">
                Not Sure Which Service Fits Best?
              </div>
              <h2
                className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 font-[Outfit]"
                style={{ textWrap: 'balance' }}
              >
                Tell us your goal and we will recommend the cleanest roadmap.
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Talk directly with our engineering founders or compare fixed
                3-tier packages across all 24 services.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => openContactModal('Custom Project Consultation')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition-colors cursor-pointer"
              >
                <span>Book Free Consultation</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href="/pricing"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePage('pricing');
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-slate-900 border border-slate-200 hover:border-slate-900 text-sm font-bold transition-colors"
              >
                <span>View Pricing Plans</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

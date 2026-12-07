import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ActiveTab } from '../../types';
import { KEXORA_TOOLS_CATALOG } from '../../data/toolsData';
import { SONICLET_PLAY_STORE_URL } from '../../data/sonicletNewsData';
import { BlurKex, useContextualTabTitle } from '../universal';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Music2,
  Search,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';

interface OurToolsPageProps {
  onNavigatePage: (page: ActiveTab) => void;
  onNavigateTool: (slug: string) => void;
  onNavigatePath?: (path: string) => void;
  openContactModal: (serviceName?: string, details?: string) => void;
}

const TOOL_STANDARDS = [
  {
    step: '01',
    title: 'Real Utility Only',
    desc: 'Every published tool solves a genuine daily task — no simulated scores, placeholder calculators, or mock demos.',
    tag: 'Zero fake outputs',
  },
  {
    step: '02',
    title: 'Runs Inside Your Browser',
    desc: 'Where possible, processing happens directly in local browser memory so sensitive files never touch a third-party server.',
    tag: 'Privacy-first architecture',
  },
  {
    step: '03',
    title: 'Zero Ads or Login Walls',
    desc: 'Open a tool, finish your work, and leave. No forced sign-ups, no popups, and no subscription traps.',
    tag: '100% free access',
  },
  {
    step: '04',
    title: 'Shipped One by One',
    desc: 'Each utility is engineered, stress-tested, and published individually as soon as it meets our production speed standard.',
    tag: 'Quality over volume',
  },
];

const SONICLET_SPECS = [
  '100% offline playback with zero ads or tracking',
  'Built-in Video to M4A audio extractor',
  'Pure Material 3 design with 7 home widgets',
  '10-Band Equalizer & dedicated Drive Mode',
];

export const OurToolsPage: React.FC<OurToolsPageProps> = ({
  onNavigatePage,
  onNavigateTool,
  onNavigatePath,
  openContactModal,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const hasPublishedTools = KEXORA_TOOLS_CATALOG.length > 0;

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(KEXORA_TOOLS_CATALOG.map((tool) => tool.category))
    );
    return ['all', ...unique];
  }, []);

  const filteredTools = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return KEXORA_TOOLS_CATALOG.filter((tool) => {
      const matchesCategory =
        selectedCategory === 'all' || tool.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        tool.title.toLowerCase().includes(query) ||
        tool.shortTitle.toLowerCase().includes(query) ||
        tool.shortDesc.toLowerCase().includes(query) ||
        tool.category.toLowerCase().includes(query) ||
        tool.features.some((f) => f.toLowerCase().includes(query))
      );
    });
  }, [searchQuery, selectedCategory]);

  const toolsTabContext = searchQuery.trim()
    ? `Tools: ${searchQuery.trim()}`
    : selectedCategory !== 'all'
      ? `Tools: ${selectedCategory}`
      : null;

  useContextualTabTitle(toolsTabContext, 10);

  const openSonicletPost = () => {
    if (onNavigatePath) {
      onNavigatePath('/news/soniclet');
    } else {
      onNavigatePage('news');
    }
  };

  return (
    <div className="bg-white text-slate-900" data-accent-focus="indigo">
      {/* 1. Executive Light Editorial Hero */}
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
              <span className="text-slate-900">Our Tools</span>
            </nav>

            <div className="max-w-4xl space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-[11px] font-bold uppercase tracking-[0.16em] text-indigo-700">
                <span>Kexora Tools Lab · Privacy-First Utilities</span>
              </div>

              <h1
                className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-slate-900 font-[Outfit] leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                Practical Tools, Built Real &amp; Shipped Step by Step
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                We only publish tools we genuinely engineer and test from scratch
                — zero simulated outputs, zero ad clutter, and zero login walls.
                Every new Kexora utility goes live right here the moment it is
                ready for real everyday use.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    openContactModal(
                      'Custom Web Tool Request',
                      'I have an idea or requirement for a browser tool or internal web utility.'
                    )
                  }
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition-colors cursor-pointer"
                >
                  <span>Suggest or Request a Tool</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePage('services');
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-slate-900 border border-slate-200 hover:border-slate-900 text-sm font-bold transition-colors"
                >
                  <span>Explore All 24 Services</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Clean 4-Column Hairline Key Facts Bar */}
            <div className="mt-14 pt-8 border-t border-slate-200/80 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {[
                {
                  label: 'Published Tools',
                  value: hasPublishedTools
                    ? `${KEXORA_TOOLS_CATALOG.length} Live Utilities`
                    : 'Releasing One by One',
                },
                { label: 'Execution Model', value: 'Browser-First & Private' },
                { label: 'Account Wall', value: 'Zero Login Required' },
                { label: 'Experience', value: '100% Free & Ad-Free' },
              ].map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                    {stat.label}
                  </div>
                  <div className="text-sm sm:text-base font-extrabold text-slate-900 font-[Outfit] tabular-nums">
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>
          </BlurKex>
        </div>
      </section>

      {/* 2. Dynamic Published Tools Directory OR Honest Tools Lab Workshop */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {hasPublishedTools ? (
            <div className="space-y-12">
              {/* Filter & Search Bar (Shown automatically once tools are published) */}
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200/80">
                <div className="space-y-2 max-w-2xl">
                  <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-700">
                    Published Utilities · Instant Launch
                  </div>
                  <h2
                    className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-[Outfit]"
                    style={{ textWrap: 'balance' }}
                  >
                    Live Tools Built by Kexora
                  </h2>
                </div>

                {KEXORA_TOOLS_CATALOG.length > 1 && (
                  <div className="w-full lg:w-80 relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search tools..."
                      aria-label="Search Kexora tools"
                      className="w-full pl-11 pr-10 py-2.5 rounded-full bg-white border border-slate-200 hover:border-slate-300 focus:border-indigo-700 focus:outline-none text-sm text-slate-900 placeholder-slate-400 transition-colors"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear search"
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:text-slate-900 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                )}
              </div>

              {categories.length > 2 && (
                <div className="flex flex-wrap items-center gap-2">
                  {categories.map((cat) => {
                    const isActive = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-slate-900 text-white'
                            : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-900 hover:text-slate-900'
                        }`}
                      >
                        {cat === 'all' ? 'All Tools' : cat}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Hairline-Divided Open Tool Grid */}
              {filteredTools.length === 0 ? (
                <div className="py-12 border-t border-slate-200/80 space-y-3">
                  <p className="text-base font-bold text-slate-900">
                    No tools matched &ldquo;{searchQuery}&rdquo;.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                    }}
                    className="px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-bold cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12">
                  {filteredTools.map((tool, idx) => (
                    <BlurKex
                      key={tool.slug}
                      direction="up"
                      staggerIndex={idx}
                      blurPx={10}
                      className="pt-7 border-t border-slate-300/90 hover:border-slate-900 transition-colors flex flex-col justify-between gap-6"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-indigo-700">
                            {tool.index} · {tool.category}
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-semibold text-slate-700">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                            <span>{tool.badge}</span>
                          </span>
                        </div>

                        <div className="space-y-2">
                          <h3 className="text-2xl font-extrabold text-slate-900 font-[Outfit] tracking-tight">
                            {tool.shortTitle}
                          </h3>
                          <p className="text-sm text-slate-600 leading-relaxed">
                            {tool.shortDesc}
                          </p>
                        </div>

                        <ul className="space-y-2 pt-1">
                          {tool.features.slice(0, 3).map((feat) => (
                            <li
                              key={feat}
                              className="flex items-start gap-2.5 text-sm text-slate-700"
                            >
                              <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-5 border-t border-slate-200/80 flex items-center justify-between gap-4">
                        <span className="text-xs font-medium text-slate-500">
                          {tool.privacyNote}
                        </span>
                        <motion.button
                          type="button"
                          whileHover={{ y: -1 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => onNavigateTool(tool.slug)}
                          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors shrink-0 cursor-pointer"
                        >
                          <span>Open Tool</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </motion.button>
                      </div>
                    </BlurKex>
                  ))}
                </div>
              )}
            </div>
          ) : (
            /* Clean Empty-Catalog Workshop State — Zero Fake Tools */
            <div className="space-y-14">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-10 border-b border-slate-200/80">
                <BlurKex
                  direction="up"
                  blurPx={10}
                  className="lg:col-span-7 space-y-4"
                >
                  <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-700">
                    <Wrench className="w-3.5 h-3.5" />
                    <span>Tools Workshop · Actively Building</span>
                  </div>
                  <h2
                    className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-[Outfit] leading-[1.12]"
                    style={{ textWrap: 'balance' }}
                  >
                    Real Utilities Are Being Built — Zero Mock Demos Here
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                    We cleared out placeholder and simulated demos so this space
                    only ever holds real, working software. Each Kexora tool is
                    being designed, coded, and tested properly before release —
                    and will appear automatically right here as it ships.
                  </p>
                </BlurKex>

                <BlurKex
                  direction="up"
                  delay={0.08}
                  blurPx={10}
                  className="lg:col-span-5 lg:text-right flex flex-col lg:items-end gap-3"
                >
                  <div className="text-xs font-semibold text-slate-500">
                    Want a specific utility prioritized next?
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      openContactModal(
                        'Tool Suggestion — Kexora Tools Lab',
                        'I would like to suggest the following free tool for Kexora Tools Lab:'
                      )
                    }
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-slate-900 border border-slate-300 hover:border-slate-900 text-sm font-bold transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-indigo-700" />
                    <span>Tell Us What Tool You Need</span>
                  </button>
                </BlurKex>
              </div>

              {/* 4-Column Hairline Standards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
                {TOOL_STANDARDS.map((item, idx) => (
                  <BlurKex
                    key={item.step}
                    direction="up"
                    staggerIndex={idx}
                    blurPx={10}
                    className="pt-6 border-t border-slate-300/90 hover:border-slate-900 transition-colors flex flex-col justify-between gap-6"
                  >
                    <div className="space-y-3">
                      <div className="font-mono text-xs font-bold tracking-[0.16em] text-indigo-700 tabular-nums">
                        {item.step}
                      </div>
                      <h3 className="text-lg font-extrabold text-slate-900 font-[Outfit]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-slate-200/80 flex items-center gap-2 text-xs font-semibold text-slate-700">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{item.tag}</span>
                    </div>
                  </BlurKex>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. Live Shipped Product Spotlight — Soniclet Music Player (Real Published Product) */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <BlurKex direction="up" blurPx={10} className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-[11px] font-bold uppercase tracking-[0.16em] text-indigo-700">
                <Music2 className="w-3.5 h-3.5" />
                <span>Already Live · Official Kexora Product</span>
              </div>

              <h2
                className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-[Outfit] leading-[1.1]"
                style={{ textWrap: 'balance' }}
              >
                Try Soniclet — Our 100% Offline Material 3 Android App
              </h2>

              <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                While our browser utilities roll out one by one, you can
                experience Kexora’s product craftsmanship today with Soniclet
                Music Player on Google Play — engineered for zero ads, instant
                offline playback, and local Video-to-M4A extraction.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={SONICLET_PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition-colors"
                >
                  <span>Get on Google Play</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  href="/news/soniclet"
                  onClick={(e) => {
                    e.preventDefault();
                    openSonicletPost();
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-slate-900 border border-slate-200 hover:border-slate-900 text-sm font-bold transition-colors"
                >
                  <span>Read Full Release Notes</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </BlurKex>

            <BlurKex
              direction="up"
              delay={0.08}
              blurPx={10}
              className="lg:col-span-5 pt-6 lg:pt-7 border-t border-slate-300/90 space-y-5"
            >
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
                Built With the Same Zero-Bloat Philosophy
              </div>
              <ul className="divide-y divide-slate-200/80 border-y border-slate-200/80">
                {SONICLET_SPECS.map((spec) => (
                  <li
                    key={spec}
                    className="py-3.5 flex items-start gap-3 text-sm font-medium text-slate-800"
                  >
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </BlurKex>
          </div>
        </div>
      </section>

      {/* 4. Executive Custom Tool CTA Strip */}
      <section className="py-16 sm:py-24 pb-24 sm:pb-28 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlurKex
            direction="up"
            blurPx={10}
            className="pt-10 border-t border-slate-300/90 flex flex-col lg:flex-row lg:items-end justify-between gap-8"
          >
            <div className="space-y-3 max-w-2xl">
              <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-700">
                Custom Engineering for Teams
              </div>
              <h2
                className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-[Outfit] leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                Need a Custom Calculator, Dashboard, or Internal Web App?
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                We build private, high-speed web portals, workflow tools, and
                client dashboards tailored to your business — with 100% source
                code ownership.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() =>
                  openContactModal(
                    'Web Portal & Custom Tool Engineering',
                    'I need a custom browser utility, calculator, or internal web portal built for my business.'
                  )
                }
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition-colors cursor-pointer"
              >
                <span>Request a Custom Build</span>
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
                <span>Compare Pricing Plans</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </BlurKex>
        </div>
      </section>
    </div>
  );
};

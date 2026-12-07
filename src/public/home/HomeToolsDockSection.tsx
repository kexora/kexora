import React from 'react';
import { motion } from 'motion/react';
import { ActiveTab, ToolTab } from '../../types';
import { KEXORA_THEME, BlurKex } from '../universal';
import { KEXORA_TOOLS_CATALOG } from '../../data/toolsData';
import { SONICLET_PLAY_STORE_URL } from '../../data/sonicletNewsData';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Music2,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';

interface HomeToolsDockSectionProps {
  onNavigatePage: (page: ActiveTab) => void;
  onNavigatePath?: (path: string) => void;
  openToolsWithTab: (tool: ToolTab) => void;
  openContactModal?: (serviceName?: string, details?: string) => void;
}

export const HomeToolsDockSection: React.FC<HomeToolsDockSectionProps> = ({
  onNavigatePage,
  onNavigatePath,
  openToolsWithTab,
  openContactModal,
}) => {
  const hasPublishedTools = KEXORA_TOOLS_CATALOG.length > 0;

  return (
    <section
      id="home-tools-lab"
      aria-label="Kexora Product and Tools Lab"
      data-dark-surface="true"
      className="relative overflow-hidden py-20 sm:py-28 bg-[#0B0F19] text-white border-b border-white/10"
    >
      {/* Understated Cool Indigo-Slate Ambient Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[42rem] h-[22rem] rounded-full bg-indigo-500/10 blur-[120px]"
      />

      <div className={`${KEXORA_THEME.classes.container} relative z-10`}>
        {/* Clean Executive Dark Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-12 sm:mb-14">
          <BlurKex direction="up" blurPx={10} className="max-w-2xl space-y-3.5">
            <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
              <span className="text-indigo-400 font-mono">04</span>
              <span aria-hidden="true" className="mx-2 text-slate-600">
                /
              </span>
              <span>Kexora Products &amp; Tools Lab</span>
            </div>
            <h2
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-white font-[Outfit] leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              {hasPublishedTools
                ? 'Test Our Engineering With Free Browser Tools'
                : 'Real In-House Products & Upcoming Browser Tools'}
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-xl">
              {hasPublishedTools
                ? 'Every utility runs cleanly inside your browser with zero login wall. Launch any workspace below to inspect our engineering speed firsthand.'
                : 'We only publish tools we genuinely engineer and use — zero simulated demos. Explore our live Android release Soniclet while our next browser utilities roll out one by one.'}
            </p>
          </BlurKex>

          <BlurKex direction="left" delay={0.06} blurPx={10} className="shrink-0">
            <motion.button
              type="button"
              whileHover={{ y: -1.5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigatePage('tools')}
              className="px-6 py-3 text-sm font-bold text-slate-950 bg-white hover:bg-slate-200 rounded-full transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Visit Tools Lab</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </BlurKex>
        </div>

        {hasPublishedTools ? (
          /* Dynamic Grid of Real Published Tools (Synced to toolsData.ts) */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12">
            {KEXORA_TOOLS_CATALOG.map((tool, idx) => {
              const leadMetric = tool.metrics[0];
              const secondaryMetric = tool.metrics[1];

              return (
                <BlurKex
                  key={tool.slug}
                  direction="up"
                  staggerIndex={idx}
                  blurPx={10}
                  className="h-full"
                >
                  <div className="group h-full pt-7 border-t border-white/10 hover:border-white/30 flex flex-col justify-between transition-colors duration-200">
                    <div className="space-y-5">
                      <div className="flex items-center justify-between gap-3 flex-wrap">
                        <div className="w-10 h-10 rounded-full bg-white/10 border border-white/15 text-white flex items-center justify-center shrink-0">
                          <Wrench className="w-5 h-5" />
                        </div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] border border-white/10 px-3.5 py-1 text-xs font-medium text-slate-300 tabular-nums whitespace-nowrap">
                          <span className="font-mono text-slate-500">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span aria-hidden="true" className="text-slate-600">
                            ·
                          </span>
                          <span>
                            {leadMetric ? `${leadMetric.value}` : tool.category}
                            {secondaryMetric ? ` · ${secondaryMetric.value}` : ''}
                          </span>
                        </span>
                      </div>

                      <div className="space-y-2">
                        <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                          {tool.category}
                        </div>
                        <h3 className="text-xl sm:text-2xl font-bold text-white font-[Outfit] leading-snug">
                          {tool.shortTitle}
                        </h3>
                        <p className="text-sm text-slate-400 leading-relaxed line-clamp-2">
                          {tool.shortDesc}
                        </p>
                      </div>

                      <ul className="space-y-1.5 pt-1">
                        {tool.features.slice(0, 2).map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2 text-xs text-slate-300 leading-snug"
                          >
                            <Check
                              className="w-3.5 h-3.5 shrink-0 mt-0.5 text-indigo-400 stroke-[2.25]"
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-5 mt-6 border-t border-white/10 flex items-center justify-between gap-4">
                      <span className="text-xs font-medium text-slate-400">
                        Instant Browser Run
                      </span>
                      <motion.button
                        type="button"
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => openToolsWithTab(tool.slug as ToolTab)}
                        className="px-5 py-2 text-xs sm:text-sm font-bold text-white bg-white/10 hover:bg-white hover:text-slate-950 border border-white/15 hover:border-white rounded-full transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Launch Tool</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </div>
                </BlurKex>
              );
            })}
          </div>
        ) : (
          /* Honest Two-Column Studio Lab View: Live Shipped App + Upcoming Real Utilities */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12">
            <BlurKex direction="up" staggerIndex={0} blurPx={10} className="h-full">
              <div className="group h-full pt-7 border-t border-white/15 hover:border-white/35 flex flex-col justify-between transition-colors duration-200">
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <div className="w-10 h-10 rounded-full bg-white/10 border border-white/15 text-white flex items-center justify-center shrink-0">
                      <Music2 className="w-5 h-5" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] border border-white/10 px-3.5 py-1 text-xs font-medium text-slate-300 whitespace-nowrap">
                      <span className="font-mono text-indigo-400">01</span>
                      <span aria-hidden="true" className="text-slate-600">
                        ·
                      </span>
                      <span>Live on Google Play</span>
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                      Published Android Product
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white font-[Outfit] leading-snug">
                      Soniclet Music Player
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      Kexora’s flagship Material 3 Hi-Res Android audio player — 100% offline, zero ads, built-in Video-to-M4A extractor, Drive Mode, and 10-band EQ.
                    </p>
                  </div>

                  <ul className="space-y-1.5 pt-1">
                    {[
                      '100% offline local playback with zero ad SDKs',
                      'Built-in Video to M4A audio extractor & 7 Material 3 widgets',
                    ].map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs text-slate-300 leading-snug"
                      >
                        <Check
                          className="w-3.5 h-3.5 shrink-0 mt-0.5 text-indigo-400 stroke-[2.25]"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 mt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href="/news/soniclet"
                    onClick={(e) => {
                      e.preventDefault();
                      if (onNavigatePath) {
                        onNavigatePath('/news/soniclet');
                      } else {
                        onNavigatePage('news');
                      }
                    }}
                    className="text-xs sm:text-sm font-semibold text-slate-300 hover:text-white inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>Read Full Release</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={SONICLET_PLAY_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2 text-xs sm:text-sm font-bold text-slate-950 bg-white hover:bg-slate-200 rounded-full transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <span>Get on Google Play</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </BlurKex>

            <BlurKex direction="up" staggerIndex={1} blurPx={10} className="h-full">
              <div className="group h-full pt-7 border-t border-white/15 hover:border-white/35 flex flex-col justify-between transition-colors duration-200">
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <div className="w-10 h-10 rounded-full bg-white/10 border border-white/15 text-white flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] border border-white/10 px-3.5 py-1 text-xs font-medium text-slate-300 whitespace-nowrap">
                      <span className="font-mono text-indigo-400">02</span>
                      <span aria-hidden="true" className="text-slate-600">
                        ·
                      </span>
                      <span>In Active Build</span>
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                      Privacy-First Web Utilities
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white font-[Outfit] leading-snug">
                      Kexora Browser Tools Lab
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      We are crafting real, ad-free client-side web utilities one by one — no mock demos or fake scores. Need a custom internal tool for your team? Let us build it.
                    </p>
                  </div>

                  <ul className="space-y-1.5 pt-1">
                    {[
                      'Zero cloud uploads — designed for pure browser privacy',
                      'Each tool launches here as soon as real QA is complete',
                    ].map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs text-slate-300 leading-snug"
                      >
                        <Check
                          className="w-3.5 h-3.5 shrink-0 mt-0.5 text-indigo-400 stroke-[2.25]"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 mt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigatePage('tools')}
                    className="text-xs sm:text-sm font-semibold text-slate-300 hover:text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Explore Tools Lab</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openContactModal
                        ? openContactModal(
                            'Custom Web Tool Development',
                            'I would like to suggest or commission a custom web utility.'
                          )
                        : onNavigatePage('contact')
                    }
                    className="px-5 py-2 text-xs sm:text-sm font-bold text-white bg-white/10 hover:bg-white hover:text-slate-950 border border-white/15 hover:border-white rounded-full transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Request a Tool</span>
                  </button>
                </div>
              </div>
            </BlurKex>
          </div>
        )}
      </div>
    </section>
  );
};

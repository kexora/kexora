import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CaseStudy } from '../../types';
import {
  KEXORA_THEME,
  ProtectedImage,
  BlurKex,
  useContextualTabTitle,
} from '../universal';
import { CASE_STUDIES } from '../../data/agencyData';
import { ArrowRight, ArrowUpRight, Check, X } from 'lucide-react';

interface HomeCaseStudiesSectionProps {
  openContactModal: (serviceName?: string, details?: string) => void;
}

export const HomeCaseStudiesSection: React.FC<HomeCaseStudiesSectionProps> = ({
  openContactModal,
}) => {
  const [activeCaseIndex, setActiveCaseIndex] = useState<number>(0);
  const [selectedCaseModal, setSelectedCaseModal] = useState<CaseStudy | null>(null);

  useContextualTabTitle(
    selectedCaseModal
      ? `${selectedCaseModal.client.split('&')[0].trim()} Case Study`
      : null,
    30
  );

  const activeCase = CASE_STUDIES[activeCaseIndex] || CASE_STUDIES[0];

  return (
    <>
      <section
        id="home-case-studies"
        aria-label="Featured Client Engineering Results"
        data-accent-focus="indigo"
        className="py-20 sm:py-28 bg-[#F8FAFC] border-b border-slate-200/70"
      >
        <div className={KEXORA_THEME.classes.container}>
          {/* Clean Editorial Header */}
          <div className="mb-10 sm:mb-12">
            <BlurKex direction="up" blurPx={10} className="max-w-2xl space-y-3.5">
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
                <span className="text-indigo-700 font-mono">02</span>
                <span aria-hidden="true" className="mx-2 text-slate-300">
                  /
                </span>
                <span>Verified Production Benchmarks</span>
              </div>
              <h2
                className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-slate-900 font-[Outfit] leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                Real Code. Sub-Second Speed. Measurable ROI.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                Inspect how our custom web platforms, Digi Sagun mobile ecosystem, and multi-vendor stores transform slow legacy setups into category leaders.
              </p>
            </BlurKex>
          </div>

          {/* Sleek Unified Segmented Case Switcher */}
          <div className="overflow-x-auto pb-1 -mx-1 px-1 mb-9">
            <div
              role="tablist"
              aria-label="Featured client case studies"
              className="inline-flex lg:flex w-max lg:w-full items-center gap-1 p-1.5 rounded-full bg-white border border-slate-200/80"
            >
              {CASE_STUDIES.map((cs, idx) => {
                const isSelected = activeCaseIndex === idx;
                return (
                  <button
                    key={cs.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCaseIndex(idx)}
                    className={`relative lg:flex-1 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold font-[Outfit] transition-colors duration-200 whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? 'text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="home-case-study-active-tab"
                        transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                        className="absolute inset-0 rounded-full bg-slate-900 shadow-xs"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center justify-center gap-2.5">
                      <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                        0{idx + 1}
                      </span>
                      <span>{cs.client.split('&')[0].trim()}</span>
                      <span
                        aria-hidden="true"
                        className={isSelected ? 'text-slate-600' : 'text-slate-300'}
                      >
                        ·
                      </span>
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isSelected ? 'text-slate-200' : 'text-slate-500'
                        }`}
                      >
                        {cs.metric}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Clean Editorial Split Showcase */}
          <div className="pt-8 border-t border-slate-200/80">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCase.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
              >
                {/* Left Visual Showcase Frame (5 cols) */}
                <div className="lg:col-span-5 relative min-h-[290px] sm:min-h-[390px] rounded-3xl bg-[#0B0F19] border border-slate-800/80 overflow-hidden flex flex-col justify-between p-7 sm:p-9 text-white">
                  <ProtectedImage
                    src={activeCase.image}
                    alt={activeCase.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-40 scale-105 transition-transform duration-700"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-[#0B0F19]/65 to-[#0B0F19]/35"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full bg-white/10 backdrop-blur-md border border-white/15 px-3.5 py-1 text-[11px] font-semibold text-slate-200">
                      {activeCase.categoryLabel}
                    </span>
                    <span className="text-xs font-mono font-semibold text-slate-400 tabular-nums">
                      0{activeCaseIndex + 1} / 0{CASE_STUDIES.length}
                    </span>
                  </div>

                  <div className="relative z-10 space-y-3 pt-10">
                    <div className="text-4xl sm:text-5xl font-extrabold text-white font-mono tabular-nums tracking-tight">
                      {activeCase.metric}
                    </div>
                    <div className="text-xs sm:text-sm font-medium text-slate-300">
                      {activeCase.metricLabel} · {activeCase.client}
                    </div>
                    <div className="pt-2 flex flex-wrap gap-2">
                      {activeCase.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 text-[11px] font-medium text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Editorial Breakdown (7 cols) */}
                <div className="lg:col-span-7 py-1 flex flex-col justify-between gap-7">
                  <div className="space-y-6">
                    <div className="space-y-2.5">
                      <div className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                        {activeCase.client}
                      </div>
                      <h3
                        className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-[Outfit] leading-tight"
                        style={{ textWrap: 'balance' }}
                      >
                        {activeCase.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        {activeCase.summary}
                      </p>
                    </div>

                    {/* Uniform Calm 2-Column Challenge vs Solution */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-5 border-y border-slate-200/80">
                      <div className="space-y-1.5">
                        <div className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                          Challenge
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {activeCase.challenge}
                        </p>
                      </div>
                      <div className="space-y-1.5 sm:pl-6 sm:border-l sm:border-slate-200/80">
                        <div className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                          Kexora Solution
                        </div>
                        <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                          {activeCase.solution}
                        </p>
                      </div>
                    </div>

                    {/* Minimal Verified Production Impact List */}
                    <div className="space-y-2.5">
                      <div className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                        Verified Production Impact
                      </div>
                      <ul className="space-y-2.5">
                        {activeCase.results.map((res, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-slate-800"
                          >
                            <Check
                              className="w-4 h-4 text-indigo-700 shrink-0 mt-0.5 stroke-[2.25]"
                              aria-hidden="true"
                            />
                            <span>{res}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Clean Pill Action Row */}
                  <div className="pt-5 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                    <motion.button
                      type="button"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedCaseModal(activeCase)}
                      className="px-5 sm:px-6 py-3 text-xs sm:text-sm font-bold text-slate-900 bg-white hover:bg-slate-100 border border-slate-200 hover:border-slate-300 rounded-full transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Inspect Full Case Study</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </motion.button>

                    <motion.button
                      type="button"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => openContactModal(`Similar to: ${activeCase.title}`)}
                      className="px-6 sm:px-7 py-3 text-xs sm:text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-full transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Build a Similar Project</span>
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Smooth Animated Case Study Modal */}
      <AnimatePresence>
        {selectedCaseModal && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="home-case-study-modal-title"
            data-accent-focus="indigo"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedCaseModal(null)}
            className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-white border border-slate-200/90 rounded-[2rem] p-6 sm:p-8 space-y-5 shadow-2xl text-slate-900"
            >
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedCaseModal(null)}
                className="absolute top-4 right-4 p-2 text-slate-500 hover:text-slate-900 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="inline-flex items-center rounded-full bg-slate-100 px-3.5 py-1 text-xs font-bold text-slate-700">
                {selectedCaseModal.client} · {selectedCaseModal.categoryLabel}
              </div>

              <h3
                id="home-case-study-modal-title"
                className="text-2xl font-extrabold text-slate-900 font-[Outfit] pr-8"
              >
                {selectedCaseModal.title}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 py-4 border-y border-slate-200/80 text-xs sm:text-sm">
                <div className="space-y-1.5">
                  <div className="font-bold text-slate-500 uppercase tracking-wider text-xs">
                    Challenge
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    {selectedCaseModal.challenge}
                  </p>
                </div>
                <div className="space-y-1.5 sm:pl-5 sm:border-l sm:border-slate-200/80">
                  <div className="font-bold text-slate-500 uppercase tracking-wider text-xs">
                    Kexora Solution
                  </div>
                  <p className="text-slate-800 leading-relaxed">
                    {selectedCaseModal.solution}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Verified Production Impact
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                  {selectedCaseModal.results.map((res, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-indigo-700 shrink-0 mt-0.5 stroke-[2.25]"
                        aria-hidden="true"
                      />
                      <span>{res}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-slate-500 font-medium">
                  {selectedCaseModal.techStack.join(' · ')}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedCaseModal.title;
                    setSelectedCaseModal(null);
                    openContactModal(title);
                  }}
                  className="px-6 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                >
                  Build a Similar Project
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ActiveTab } from '../../types';
import { KEXORA_THEME, BlurKex } from '../universal';
import { CLIENT_TESTIMONIALS, FREQUENTLY_ASKED_QUESTIONS } from '../../data/agencyData';
import { ArrowRight, ArrowUpRight, Plus, Minus } from 'lucide-react';

interface HomeImpactFaqSectionProps {
  openContactModal: (serviceName?: string, details?: string) => void;
  onNavigatePage: (page: ActiveTab) => void;
}

const getInitials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();

const IMPACT_METRICS = [
  { value: '0.3s', label: 'Target Load-Time Standard' },
  { value: '30%', label: 'Below Market Agency Rates' },
  { value: '24+', label: 'Engineering & Legal Services' },
  { value: '24/7', label: 'Direct Founder & SLA Support' },
] as const;

export const HomeImpactFaqSection: React.FC<HomeImpactFaqSectionProps> = ({
  openContactModal,
  onNavigatePage,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section
      id="home-reviews-faq"
      aria-label="Client Reviews, Studio Impact Metrics and Frequently Asked Questions"
      data-accent-focus="indigo"
      className="pt-20 sm:pt-28 pb-24 sm:pb-28 bg-[#F8FAFC] border-b border-slate-200/70"
    >
      <div className={`${KEXORA_THEME.classes.container} space-y-16 sm:space-y-20`}>
        {/* Unified Monochrome Impact Metrics Strip */}
        <BlurKex direction="up" blurPx={10}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-7 gap-x-6 lg:gap-x-0 pb-10 sm:pb-12 border-b border-slate-200/80 lg:divide-x lg:divide-slate-200">
            {IMPACT_METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                className={`${idx === 0 ? 'lg:pr-7' : 'lg:px-7'} space-y-1.5`}
              >
                <div className="text-3xl sm:text-4xl font-extrabold font-mono tabular-nums tracking-tight text-slate-900">
                  {metric.value}
                </div>
                <div className="text-xs sm:text-sm font-medium text-slate-500">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </BlurKex>

        {/* Verified Client Outcomes Row */}
        <div>
          <BlurKex direction="up" blurPx={10} className="max-w-2xl space-y-3.5 mb-10 sm:mb-12">
            <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
              <span className="text-indigo-700 font-mono">06</span>
              <span aria-hidden="true" className="mx-2 text-slate-300">
                /
              </span>
              <span>Verified Client Impact</span>
            </div>
            <h2
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-slate-900 font-[Outfit] leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              Trusted by Founders for Speed &amp; Conversion
            </h2>
          </BlurKex>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-10">
            {CLIENT_TESTIMONIALS.map((item, idx) => (
              <BlurKex
                key={item.author}
                direction="up"
                staggerIndex={idx}
                blurPx={10}
                className="h-full"
              >
                <article className="group h-full pt-6 border-t border-slate-200/90 hover:border-slate-900 flex flex-col justify-between space-y-6 transition-colors duration-200">
                  <div className="space-y-4">
                    <span className="inline-flex items-center rounded-full bg-white border border-slate-200 px-3.5 py-1 text-xs font-mono font-bold text-slate-900 tabular-nums">
                      {item.outcome}
                    </span>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200/75 flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="w-10 h-10 rounded-full bg-slate-900 text-white text-xs font-bold font-[Outfit] flex items-center justify-center shrink-0"
                    >
                      {getInitials(item.author)}
                    </span>
                    <div className="min-w-0">
                      <div className="font-bold text-slate-900 text-sm font-[Outfit] truncate">
                        {item.author}
                      </div>
                      <div className="text-xs text-slate-500 truncate">
                        {item.role} · {item.company}
                      </div>
                    </div>
                  </div>
                </article>
              </BlurKex>
            ))}
          </div>
        </div>

        {/* Hairline-Divided FAQ Accordion (All Collapsed by Default) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 pt-10 sm:pt-12 border-t border-slate-200/80 items-start">
          <BlurKex
            direction="up"
            blurPx={10}
            className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col sm:flex-row sm:items-end lg:flex-col lg:items-start justify-between gap-4 sm:gap-6 lg:gap-4"
          >
            <div className="space-y-2.5 sm:space-y-3 max-w-md">
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
                Direct Answers · {FREQUENTLY_ASKED_QUESTIONS.length} FAQs
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 font-[Outfit] leading-[1.1]">
                Frequently Asked Questions
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Tap any question below for instant clarity, or open a direct line with our engineering desk.
              </p>
            </div>

            <motion.button
              type="button"
              whileHover={{ y: -1.5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => openContactModal('General Project Consultation')}
              className="w-full sm:w-auto justify-center px-5 sm:px-6 py-3 text-xs sm:text-sm font-bold text-slate-900 bg-white hover:bg-slate-900 hover:text-white border border-slate-200 hover:border-slate-900 rounded-full transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Ask Our Team Directly</span>
              <ArrowUpRight className="w-4 h-4" />
            </motion.button>
          </BlurKex>

          <div className="lg:col-span-7 border-y border-slate-200/80 divide-y divide-slate-200/80">
            {FREQUENTLY_ASKED_QUESTIONS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <BlurKex key={faq.question} direction="up" staggerIndex={idx} blurPx={8}>
                  <div className="py-1">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="group w-full py-4 px-2 rounded-full text-left text-[13.5px] sm:text-[15px] font-bold text-slate-900 flex items-center justify-between gap-3 cursor-pointer hover:bg-slate-200/40 transition-colors"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span
                          className={`text-xs font-mono font-semibold tabular-nums shrink-0 transition-colors ${
                            isOpen ? 'text-indigo-700' : 'text-slate-400'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span className="leading-snug">{faq.question}</span>
                      </span>

                      <span
                        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-slate-900 text-white'
                            : 'bg-white text-slate-700 border border-slate-200 group-hover:border-slate-400'
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        ) : (
                          <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="faq-answer"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-2 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed sm:pl-9">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </BlurKex>
              );
            })}
          </div>
        </div>

        {/* Compact Pre-Footer CTA Strip (Safe Clearance for Floating Back-to-Top Button) */}
        <BlurKex direction="up" blurPx={10}>
          <div className="pt-10 border-t border-slate-200/80 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 sm:pr-16 lg:pr-12">
            <div className="space-y-2 max-w-xl">
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
                Direct Founder Architecture Call
              </div>
              <h2
                className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-[Outfit] leading-[1.15]"
                style={{ textWrap: 'balance' }}
              >
                Ready to Ship Faster With Kexora?
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Get a fixed studio quote and 0.3s build roadmap directly from Rajan Singh &amp; Aditya Singh.
              </p>
            </div>

            <div className="w-full sm:w-auto flex flex-wrap items-center gap-3 shrink-0">
              <motion.button
                type="button"
                whileHover={{ y: -1.5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => openContactModal('New Website / App / Game Project')}
                className="w-full sm:w-auto justify-center px-6 sm:px-7 py-3.5 text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-full transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ y: -1.5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigatePage('pricing')}
                className="w-full sm:w-auto justify-center px-6 py-3.5 text-sm font-bold text-slate-900 bg-white hover:bg-slate-900 hover:text-white border border-slate-200 hover:border-slate-900 rounded-full transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>View Pricing</span>
                <ArrowUpRight className="w-4 h-4" />
              </motion.button>
            </div>
          </div>
        </BlurKex>
      </div>
    </section>
  );
};

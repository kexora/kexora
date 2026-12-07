import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CLIENT_TESTIMONIALS,
  FREQUENTLY_ASKED_QUESTIONS,
} from '../../data/agencyData';
import { BlurKex } from '../universal';
import { ChevronDown } from 'lucide-react';

export const TestimonialsFaq: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section
      className="py-16 sm:py-24 pb-24 sm:pb-28 bg-white text-slate-900"
      data-accent-focus="indigo"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Client Outcomes & Testimonials */}
        <div>
          <BlurKex
            direction="up"
            blurPx={12}
            className="pb-8 mb-10 border-b border-slate-200/80 max-w-2xl"
          >
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-700 mb-2.5">
              Client Results &amp; Verification
            </div>
            <h2
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-[Outfit]"
              style={{ textWrap: 'balance' }}
            >
              What Founders Say After Launching With Kexora
            </h2>
          </BlurKex>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-10">
            {CLIENT_TESTIMONIALS.map((t, idx) => (
              <BlurKex
                key={idx}
                direction="up"
                staggerIndex={idx}
                blurPx={12}
                className="pt-6 border-t border-slate-300/90 hover:border-slate-900 transition-colors flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-xs font-bold text-emerald-700 tabular-nums">
                    {t.outcome}
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <footer className="pt-4 border-t border-slate-200/80 text-xs">
                  <div className="font-bold text-slate-900">{t.author}</div>
                  <div className="text-slate-500 mt-0.5">
                    {t.role} · {t.company}
                  </div>
                </footer>
              </BlurKex>
            ))}
          </div>
        </div>

        {/* Pricing & Engagement FAQ Accordion */}
        <div className="max-w-4xl mx-auto pt-14 border-t border-slate-200/80">
          <BlurKex direction="up" blurPx={12} className="pb-8 border-b border-slate-200/80">
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-700 mb-2.5">
              Billing &amp; Scope Clarity
            </div>
            <h3
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 font-[Outfit]"
              style={{ textWrap: 'balance' }}
            >
              Frequently Asked Questions
            </h3>
          </BlurKex>

          <div className="divide-y divide-slate-200/80 border-b border-slate-200/80">
            {FREQUENTLY_ASKED_QUESTIONS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="py-5">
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
      </div>
    </section>
  );
};

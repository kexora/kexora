import React, { useState } from 'react';
import { CLIENT_TESTIMONIALS, FREQUENTLY_ASKED_QUESTIONS } from '../../data/agencyData';
import { KEXORA_THEME, BlurKex } from '../universal';
import { Plus, Minus } from 'lucide-react';

export const TestimonialsFaq: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section className={KEXORA_THEME.classes.sectionMuted}>
      <div className={`${KEXORA_THEME.classes.container} space-y-20`}>
        <div>
          <BlurKex direction="up" blurPx={14} className="mb-12">
            <div className={KEXORA_THEME.classes.kicker}>
              Client Reviews & Results
            </div>
            <h2
              className={KEXORA_THEME.classes.heading2}
              style={{ textWrap: 'balance' }}
            >
              What Our Clients Say About Kexora
            </h2>
          </BlurKex>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-10">
            {CLIENT_TESTIMONIALS.map((t, idx) => (
              <BlurKex
                key={idx}
                direction="up"
                staggerIndex={idx}
                blurPx={14}
                className="pt-6 border-t border-zinc-300 hover:border-zinc-950 transition-colors flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <span className="inline-flex items-center rounded-full bg-white border border-zinc-200 px-3 py-1 text-xs font-mono font-bold text-zinc-950 tabular-nums">
                    {t.outcome}
                  </span>
                  <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <footer className="pt-4 border-t border-zinc-200/80 text-xs">
                  <div className="font-bold text-zinc-950">{t.author}</div>
                  <div className="text-zinc-500 mt-0.5">
                    {t.role} · {t.company}
                  </div>
                </footer>
              </BlurKex>
            ))}
          </div>
        </div>

        <div className="max-w-4xl mx-auto pt-12 border-t border-zinc-200">
          <BlurKex direction="up" blurPx={14} className="mb-10">
            <div className={KEXORA_THEME.classes.kicker}>
              Common Questions
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 font-[Outfit]">
              Frequently Asked Questions
            </h3>
          </BlurKex>

          <div className="border-y border-zinc-200 divide-y divide-zinc-200">
            {FREQUENTLY_ASKED_QUESTIONS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <BlurKex
                  key={idx}
                  direction="up"
                  staggerIndex={idx}
                  blurPx={10}
                  className="py-1"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-4 px-2 rounded-full text-left text-sm font-bold text-zinc-950 flex items-center justify-between gap-4 hover:bg-black/[0.025] transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-zinc-950 text-white'
                          : 'bg-white text-zinc-700 border border-zinc-200'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-2 pb-5 pt-1 text-xs sm:text-sm text-zinc-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </BlurKex>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

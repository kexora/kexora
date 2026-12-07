import React, { useState } from 'react';
import { CASE_STUDIES } from '../../data/agencyData';
import { CaseStudy } from '../../types';
import {
  ProtectedImage,
  BlurKex,
  useContextualTabTitle,
} from '../universal';
import { ArrowUpRight, Check, X } from 'lucide-react';

interface PortfolioProps {
  openContactModal: (serviceName?: string) => void;
}

export const Portfolio: React.FC<PortfolioProps> = ({ openContactModal }) => {
  const [filter, setFilter] = useState<string>('all');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(
    null
  );

  useContextualTabTitle(
    selectedCaseStudy
      ? `${selectedCaseStudy.client.split('&')[0].trim()} Case Study`
      : null,
    30
  );

  const filteredStudies =
    filter === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((cs) => cs.category === filter);

  return (
    <section
      id="portfolio"
      className="py-16 sm:py-24 bg-white text-slate-900"
      data-accent-focus="indigo"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BlurKex
          direction="up"
          blurPx={12}
          className="flex flex-col lg:flex-row lg:items-end justify-between pb-8 mb-12 gap-6 border-b border-slate-200/80"
        >
          <div className="max-w-xl">
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-700 mb-2.5">
              Our Work · Featured Client Projects
            </div>
            <h2
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-[Outfit]"
              style={{ textWrap: 'balance' }}
            >
              Real Builds &amp; Measurable Outcomes
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100/80 rounded-full border border-slate-200/80">
            {[
              { id: 'all', label: 'All Projects' },
              { id: 'custom-web', label: 'Custom Websites' },
              { id: 'digital-product', label: 'Mobile Apps & Digi Sagun' },
              { id: 'e-commerce', label: 'E-Commerce Stores' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-full transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab.id
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </BlurKex>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
          {filteredStudies.map((study, idx) => (
            <BlurKex
              key={study.id}
              as="article"
              direction="up"
              staggerIndex={idx}
              blurPx={12}
              className="group flex flex-col justify-between gap-5 pb-7 border-b border-slate-200/80 hover:border-slate-900/40 transition-colors"
            >
              <div className="space-y-5">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-slate-900">
                  <ProtectedImage
                    src={study.image}
                    alt={study.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-baseline justify-between gap-3">
                    <span className="text-xs text-slate-200 font-medium truncate">
                      {study.client}
                    </span>
                    <span className="text-xs font-extrabold text-white font-mono tabular-nums shrink-0">
                      {study.metric} {study.metricLabel}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-700">
                    {study.categoryLabel}
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 font-[Outfit] leading-snug">
                    {study.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {study.summary}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between gap-3">
                <div className="text-[11px] font-medium text-slate-500 truncate">
                  {study.techStack.slice(0, 3).join(' · ')}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCaseStudy(study)}
                  className="px-4 py-2 text-xs font-bold text-slate-900 bg-slate-100 group-hover:bg-slate-900 group-hover:text-white rounded-full flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer"
                >
                  <span>Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </BlurKex>
          ))}
        </div>
      </div>

      {selectedCaseStudy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedCaseStudy(null);
          }}
        >
          <div className="relative w-full max-w-2xl bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl text-slate-900">
            <button
              type="button"
              aria-label="Close project details"
              onClick={() => setSelectedCaseStudy(null)}
              className="absolute top-4 right-4 p-2 text-slate-500 hover:text-slate-900 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-[11px] text-indigo-700 font-bold uppercase tracking-[0.16em]">
              {selectedCaseStudy.client} · {selectedCaseStudy.categoryLabel}
            </div>

            <h3
              id="case-study-modal-title"
              className="text-2xl font-extrabold text-slate-900 font-[Outfit] pr-8"
            >
              {selectedCaseStudy.title}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-5 border-y border-slate-200/80 text-sm">
              <div className="space-y-1.5">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  The Challenge
                </div>
                <p className="text-slate-600 leading-relaxed">
                  {selectedCaseStudy.challenge}
                </p>
              </div>
              <div className="space-y-1.5 sm:pl-6 sm:border-l sm:border-slate-200/80">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  How Kexora Solved It
                </div>
                <p className="text-slate-600 leading-relaxed">
                  {selectedCaseStudy.solution}
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Key Outcomes
              </div>
              <ul className="space-y-2 text-sm text-slate-700">
                {selectedCaseStudy.results.map((res, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>{res}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-slate-500">
                {selectedCaseStudy.techStack.join(' · ')}
              </span>
              <button
                type="button"
                onClick={() => {
                  const title = selectedCaseStudy.title;
                  setSelectedCaseStudy(null);
                  openContactModal(title);
                }}
                className="px-5 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Build a Similar Project
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

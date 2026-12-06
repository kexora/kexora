import React, { useState } from 'react';
import {
  SONICLET_ARTICLE_META,
  SONICLET_COMPARISON_ROWS,
  SONICLET_FAQS,
  SONICLET_FEATURE_SECTIONS,
  SONICLET_KEY_HIGHLIGHTS,
  SONICLET_PLAY_STORE_URL,
  SONICLET_QUICK_SPECS,
  SONICLET_SNAPSHOT_FACTS,
  SONICLET_TOC_ITEMS,
  SONICLET_WIDGET_SPECS,
} from '../../../data/sonicletNewsData';
import { BlogArticleLayout } from '../BlogArticleLayout';
import { Minus, Plus } from 'lucide-react';

interface SonicletNewsPageProps {
  onNavigatePath: (path: string) => void;
}

export const SonicletNewsPage: React.FC<SonicletNewsPageProps> = ({
  onNavigatePath,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <BlogArticleLayout
      breadcrumbLabel="Soniclet"
      category={SONICLET_ARTICLE_META.badge}
      statusLabel={SONICLET_ARTICLE_META.statusLabel}
      title={SONICLET_ARTICLE_META.title}
      subtitle={SONICLET_ARTICLE_META.subtitle}
      canonicalUrl="https://kexora.in/news/soniclet"
      displayDate={SONICLET_ARTICLE_META.displayDate}
      datePublished={SONICLET_ARTICLE_META.datePublished}
      readTime={SONICLET_ARTICLE_META.readTime}
      author={SONICLET_ARTICLE_META.author}
      authorRole={SONICLET_ARTICLE_META.authorRole}
      authorInitials={SONICLET_ARTICLE_META.authorInitials}
      authorBio="Team Kexora designs and engineers fast web platforms, privacy-first Android apps like Soniclet, and custom digital products with clean architecture and zero bloat."
      primaryCta={{
        label: 'Download on Google Play',
        compactLabel: 'Get on Google Play',
        bottomLabel: 'Download Soniclet on Google Play',
        url: SONICLET_PLAY_STORE_URL,
      }}
      tocItems={SONICLET_TOC_ITEMS}
      snapshotTitle="Quick App Snapshot"
      snapshotFacts={SONICLET_SNAPSHOT_FACTS}
      onNavigatePath={onNavigatePath}
    >
      {/* 1. Key Highlights Editorial Summary (Border-L-2 Accent, Zero 4-Sided Box) */}
      <section
        id="quick-overview"
        aria-labelledby="soniclet-highlights-heading"
        className="scroll-mt-28 py-10 border-b border-zinc-200"
      >
        <div className="border-l-2 border-zinc-950 pl-5 sm:pl-6 space-y-4">
          <h2
            id="soniclet-highlights-heading"
            className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-500"
          >
            Quick Overview · Key Highlights
          </h2>
          <ul className="space-y-3 text-sm sm:text-[15px] text-zinc-700 leading-relaxed">
            {SONICLET_KEY_HIGHLIGHTS.map((highlight) => (
              <li key={highlight} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 w-1.5 h-1.5 rounded-full bg-zinc-950 shrink-0"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2. Complete Soniclet Features Breakdown (6 Numbered Hairline-Divided Sections) */}
      <div className="divide-y divide-zinc-200 border-b border-zinc-200">
        {SONICLET_FEATURE_SECTIONS.map((section) => (
          <section
            key={section.id}
            id={section.id}
            aria-labelledby={`heading-${section.id}`}
            className="scroll-mt-28 py-10 sm:py-12 space-y-6"
          >
            <div className="space-y-2.5">
              <div className="text-xs font-mono font-bold uppercase tracking-[0.16em] text-zinc-400 tabular-nums">
                {section.index}
              </div>
              <h2
                id={`heading-${section.id}`}
                className="text-2xl sm:text-[1.75rem] font-extrabold font-[Outfit] tracking-tight text-zinc-950 leading-tight"
              >
                {section.title}
              </h2>
              <p className="text-sm sm:text-[15px] text-zinc-600 leading-relaxed">
                {section.summary}
              </p>
            </div>

            {section.id === 'home-screen-widgets' ? (
              <div className="divide-y divide-zinc-200/80 border-t border-zinc-200/80">
                {SONICLET_WIDGET_SPECS.map((widget) => (
                  <div
                    key={widget.id}
                    className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-6"
                  >
                    <div className="flex items-center gap-2.5 shrink-0">
                      <span className="font-bold text-sm sm:text-[15px] text-zinc-950">
                        {widget.name}
                      </span>
                      <span className="text-xs font-mono text-zinc-500 tabular-nums">
                        {widget.gridSize}
                      </span>
                    </div>
                    <p className="text-sm text-zinc-600 leading-relaxed sm:text-right max-w-md">
                      {widget.description}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <ul className="divide-y divide-zinc-200/80 border-t border-zinc-200/80">
                {section.points.map((point) => (
                  <li
                    key={point.label}
                    className="py-4 grid grid-cols-1 md:grid-cols-12 gap-1.5 md:gap-5"
                  >
                    <h3 className="md:col-span-5 text-sm sm:text-[15px] font-bold text-zinc-950 leading-snug">
                      {point.label}
                    </h3>
                    <p className="md:col-span-7 text-sm text-zinc-600 leading-relaxed">
                      {point.detail}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {/* 3. Borderless Quick Specs & Comparison Hairline Table */}
      <section
        id="specs-and-comparison"
        aria-labelledby="soniclet-specs-heading"
        className="scroll-mt-28 py-10 sm:py-12 border-b border-zinc-200 space-y-8"
      >
        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">
            Technical Summary
          </div>
          <h2
            id="soniclet-specs-heading"
            className="text-2xl sm:text-[1.75rem] font-extrabold font-[Outfit] tracking-tight text-zinc-950"
          >
            Quick Specs &amp; Comparison
          </h2>
        </div>

        {/* Flush Quick Specs */}
        <dl className="divide-y divide-zinc-200 border-y border-zinc-200">
          {SONICLET_QUICK_SPECS.map((spec) => (
            <div
              key={spec.label}
              className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-5 text-sm"
            >
              <dt className="sm:col-span-4 font-bold text-zinc-950">{spec.label}</dt>
              <dd className="sm:col-span-8 text-zinc-600 leading-relaxed">
                {spec.value}
              </dd>
            </div>
          ))}
        </dl>

        {/* Flush Borderless Comparison Table */}
        <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
          <table className="w-full text-left border-collapse min-w-[520px]">
            <thead>
              <tr className="border-b border-zinc-950 text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-500">
                <th className="py-3 pr-4 w-[28%]">Capability</th>
                <th className="py-3 px-4 w-[38%] text-zinc-950">Soniclet by Kexora</th>
                <th className="py-3 pl-4 w-[34%]">Typical Music Players</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 text-sm">
              {SONICLET_COMPARISON_ROWS.map((row) => (
                <tr key={row.capability}>
                  <td className="py-3.5 pr-4 font-bold text-zinc-950 align-top">
                    {row.capability}
                  </td>
                  <td className="py-3.5 px-4 text-zinc-900 font-medium align-top leading-relaxed">
                    {row.soniclet}
                  </td>
                  <td className="py-3.5 pl-4 text-zinc-500 align-top leading-relaxed">
                    {row.typical}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. Concise FAQ Accordion (Synced 1:1 with FAQPage JSON-LD) */}
      <section
        id="faq"
        aria-labelledby="soniclet-faq-heading"
        className="scroll-mt-28 py-10 sm:py-12 space-y-6"
      >
        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">
            Frequently Asked Questions
          </div>
          <h2
            id="soniclet-faq-heading"
            className="text-2xl sm:text-[1.75rem] font-extrabold font-[Outfit] tracking-tight text-zinc-950"
          >
            Soniclet FAQ
          </h2>
        </div>

        <div className="divide-y divide-zinc-200 border-y border-zinc-200">
          {SONICLET_FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.question} className="py-0.5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer group focus-visible:rounded-full"
                >
                  <span className="text-sm sm:text-[15px] font-bold text-zinc-950 group-hover:text-zinc-600 transition-colors leading-snug">
                    {faq.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-zinc-950 border-zinc-950 text-white'
                        : 'bg-white border-zinc-300 text-zinc-700 group-hover:border-zinc-950'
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
                  <div className="pb-5 pr-10 text-sm sm:text-[15px] text-zinc-600 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </BlogArticleLayout>
  );
};

import React, { useState } from 'react';
import {
  SONICLET_ARTICLE_META,
  SONICLET_COMPARISON_ROWS,
  SONICLET_FAQS,
  SONICLET_FEATURE_SECTIONS,
  SONICLET_KEY_HIGHLIGHTS,
  SONICLET_PLAY_STORE_URL,
  SONICLET_QUICK_SPECS,
  SONICLET_WIDGET_SPECS,
} from '../../../data/sonicletNewsData';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronRight,
  Copy,
  Minus,
  Plus,
} from 'lucide-react';

interface SonicletNewsPageProps {
  onNavigatePath: (path: string) => void;
}

export const SonicletNewsPage: React.FC<SonicletNewsPageProps> = ({
  onNavigatePath,
}) => {
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetPath: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigatePath(targetPath);
  };

  const handleCopyLink = () => {
    if (typeof window === 'undefined' || !navigator.clipboard) return;
    navigator.clipboard.writeText('https://kexora.in/news/soniclet');
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <article className="bg-white text-zinc-950 min-h-screen pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 1. Breadcrumb & Clean Editorial Header */}
        <header className="pb-10 sm:pb-12 border-b border-zinc-200 space-y-6">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-zinc-500"
          >
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="hover:text-zinc-950 transition-colors"
            >
              Home
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
            <a
              href="/news"
              onClick={(e) => handleLinkClick(e, '/news')}
              className="hover:text-zinc-950 transition-colors"
            >
              News
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
            <span className="text-zinc-950 font-semibold">Soniclet</span>
          </nav>

          <div className="space-y-4">
            <div>
              <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-zinc-950 text-white text-xs font-bold tracking-tight">
                {SONICLET_ARTICLE_META.badge}
              </span>
            </div>

            <h1
              className="text-3xl sm:text-5xl font-extrabold font-[Outfit] tracking-tight text-zinc-950 leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              {SONICLET_ARTICLE_META.title}
            </h1>

            <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-3xl">
              {SONICLET_ARTICLE_META.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-zinc-500">
              <time
                dateTime={SONICLET_ARTICLE_META.datePublished}
                className="tabular-nums font-medium text-zinc-700"
              >
                {SONICLET_ARTICLE_META.displayDate}
              </time>
              <span aria-hidden="true" className="text-zinc-300">
                ·
              </span>
              <span>{SONICLET_ARTICLE_META.readTime}</span>
              <span aria-hidden="true" className="text-zinc-300">
                ·
              </span>
              <span className="font-medium text-zinc-900">
                {SONICLET_ARTICLE_META.author}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={SONICLET_PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-950 text-white hover:bg-zinc-800 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0"
              >
                <span>Download on Google Play</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white text-zinc-900 border border-zinc-300 hover:border-zinc-950 hover:bg-zinc-50 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-zinc-950" />
                    <span>Link Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-zinc-500" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </header>

        {/* 2. Quick Overview / Key Highlights (Left-Accent Editorial Summary, Zero 4-Sided Box) */}
        <section
          aria-labelledby="soniclet-highlights-heading"
          className="py-10 sm:py-12 border-b border-zinc-200"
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

        {/* 3. Complete Soniclet Features Breakdown (6 Clean Hairline-Divided Sections) */}
        <div className="divide-y divide-zinc-200 border-b border-zinc-200">
          {SONICLET_FEATURE_SECTIONS.map((section) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`heading-${section.id}`}
              className="py-10 sm:py-12 space-y-6"
            >
              <div className="space-y-3">
                <div className="text-xs font-mono font-bold uppercase tracking-[0.16em] text-zinc-400 tabular-nums">
                  {section.index}
                </div>
                <h2
                  id={`heading-${section.id}`}
                  className="text-2xl sm:text-3xl font-extrabold font-[Outfit] tracking-tight text-zinc-950 leading-tight"
                >
                  {section.title}
                </h2>
                <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-3xl">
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
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="font-bold text-sm sm:text-[15px] text-zinc-950">
                          {widget.name}
                        </span>
                        <span className="text-xs font-mono text-zinc-500 tabular-nums">
                          {widget.gridSize}
                        </span>
                      </div>
                      <p className="text-sm text-zinc-600 leading-relaxed sm:text-right max-w-xl">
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
                      className="py-4 grid grid-cols-1 md:grid-cols-12 gap-1.5 md:gap-6"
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

        {/* 4. Clean Borderless Quick Specs & Comparison Table */}
        <section
          id="specs-and-comparison"
          aria-labelledby="soniclet-specs-heading"
          className="py-12 sm:py-14 border-b border-zinc-200 space-y-10"
        >
          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">
              Technical Summary
            </div>
            <h2
              id="soniclet-specs-heading"
              className="text-2xl sm:text-3xl font-extrabold font-[Outfit] tracking-tight text-zinc-950"
            >
              Quick Specs &amp; Comparison
            </h2>
          </div>

          {/* Flush Quick Specs */}
          <dl className="divide-y divide-zinc-200 border-y border-zinc-200">
            {SONICLET_QUICK_SPECS.map((spec) => (
              <div
                key={spec.label}
                className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-6 text-sm"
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
            <table className="w-full text-left border-collapse min-w-[560px]">
              <thead>
                <tr className="border-b border-zinc-950 text-xs font-bold uppercase tracking-[0.12em] text-zinc-500">
                  <th className="py-3.5 pr-4 w-[28%]">Capability</th>
                  <th className="py-3.5 px-4 w-[38%] text-zinc-950">
                    Soniclet by Kexora
                  </th>
                  <th className="py-3.5 pl-4 w-[34%]">Typical Music Players</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 text-sm">
                {SONICLET_COMPARISON_ROWS.map((row) => (
                  <tr key={row.capability}>
                    <td className="py-4 pr-4 font-bold text-zinc-950 align-top">
                      {row.capability}
                    </td>
                    <td className="py-4 px-4 text-zinc-900 font-medium align-top leading-relaxed">
                      {row.soniclet}
                    </td>
                    <td className="py-4 pl-4 text-zinc-500 align-top leading-relaxed">
                      {row.typical}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 5. Concise FAQ Accordion (Synced 1:1 with FAQPage JSON-LD) */}
        <section
          id="faq"
          aria-labelledby="soniclet-faq-heading"
          className="py-12 sm:py-14 border-b border-zinc-200 space-y-6"
        >
          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">
              Frequently Asked Questions
            </div>
            <h2
              id="soniclet-faq-heading"
              className="text-2xl sm:text-3xl font-extrabold font-[Outfit] tracking-tight text-zinc-950"
            >
              Soniclet FAQ
            </h2>
          </div>

          <div className="divide-y divide-zinc-200 border-y border-zinc-200">
            {SONICLET_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer group focus-visible:rounded-full"
                  >
                    <span className="text-sm sm:text-base font-bold text-zinc-950 group-hover:text-zinc-600 transition-colors leading-snug">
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

        {/* 6. Bottom Play Store Download CTA & Back to News */}
        <footer className="pt-12 sm:pt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-xl sm:text-2xl font-extrabold font-[Outfit] tracking-tight text-zinc-950">
              Experience pure offline Android audio with Soniclet.
            </h2>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Free on Google Play with zero ads, zero tracking, and 32-bit Hi-Res playback.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={SONICLET_PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-zinc-950 text-white hover:bg-zinc-800 text-sm font-bold transition-colors whitespace-nowrap shrink-0"
            >
              <span>Download on Google Play</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href="/news"
              onClick={(e) => handleLinkClick(e, '/news')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-zinc-950 border border-zinc-300 hover:border-zinc-950 hover:bg-zinc-50 text-sm font-bold transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to News</span>
            </a>
          </div>
        </footer>
      </div>
    </article>
  );
};

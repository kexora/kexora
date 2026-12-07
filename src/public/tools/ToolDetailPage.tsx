import React from 'react';
import { ActiveTab } from '../../types';
import { getToolBySlug, KEXORA_TOOLS_CATALOG } from '../../data/toolsData';
import { BlurKex } from '../universal';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';

interface ToolDetailPageProps {
  slug: string;
  onNavigatePage: (page: ActiveTab) => void;
  onNavigateTool: (slug: string) => void;
  onNavigatePath?: (path: string) => void;
  openContactModal: (serviceName?: string, details?: string) => void;
}

export const ToolDetailPage: React.FC<ToolDetailPageProps> = ({
  slug,
  onNavigatePage,
  onNavigateTool,
  openContactModal,
}) => {
  const tool = getToolBySlug(slug);

  if (!tool) {
    return (
      <div
        className="min-h-[70vh] bg-white text-slate-900 pt-32 pb-24"
        data-accent-focus="indigo"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-[11px] font-bold uppercase tracking-[0.16em] text-indigo-700">
            <span>Kexora Tools Lab</span>
          </div>
          <h1
            className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 font-[Outfit] leading-[1.1]"
            style={{ textWrap: 'balance' }}
          >
            This tool is not currently published.
          </h1>
          <p className="text-base text-slate-600 max-w-xl leading-relaxed">
            Explore our Tools Lab to see active releases or suggest a utility
            you would like our engineering team to build next.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigatePage('tools')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Our Tools</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const otherTools = KEXORA_TOOLS_CATALOG.filter((t) => t.slug !== tool.slug);

  return (
    <div className="bg-white text-slate-900" data-accent-focus="indigo">
      {/* Executive Light Header */}
      <section className="pt-28 sm:pt-36 pb-14 sm:pb-16 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlurKex direction="up" blurPx={10}>
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500 mb-6"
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
              <a
                href="/our-tools"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePage('tools');
                }}
                className="hover:text-slate-900 rounded-full transition-colors"
              >
                Our Tools
              </a>
              <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
              <span className="text-slate-900">{tool.shortTitle}</span>
            </nav>

            <div className="max-w-4xl space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-[11px] font-bold uppercase tracking-[0.16em] text-indigo-700">
                <span>
                  {tool.index} · {tool.category}
                </span>
              </div>

              <h1
                className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 font-[Outfit] leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                {tool.title}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {tool.longDesc}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{tool.privacyNote}</span>
                </span>
              </div>
            </div>

            {tool.metrics.length > 0 && (
              <div className="mt-12 pt-8 border-t border-slate-200/80 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                {tool.metrics.map((metric) => (
                  <div key={metric.label} className="space-y-1">
                    <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                      {metric.label}
                    </div>
                    <div className="text-sm sm:text-base font-extrabold text-slate-900 font-[Outfit] tabular-nums">
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </BlurKex>
        </div>
      </section>

      {/* Active Tool Workspace */}
      {tool.renderWorkspace && (
        <section className="py-12 sm:py-16 bg-[#F8FAFC] border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {tool.renderWorkspace()}
          </div>
        </section>
      )}

      {/* How to Use & Best Practices */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-5">
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-indigo-700">
              Quick Guide
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-[Outfit]">
              How to Use {tool.shortTitle}
            </h2>
            <ol className="divide-y divide-slate-200/80 border-y border-slate-200/80">
              {tool.howToUse.map((step, idx) => (
                <li
                  key={step}
                  className="py-4 flex items-start gap-4 text-sm text-slate-700"
                >
                  <span className="font-mono text-xs font-bold text-indigo-700 mt-0.5 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-indigo-700">
              Engineering Tips
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-[Outfit]">
              Best Practices &amp; Notes
            </h2>
            <ul className="divide-y divide-slate-200/80 border-y border-slate-200/80">
              {tool.seoTips.map((tip) => (
                <li
                  key={tip}
                  className="py-4 flex items-start gap-3 text-sm text-slate-700"
                >
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Other Tools & Custom CTA */}
      <section className="py-16 sm:py-24 pb-24 sm:pb-28 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {otherTools.length > 0 && (
            <div className="space-y-6">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-indigo-700">
                More from Kexora Tools Lab
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {otherTools.map((other) => (
                  <button
                    key={other.slug}
                    type="button"
                    onClick={() => onNavigateTool(other.slug)}
                    className="group text-left pt-6 border-t border-slate-300/90 hover:border-slate-900 transition-colors space-y-2 cursor-pointer"
                  >
                    <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">
                      {other.category}
                    </div>
                    <div className="text-lg font-extrabold text-slate-900 font-[Outfit] flex items-center justify-between gap-2">
                      <span>{other.shortTitle}</span>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-slate-900 transition-colors" />
                    </div>
                    <p className="text-xs text-slate-600 line-clamp-2">
                      {other.shortDesc}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="pt-8 border-t border-slate-300/90 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1">
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-[Outfit]">
                Need a Custom Version for Your Team?
              </h3>
              <p className="text-sm text-slate-600">
                We build private browser tools, internal dashboards, and custom
                web apps tailored to your workflow.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                openContactModal(
                  `Custom Tool — ${tool.shortTitle}`,
                  `I would like a customized version of ${tool.shortTitle} for my team.`
                )
              }
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition-colors shrink-0 cursor-pointer"
            >
              <span>Request Custom Build</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

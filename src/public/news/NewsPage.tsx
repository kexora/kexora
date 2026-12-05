import React from 'react';
import { ActiveTab } from '../../types';
import { BlurKex } from '../universal';
import { PUBLISHED_NEWS_POSTS } from '../../data/sonicletNewsData';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

interface NewsPageProps {
  openContactModal: (serviceName?: string, details?: string) => void;
  onNavigatePage: (page: ActiveTab) => void;
  onNavigatePath: (path: string) => void;
}

export const NewsPage: React.FC<NewsPageProps> = ({ onNavigatePath }) => {
  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetPath: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigatePath(targetPath);
  };

  return (
    <div className="bg-white text-zinc-950 min-h-screen">
      {/* 1. Open Editorial Newsroom Header */}
      <section
        data-dark-surface="true"
        className="relative pt-28 pb-12 sm:pt-32 sm:pb-16 bg-[#0A0B0D] text-[#F5F7FA] border-b border-white/10"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <BlurKex
            trigger="mount"
            direction="up"
            delay={0.05}
            blurPx={14}
            className="space-y-3"
          >
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9CA3AF]">
              Kexora Newsroom · Official Releases
            </div>
            <h1
              className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F5F7FA] font-[Outfit] leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              News &amp; Product Releases
            </h1>
            <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed max-w-2xl">
              Published product launches and official announcements directly from Team Kexora.
            </p>
          </BlurKex>
        </div>
      </section>

      {/* 2. Box-Free Single-Column Editorial Blog List */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white text-zinc-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="pb-4 border-b border-zinc-200 flex items-center justify-between gap-4">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
              Published Posts
            </span>
            <span className="text-xs font-medium text-zinc-500 tabular-nums">
              {PUBLISHED_NEWS_POSTS.length}{' '}
              {PUBLISHED_NEWS_POSTS.length === 1 ? 'post' : 'posts'}
            </span>
          </div>

          <div className="divide-y divide-zinc-200 border-b border-zinc-200">
            {PUBLISHED_NEWS_POSTS.map((post, idx) => (
              <BlurKex
                key={post.id}
                direction="up"
                staggerIndex={idx}
                blurPx={8}
              >
                <article className="py-9 sm:py-11 space-y-4">
                  {/* Meta Row: Pill Badge + Publish Date + Reading Time + Author */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-zinc-500">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold bg-zinc-950 text-white whitespace-nowrap shrink-0">
                      {post.badge}
                    </span>
                    <time dateTime={post.datePublished} className="tabular-nums">
                      {post.displayDate}
                    </time>
                    <span aria-hidden="true" className="text-zinc-300">
                      ·
                    </span>
                    <span>{post.readTime}</span>
                    <span aria-hidden="true" className="text-zinc-300">
                      ·
                    </span>
                    <span className="font-medium text-zinc-700">{post.author}</span>
                  </div>

                  {/* Clickable H2 Title */}
                  <h2 className="text-2xl sm:text-[1.85rem] font-extrabold font-[Outfit] tracking-tight leading-[1.2] text-zinc-950">
                    <a
                      href={post.path}
                      onClick={(e) => handleLinkClick(e, post.path)}
                      className="hover:text-zinc-600 transition-colors focus-visible:rounded-full"
                    >
                      {post.title}
                    </a>
                  </h2>

                  {/* Short 2-Line Editorial Summary */}
                  <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-3xl line-clamp-2">
                    {post.summary}
                  </p>

                  {/* Two Sleek Pill Action Links */}
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <a
                      href={post.path}
                      onClick={(e) => handleLinkClick(e, post.path)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-950 text-white hover:bg-zinc-800 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Read Full Post</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>

                    {post.externalCtaUrl && post.externalCtaLabel && (
                      <a
                        href={post.externalCtaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-zinc-950 border border-zinc-300 hover:border-zinc-950 hover:bg-zinc-50 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>{post.externalCtaLabel}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </article>
              </BlurKex>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

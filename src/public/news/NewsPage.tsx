import React from 'react';
import { ActiveTab } from '../../types';
import { BlurKex } from '../universal';
import { PUBLISHED_BLOG_POSTS } from '../../data/sonicletNewsData';
import { BlogPostRow } from './BlogPostRow';

interface NewsPageProps {
  openContactModal: (serviceName?: string, details?: string) => void;
  onNavigatePage: (page: ActiveTab) => void;
  onNavigatePath: (path: string) => void;
}

export const NewsPage: React.FC<NewsPageProps> = ({ onNavigatePath }) => {
  return (
    <div className="bg-white text-zinc-950 min-h-screen">
      {/* 1. Open Editorial Newsroom Header — Balanced Above-the-Fold Rhythm */}
      <section
        data-dark-surface="true"
        className="relative pt-24 pb-10 sm:pt-28 sm:pb-12 bg-[#0A0B0D] text-[#F5F7FA] border-b border-white/10"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlurKex
            trigger="mount"
            direction="up"
            delay={0.04}
            blurPx={12}
            className="space-y-3"
          >
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9CA3AF]">
              Kexora Newsroom · Official Releases
            </div>
            <h1
              className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F5F7FA] font-[Outfit] leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              News, Launches &amp; Guides
            </h1>
            <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed max-w-2xl">
              Published product launches, release notes, and engineering guides directly from Team Kexora.
            </p>
          </BlurKex>
        </div>
      </section>

      {/* 2. Box-Free Single-Column Editorial Blog List */}
      <section className="py-10 sm:py-14 bg-white text-zinc-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="pb-3.5 border-b border-zinc-200 flex items-center justify-between gap-4">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
              Published Posts
            </span>
            <span className="text-xs font-medium text-zinc-500 tabular-nums">
              {PUBLISHED_BLOG_POSTS.length}{' '}
              {PUBLISHED_BLOG_POSTS.length === 1 ? 'post' : 'posts'}
            </span>
          </div>

          <div className="divide-y divide-zinc-200 border-b border-zinc-200">
            {PUBLISHED_BLOG_POSTS.map((post, idx) => (
              <BlurKex
                key={post.id}
                direction="up"
                staggerIndex={idx}
                blurPx={6}
              >
                <BlogPostRow
                  post={post}
                  onNavigatePath={onNavigatePath}
                  headingLevel="h2"
                  layout="horizontal"
                />
              </BlurKex>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

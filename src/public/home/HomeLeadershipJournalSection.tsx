import React from 'react';
import { motion } from 'motion/react';
import { ActiveTab } from '../../types';
import {
  KEXORA_THEME,
  ProtectedImage,
  KEXORA_MEDIA_VAULT,
  BlurKex,
} from '../universal';
import { KEXORA_COMPANY_INFO } from '../../data/agencyData';
import { PUBLISHED_BLOG_POSTS } from '../../data/sonicletNewsData';
import { BlogPostRow } from '../news/BlogPostRow';
import { ArrowRight } from 'lucide-react';

interface HomeLeadershipJournalSectionProps {
  openContactModal: (serviceName?: string, details?: string) => void;
  onNavigatePage: (page: ActiveTab) => void;
  onNavigatePath?: (path: string) => void;
}

export const HomeLeadershipJournalSection: React.FC<HomeLeadershipJournalSectionProps> = ({
  onNavigatePage,
  onNavigatePath,
}) => {
  const latestPosts = PUBLISHED_BLOG_POSTS.slice(0, 3);

  const leaders = [
    {
      name: KEXORA_COMPANY_INFO.founder.name,
      role: KEXORA_COMPANY_INFO.founder.role,
      image: KEXORA_MEDIA_VAULT.RAJAN_KX,
    },
    {
      name: KEXORA_COMPANY_INFO.cto.name,
      role: KEXORA_COMPANY_INFO.cto.role,
      image: KEXORA_MEDIA_VAULT.ADITYA_CTO,
    },
  ];

  const handleNavigateTarget = (targetPath: string) => {
    if (onNavigatePath) {
      onNavigatePath(targetPath);
    } else {
      onNavigatePage('news');
    }
  };

  const handleViewAllNewsClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    handleNavigateTarget('/news');
  };

  const handleMeetStudioClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigatePage('about');
  };

  return (
    <section
      id="home-leadership-journal"
      aria-label="Latest from Kexora News and Studio Leadership"
      data-accent-focus="indigo"
      className="py-20 sm:py-28 bg-white border-b border-slate-200/80"
    >
      <div className={KEXORA_THEME.classes.container}>
        {/* Top Full-Width Block: Latest From Kexora News (Synced to PUBLISHED_BLOG_POSTS) */}
        <div className="space-y-7">
          <BlurKex
            direction="up"
            blurPx={10}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-5"
          >
            <div className="max-w-2xl space-y-3.5">
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
                <span className="text-indigo-700 font-mono">05</span>
                <span aria-hidden="true" className="mx-2 text-slate-300">
                  /
                </span>
                <span>Newsroom &amp; Studio Leadership</span>
              </div>
              <h2
                className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-slate-900 font-[Outfit] leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                Latest from Kexora News
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                Product launches, Android releases, and engineering dispatches straight from our team.
              </p>
            </div>

            <a
              href="/news"
              onClick={handleViewAllNewsClick}
              className="px-5 py-2.5 text-xs sm:text-sm font-bold text-slate-900 bg-white hover:bg-slate-900 hover:text-white border border-slate-200 hover:border-slate-900 rounded-full transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <span>View All News</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </BlurKex>

          {/* Hairline-Divided Dynamic News List */}
          <div className="border-y border-slate-200/80 divide-y divide-slate-200/80">
            {latestPosts.map((post, idx) => (
              <BlurKex
                key={post.id}
                direction="up"
                staggerIndex={idx}
                blurPx={8}
              >
                <BlogPostRow
                  post={post}
                  onNavigatePath={handleNavigateTarget}
                  headingLevel="h3"
                  layout="horizontal"
                />
              </BlurKex>
            ))}
          </div>
        </div>

        {/* Compact, Refined Studio Leadership Strip */}
        <BlurKex
          direction="up"
          delay={0.05}
          blurPx={10}
          className="mt-10 sm:mt-12 pt-8 sm:pt-10 flex flex-col lg:flex-row lg:items-center justify-between gap-7"
        >
          <div className="flex flex-col md:flex-row md:items-center gap-6 sm:gap-8 min-w-0">
            <div className="space-y-1 max-w-xs shrink-0">
              <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">
                Founder-Led Engineering
              </div>
              <p className="text-sm font-medium text-slate-700 leading-snug">
                Work directly with our CEO &amp; CTO — zero middlemen or account handoffs.
              </p>
            </div>

            <div className="hidden md:block w-px h-12 bg-slate-200 shrink-0" aria-hidden="true" />

            <div className="flex flex-wrap items-center gap-5 sm:gap-7">
              {leaders.map((leader) => (
                <div key={leader.name} className="flex items-center gap-3.5">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden ring-1 ring-slate-200 bg-slate-900 shrink-0">
                    <ProtectedImage
                      src={leader.image}
                      alt={leader.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm sm:text-base font-bold text-slate-900 font-[Outfit] leading-tight">
                      {leader.name}
                    </div>
                    <div className="text-xs font-medium text-slate-500 mt-0.5">
                      {leader.role}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <motion.a
            whileHover={{ y: -1.5 }}
            whileTap={{ scale: 0.98 }}
            href="/about-us"
            onClick={handleMeetStudioClick}
            className="px-6 py-3 text-xs sm:text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-full transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
          >
            <span>Meet the Studio</span>
            <ArrowRight className="w-4 h-4" />
          </motion.a>
        </BlurKex>
      </div>
    </section>
  );
};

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
import { PUBLISHED_NEWS_POSTS } from '../../data/sonicletNewsData';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';

interface HomeLeadershipJournalSectionProps {
  openContactModal: (serviceName?: string, details?: string) => void;
  onNavigatePage: (page: ActiveTab) => void;
  onNavigatePath?: (path: string) => void;
}

export const HomeLeadershipJournalSection: React.FC<HomeLeadershipJournalSectionProps> = ({
  onNavigatePage,
  onNavigatePath,
}) => {
  const leaders = [
    {
      name: KEXORA_COMPANY_INFO.founder.name,
      role: KEXORA_COMPANY_INFO.founder.role,
      bio: KEXORA_COMPANY_INFO.founder.bio,
      image: KEXORA_MEDIA_VAULT.RAJAN_KX,
      badge: 'Founder & CEO',
    },
    {
      name: KEXORA_COMPANY_INFO.cto.name,
      role: KEXORA_COMPANY_INFO.cto.role,
      bio: KEXORA_COMPANY_INFO.cto.bio,
      image: KEXORA_MEDIA_VAULT.ADITYA_CTO,
      badge: 'Co-Founder & CTO',
    },
  ];

  const handleOpenPost = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetPath: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (onNavigatePath) {
      onNavigatePath(targetPath);
    } else {
      onNavigatePage('news');
    }
  };

  return (
    <section
      id="home-leadership-journal"
      aria-label="Kexora Leadership and Studio Releases"
      className="py-20 sm:py-28 bg-[#F7F7F9] border-b border-zinc-200/80"
    >
      <div className={KEXORA_THEME.classes.container}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column (6 cols): Leadership Portraits + Open HQ Strip */}
          <div className="lg:col-span-6 space-y-6">
            <BlurKex direction="up" blurPx={10} className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-white border border-zinc-200/90 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-zinc-700">
                <span>05</span>
                <span aria-hidden="true" className="text-zinc-400">
                  ·
                </span>
                <span>Studio Leadership</span>
              </div>
              <h2
                className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950 font-[Outfit] leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                Built by Engineers Obsessed With Speed &amp; Craft
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                Led by <strong className="text-zinc-950">Rajan Singh</strong> and{' '}
                <strong className="text-zinc-950">Aditya Singh</strong>, Kexora delivers
                enterprise-grade web, mobile app, game, and AI-SEO engineering directly to
                founders worldwide.
              </p>
            </BlurKex>

            {/* Founder & CTO Portraits — Open Editorial Layout */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              {leaders.map((leader, idx) => (
                <BlurKex
                  key={leader.name}
                  direction="up"
                  staggerIndex={idx + 1}
                  blurPx={10}
                  className="h-full"
                >
                  <article className="group h-full flex flex-col gap-4">
                    <div className="aspect-[4/3] rounded-3xl bg-zinc-900 relative overflow-hidden">
                      <ProtectedImage
                        src={leader.image}
                        alt={leader.name}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/85 via-zinc-950/15 to-transparent" />
                      <span className="absolute top-3.5 left-3.5 inline-flex items-center rounded-full bg-zinc-950/75 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] font-bold text-white">
                        {leader.badge}
                      </span>
                      <div className="absolute bottom-3.5 left-4 right-4 text-white">
                        <div className="text-lg font-extrabold font-[Outfit] leading-tight">
                          {leader.name}
                        </div>
                        <div className="text-xs text-zinc-300 font-medium mt-0.5">
                          {leader.role}
                        </div>
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed flex-1">
                      {leader.bio}
                    </p>
                  </article>
                </BlurKex>
              ))}
            </div>

            {/* Open Hairline-Divided Studio Story Strip */}
            <BlurKex direction="up" staggerIndex={3} blurPx={10}>
              <div className="py-4 border-y border-zinc-200/90 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-10 h-10 rounded-full bg-zinc-950 text-white flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div className="text-xs sm:text-sm font-semibold text-zinc-800 leading-snug">
                    Global Remote Engineering · Serving India &amp; Worldwide Clients
                  </div>
                </div>
                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onNavigatePage('about')}
                  className="px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white bg-zinc-950 hover:bg-zinc-800 rounded-full transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Full Studio Story</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </motion.button>
              </div>
            </BlurKex>
          </div>

          {/* Right Column (6 cols): Latest Published Studio Releases */}
          <div className="lg:col-span-6 space-y-6">
            <BlurKex
              direction="up"
              blurPx={10}
              className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full bg-white border border-zinc-200/90 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-zinc-700">
                  <span>News &amp; Releases</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 font-[Outfit] leading-tight">
                  Latest Studio Release
                </h3>
              </div>
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigatePage('news')}
                className="px-5 py-2.5 text-xs sm:text-sm font-extrabold text-zinc-950 bg-white border border-zinc-300/90 hover:border-zinc-950 hover:bg-zinc-950 hover:text-white rounded-full transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
              >
                <span>All News</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.button>
            </BlurKex>

            <div className="border-y border-zinc-200/90 divide-y divide-zinc-200/90">
              {PUBLISHED_NEWS_POSTS.map((post, idx) => (
                <BlurKex
                  key={post.id}
                  direction="up"
                  staggerIndex={idx + 1}
                  blurPx={10}
                >
                  <article className="py-7 space-y-4">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2 text-xs text-zinc-500">
                      <span className="inline-flex items-center rounded-full bg-zinc-950 px-3 py-1 text-[11px] font-bold text-white">
                        {post.badge}
                      </span>
                      <span className="tabular-nums">{post.displayDate}</span>
                      <span aria-hidden="true" className="text-zinc-300">
                        ·
                      </span>
                      <span>{post.readTime}</span>
                      <span aria-hidden="true" className="text-zinc-300">
                        ·
                      </span>
                      <span className="font-medium text-zinc-700">{post.author}</span>
                    </div>

                    <h4 className="text-xl sm:text-2xl font-extrabold text-zinc-950 font-[Outfit] leading-snug">
                      <a
                        href={post.path}
                        onClick={(e) => handleOpenPost(e, post.path)}
                        className="hover:text-zinc-600 transition-colors"
                      >
                        {post.title}
                      </a>
                    </h4>

                    <p className="text-sm text-zinc-600 leading-relaxed">
                      {post.summary}
                    </p>

                    <div className="pt-1 flex flex-wrap items-center gap-3">
                      <a
                        href={post.path}
                        onClick={(e) => handleOpenPost(e, post.path)}
                        className="px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white bg-zinc-950 hover:bg-zinc-800 rounded-full transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                      >
                        <span>Read Full Post</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>

                      {post.externalCtaUrl && post.externalCtaLabel && (
                        <a
                          href={post.externalCtaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-5 py-2.5 text-xs sm:text-sm font-extrabold text-zinc-950 bg-white border border-zinc-300 hover:border-zinc-950 rounded-full transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                        >
                          <span>{post.externalCtaLabel}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </article>
                </BlurKex>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArticleSnapshotFact,
  ArticleTocItem,
  KEXORA_AUTHOR_BIO_LINKS,
} from '../../data/sonicletNewsData';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  List,
  Mail,
  Share2,
} from 'lucide-react';

export interface ArticleCtaConfig {
  label: string;
  compactLabel?: string;
  bottomLabel?: string;
  url: string;
}

export interface BlogArticleLayoutProps {
  breadcrumbLabel: string;
  category: string;
  statusLabel?: string;
  title: string;
  subtitle: string;
  canonicalUrl: string;
  displayDate: string;
  datePublished: string;
  readTime: string;
  author: string;
  authorRole?: string;
  authorInitials?: string;
  authorBio?: string;
  primaryCta?: ArticleCtaConfig;
  tocItems: ArticleTocItem[];
  snapshotTitle?: string;
  snapshotFacts?: ArticleSnapshotFact[];
  onNavigatePath: (path: string) => void;
  children: React.ReactNode;
}

/* Crisp monochrome brand vector icons for social sharing */
const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M12.03 2C6.51 2 2.02 6.49 2.02 12c0 1.77.46 3.5 1.34 5.02L2 22l5.12-1.34A9.96 9.96 0 0 0 12.03 22c5.52 0 10-4.49 10-10S17.55 2 12.03 2Zm5.84 14.13c-.25.7-1.44 1.33-1.99 1.41-.51.08-1.15.11-1.86-.11-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.3-5.07-4.5-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.84 2.06.92 2.21.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.07.17-.2.74-.87.94-1.17.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.07.12.07.72-.18 1.41Z" />
  </svg>
);

const XIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
  </svg>
);

const LinkedInIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5A1.97 1.97 0 1 0 5.28 7.44 1.97 1.97 0 0 0 5.25 3.5ZM20.44 13.02c0-3.44-1.84-5.04-4.29-5.04-1.98 0-2.86 1.09-3.36 1.85V8.5H9.42c.04.95 0 11 0 11h3.37v-6.14c0-.33.02-.66.12-.89.26-.66.86-1.34 1.87-1.34 1.32 0 1.85 1 1.85 2.48V19.5H20V13.02h.44Z" />
  </svg>
);

const FacebookIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M13.5 21.5v-8.3h2.8l.42-3.25H13.5V7.88c0-.94.26-1.58 1.61-1.58h1.72V3.39c-.3-.04-1.32-.13-2.5-.13-2.48 0-4.18 1.51-4.18 4.29v2.4H7.35v3.25h2.8v8.3h3.35Z" />
  </svg>
);

const TelegramIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M21.48 4.28a1.25 1.25 0 0 0-1.3-.18L3.25 10.74a1.25 1.25 0 0 0 .08 2.34l4.15 1.35 1.6 4.97a1 1 0 0 0 1.66.41l2.33-2.26 4.1 3a1.25 1.25 0 0 0 1.96-.74l2.74-14.2a1.25 1.25 0 0 0-.39-1.33ZM9.62 14.13l8.03-6.18-6.4 7.6-.3 2.57-1.14-3.53-.19-.46Z" />
  </svg>
);

export const BlogArticleLayout: React.FC<BlogArticleLayoutProps> = ({
  breadcrumbLabel,
  category,
  statusLabel,
  title,
  subtitle,
  canonicalUrl,
  displayDate,
  datePublished,
  readTime,
  author,
  authorRole = 'Product & Engineering',
  authorInitials = 'KX',
  authorBio = 'Team Kexora designs and engineers fast, privacy-first web platforms, offline-first Android apps, and digital products built for longevity.',
  primaryCta,
  tocItems,
  snapshotTitle = 'Quick App Snapshot',
  snapshotFacts,
  onNavigatePath,
  children,
}) => {
  const articleRef = useRef<HTMLElement | null>(null);
  const [readProgress, setReadProgress] = useState<number>(0);
  const [activeTocId, setActiveTocId] = useState<string>(tocItems[0]?.id ?? '');
  const [mobileTocOpen, setMobileTocOpen] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [supportsNativeShare, setSupportsNativeShare] = useState<boolean>(false);

  // Detect Web Share API safely on client
  useEffect(() => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      setSupportsNativeShare(true);
    }
  }, []);

  // Top sticky reading progress bar driven by compositor transform
  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const el = articleRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const scrolled = Math.min(Math.max(0, -rect.top), totalScrollable);
      setReadProgress(scrolled / totalScrollable);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // IntersectionObserver active scroll-spy for Table of Contents
  useEffect(() => {
    if (typeof window === 'undefined' || tocItems.length === 0) return;

    const elements = tocItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibleSet = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleSet.add(entry.target.id);
          } else {
            visibleSet.delete(entry.target.id);
          }
        }
        if (visibleSet.size > 0) {
          // Pick the topmost visible TOC section in document order
          const firstVisible = tocItems.find((item) => visibleSet.has(item.id));
          if (firstVisible) {
            setActiveTocId(firstVisible.id);
          }
        }
      },
      {
        rootMargin: '-96px 0px -60% 0px',
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));

    // Also update on near-bottom scroll so the final section (FAQ) reliably highlights
    const onScrollFallback = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      if (scrollBottom >= document.documentElement.scrollHeight - 120) {
        setActiveTocId(tocItems[tocItems.length - 1].id);
      }
    };
    window.addEventListener('scroll', onScrollFallback, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollFallback);
    };
  }, [tocItems]);

  const shareLinks = useMemo(() => {
    const encodedUrl = encodeURIComponent(canonicalUrl);
    const encodedTitle = encodeURIComponent(title);
    const encodedWhatsApp = encodeURIComponent(`${title} — ${canonicalUrl}`);

    return [
      {
        id: 'whatsapp',
        label: 'WhatsApp',
        href: `https://wa.me/?text=${encodedWhatsApp}`,
        icon: WhatsAppIcon,
        quick: true,
      },
      {
        id: 'x',
        label: 'X',
        href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
        icon: XIcon,
        quick: true,
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
        icon: LinkedInIcon,
        quick: true,
      },
      {
        id: 'facebook',
        label: 'Facebook',
        href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
        icon: FacebookIcon,
        quick: false,
      },
      {
        id: 'telegram',
        label: 'Telegram',
        href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
        icon: TelegramIcon,
        quick: false,
      },
    ];
  }, [canonicalUrl, title]);

  const handleInternalLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetPath: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigatePath(targetPath);
  };

  const handleCopyLink = async () => {
    if (typeof window === 'undefined') return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(canonicalUrl);
      }
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Fallback silent catch if clipboard permission denied
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator === 'undefined' || typeof navigator.share !== 'function') return;
    try {
      await navigator.share({
        title,
        text: subtitle,
        url: canonicalUrl,
      });
    } catch {
      // Ignore user cancel
    }
  };

  const handleJumpToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    const target = document.getElementById(sectionId);
    if (target) {
      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
      setActiveTocId(sectionId);
      setMobileTocOpen(false);
    }
  };

  const activeTocLabel =
    tocItems.find((item) => item.id === activeTocId)?.label ??
    tocItems[0]?.label ??
    'Overview';

  return (
    <>
      {/* 1. Top Sticky Reading Progress Bar (2.5px, GPU scaleX) */}
      <div
        role="progressbar"
        aria-label="Article reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(readProgress * 100)}
        className="fixed top-0 left-0 right-0 z-[60] h-[2.5px] bg-zinc-200/70 pointer-events-none"
      >
        <div
          className="h-full w-full bg-zinc-950 origin-left will-change-transform transition-transform duration-75 ease-out"
          style={{ transform: `scaleX(${readProgress})` }}
        />
      </div>

      <article
        ref={articleRef}
        className="bg-white text-zinc-950 min-h-screen pt-24 pb-20 sm:pt-28 sm:pb-24"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* 2. Refined Full-Width Editorial Header */}
          <header className="pb-8 sm:pb-10 border-b border-zinc-200 space-y-6">
            {/* Breadcrumb with Pill Hover States */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1 text-xs font-medium text-zinc-500"
            >
              <a
                href="/"
                onClick={(e) => handleInternalLink(e, '/')}
                className="px-2.5 py-1 -ml-2.5 rounded-full hover:bg-zinc-100 hover:text-zinc-950 transition-colors"
              >
                Home
              </a>
              <ChevronRight className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
              <a
                href="/news"
                onClick={(e) => handleInternalLink(e, '/news')}
                className="px-2.5 py-1 rounded-full hover:bg-zinc-100 hover:text-zinc-950 transition-colors"
              >
                News
              </a>
              <ChevronRight className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
              <span className="px-2.5 py-1 text-zinc-950 font-semibold">
                {breadcrumbLabel}
              </span>
            </nav>

            {/* Category + Status Pills & H1 */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-zinc-950 text-white text-xs font-bold tracking-tight whitespace-nowrap">
                  {category}
                </span>
                {statusLabel && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-zinc-100 text-zinc-800 border border-zinc-200/80 text-xs font-semibold tracking-tight whitespace-nowrap">
                    {statusLabel}
                  </span>
                )}
              </div>

              <h1
                className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold font-[Outfit] tracking-tight text-zinc-950 leading-[1.09] max-w-4xl"
                style={{ textWrap: 'balance' }}
              >
                {title}
              </h1>

              <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-3xl">
                {subtitle}
              </p>
            </div>

            {/* Clean Hairline-Divided Author, Meta & Share Bar */}
            <div className="pt-6 border-t border-zinc-200 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              {/* Left: Circular Kexora Avatar Monogram + Author + Date + Read Time */}
              <div className="flex items-center gap-3.5 min-w-0">
                <div
                  aria-hidden="true"
                  className="w-10 h-10 rounded-full bg-[#0A0B0D] text-[#F5F7FA] flex items-center justify-center font-[Outfit] font-extrabold text-xs tracking-wider shrink-0 select-none"
                >
                  {authorInitials}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 text-sm font-bold text-zinc-950 leading-tight">
                    <span>{author}</span>
                    {authorRole && (
                      <>
                        <span aria-hidden="true" className="text-zinc-300 font-normal">
                          ·
                        </span>
                        <span className="text-xs font-medium text-zinc-500">
                          {authorRole}
                        </span>
                      </>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-2 text-xs text-zinc-500 mt-0.5">
                    <time dateTime={datePublished} className="tabular-nums font-medium text-zinc-600">
                      {displayDate}
                    </time>
                    <span aria-hidden="true" className="text-zinc-300">
                      ·
                    </span>
                    <span>{readTime}</span>
                  </div>
                </div>
              </div>

              {/* Right: Primary CTA Pill + Compact Social Share Pill Bar */}
              <div className="flex flex-wrap items-center gap-2.5">
                {primaryCta && (
                  <a
                    href={primaryCta.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-zinc-950 text-white hover:bg-zinc-800 text-xs sm:text-[13px] font-bold transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{primaryCta.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}

                <div
                  role="group"
                  aria-label="Share this article"
                  className="flex flex-wrap items-center gap-1.5"
                >
                  {shareLinks.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Share on ${item.label}`}
                        title={`Share on ${item.label}`}
                        className="w-9 h-9 rounded-full border border-zinc-200 bg-white text-zinc-700 hover:text-zinc-950 hover:border-zinc-950 hover:bg-zinc-50 inline-flex items-center justify-center transition-colors shrink-0"
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </a>
                    );
                  })}

                  <button
                    type="button"
                    onClick={handleCopyLink}
                    aria-label={copiedLink ? 'Link copied' : 'Copy article link'}
                    className="h-9 px-3.5 rounded-full border border-zinc-200 bg-white text-zinc-800 hover:text-zinc-950 hover:border-zinc-950 hover:bg-zinc-50 text-xs font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-zinc-950" aria-hidden="true" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-zinc-500" aria-hidden="true" />
                        <span>Copy Link</span>
                      </>
                    )}
                  </button>

                  {supportsNativeShare && (
                    <button
                      type="button"
                      onClick={handleNativeShare}
                      aria-label="Share using device menu"
                      title="Share"
                      className="w-9 h-9 rounded-full border border-zinc-200 bg-white text-zinc-700 hover:text-zinc-950 hover:border-zinc-950 hover:bg-zinc-50 inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                    >
                      <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </header>

          {/* Mobile Collapsible "On This Page" TOC (Hidden on lg+) */}
          {tocItems.length > 0 && (
            <div className="lg:hidden py-4 border-b border-zinc-200">
              <button
                type="button"
                aria-expanded={mobileTocOpen}
                onClick={() => setMobileTocOpen((v) => !v)}
                className="w-full py-2 px-3.5 rounded-full bg-zinc-50 hover:bg-zinc-100 border border-zinc-200/90 flex items-center justify-between gap-3 text-xs font-bold text-zinc-900 transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-2 min-w-0">
                  <List className="w-3.5 h-3.5 text-zinc-500 shrink-0" aria-hidden="true" />
                  <span className="text-zinc-500 font-semibold shrink-0">On this page:</span>
                  <span className="truncate text-zinc-950">{activeTocLabel}</span>
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-zinc-500 shrink-0 transition-transform duration-150 ${
                    mobileTocOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {mobileTocOpen && (
                <nav
                  aria-label="Table of contents"
                  className="mt-3 pl-3 border-l border-zinc-200 space-y-1"
                >
                  {tocItems.map((item) => {
                    const isActive = activeTocId === item.id;
                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={(e) => handleJumpToSection(e, item.id)}
                        className={`block -ml-[1px] pl-3 py-1.5 text-xs transition-colors border-l-2 ${
                          isActive
                            ? 'border-zinc-950 text-zinc-950 font-bold'
                            : 'border-transparent text-zinc-600 hover:text-zinc-950'
                        }`}
                      >
                        {item.label}
                      </a>
                    );
                  })}
                </nav>
              )}
            </div>
          )}

          {/* 3. Professional 2-Column Editorial Grid (~70% Main / ~30% Sticky Sidebar) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
            {/* Main Editorial Column */}
            <div className="lg:col-span-8 min-w-0">
              {children}

              {/* Bottom Social Share & Engagement Strip */}
              <section
                aria-label="Share this article"
                className="py-8 sm:py-10 border-t border-zinc-200 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">
                    Share this article
                  </h2>
                  <span className="text-xs font-mono text-zinc-400 truncate">
                    {canonicalUrl}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {shareLinks.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-200 bg-white text-zinc-800 hover:text-zinc-950 hover:border-zinc-950 hover:bg-zinc-50 text-xs font-bold transition-colors whitespace-nowrap shrink-0"
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{item.label}</span>
                      </a>
                    );
                  })}

                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-200 bg-white text-zinc-800 hover:text-zinc-950 hover:border-zinc-950 hover:bg-zinc-50 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-zinc-950" aria-hidden="true" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-zinc-500" aria-hidden="true" />
                        <span>Copy Link</span>
                      </>
                    )}
                  </button>

                  {supportsNativeShare && (
                    <button
                      type="button"
                      onClick={handleNativeShare}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-200 bg-white text-zinc-800 hover:text-zinc-950 hover:border-zinc-950 hover:bg-zinc-50 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Share2 className="w-3.5 h-3.5 text-zinc-500" aria-hidden="true" />
                      <span>Share</span>
                    </button>
                  )}
                </div>
              </section>

              {/* Professional Author & Brand Bio Strip (Box-Free, Hairline-Divided) */}
              <section
                aria-label="About the author"
                className="py-8 sm:py-10 border-t border-zinc-200"
              >
                <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-5">
                  <div
                    aria-hidden="true"
                    className="w-12 h-12 rounded-full bg-[#0A0B0D] text-[#F5F7FA] flex items-center justify-center font-[Outfit] font-extrabold text-sm tracking-wider shrink-0 select-none"
                  >
                    {authorInitials}
                  </div>
                  <div className="space-y-3 min-w-0 flex-1">
                    <div>
                      <div className="text-xs font-bold uppercase tracking-[0.14em] text-zinc-500">
                        Written by
                      </div>
                      <h2 className="text-lg font-extrabold font-[Outfit] tracking-tight text-zinc-950 mt-0.5">
                        {author}
                      </h2>
                    </div>

                    <p className="text-sm text-zinc-600 leading-relaxed max-w-2xl">
                      {authorBio}
                    </p>

                    <div className="pt-1 flex flex-wrap items-center gap-2">
                      {KEXORA_AUTHOR_BIO_LINKS.map((link) => {
                        const isMail = link.href.startsWith('mailto:');
                        const isInternal = !link.external && link.href.startsWith('/');
                        return (
                          <a
                            key={link.id}
                            href={link.href}
                            onClick={
                              isInternal
                                ? (e) => handleInternalLink(e, link.href)
                                : undefined
                            }
                            target={link.external ? '_blank' : undefined}
                            rel={link.external ? 'noopener noreferrer' : undefined}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-zinc-100 hover:bg-zinc-950 text-zinc-800 hover:text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0"
                          >
                            {isMail && <Mail className="w-3.5 h-3.5" aria-hidden="true" />}
                            <span>{link.label}</span>
                            {link.external && (
                              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                            )}
                          </a>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </section>

              {/* Bottom Navigation Row */}
              <footer className="pt-8 sm:pt-10 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-4">
                <a
                  href="/news"
                  onClick={(e) => handleInternalLink(e, '/news')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-zinc-950 border border-zinc-300 hover:border-zinc-950 hover:bg-zinc-50 text-sm font-bold transition-colors whitespace-nowrap shrink-0"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Back to All News</span>
                </a>

                {primaryCta && (
                  <a
                    href={primaryCta.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-zinc-950 text-white hover:bg-zinc-800 text-sm font-bold transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{primaryCta.bottomLabel ?? primaryCta.label}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
              </footer>
            </div>

            {/* Sticky Right Editorial Sidebar (~30% width, Desktop lg+) */}
            <aside
              aria-label="Article navigation and quick facts"
              className="hidden lg:block lg:col-span-4 lg:sticky lg:top-24 pt-10 space-y-8"
            >
              {/* Table of Contents ("On this page") with Active Scroll-Spy */}
              {tocItems.length > 0 && (
                <div className="space-y-3">
                  <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-500">
                    On this page
                  </div>
                  <nav
                    aria-label="Table of contents"
                    className="border-l border-zinc-200 space-y-0.5"
                  >
                    {tocItems.map((item) => {
                      const isActive = activeTocId === item.id;
                      return (
                        <a
                          key={item.id}
                          href={`#${item.id}`}
                          onClick={(e) => handleJumpToSection(e, item.id)}
                          aria-current={isActive ? 'location' : undefined}
                          className={`block -ml-[1px] pl-4 py-1.5 text-[13px] leading-snug border-l-2 transition-colors ${
                            isActive
                              ? 'border-zinc-950 text-zinc-950 font-semibold'
                              : 'border-transparent text-zinc-500 hover:text-zinc-950 hover:border-zinc-300'
                          }`}
                        >
                          {item.label}
                        </a>
                      );
                    })}
                  </nav>
                </div>
              )}

              {/* Quick App Snapshot (Hairline-Divided, Box-Free) */}
              {snapshotFacts && snapshotFacts.length > 0 && (
                <div className="pt-7 border-t border-zinc-200 space-y-4">
                  <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-500">
                    {snapshotTitle}
                  </div>
                  <dl className="divide-y divide-zinc-200/80 border-y border-zinc-200/80">
                    {snapshotFacts.map((fact) => (
                      <div
                        key={fact.label}
                        className="py-2.5 flex items-baseline justify-between gap-4 text-[13px]"
                      >
                        <dt className="text-zinc-500 font-medium shrink-0">
                          {fact.label}
                        </dt>
                        <dd className="text-zinc-950 font-semibold text-right">
                          {fact.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  {primaryCta && (
                    <a
                      href={primaryCta.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-zinc-950 text-white hover:bg-zinc-800 text-xs font-bold transition-colors whitespace-nowrap"
                    >
                      <span>{primaryCta.compactLabel ?? primaryCta.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}

              {/* Quick Share Row (Always One Click Away While Scrolling) */}
              <div className="pt-7 border-t border-zinc-200 space-y-3">
                <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-500">
                  Quick Share
                </div>
                <div className="flex items-center gap-2">
                  {shareLinks
                    .filter((item) => item.quick)
                    .map((item) => {
                      const Icon = item.icon;
                      return (
                        <a
                          key={item.id}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Share on ${item.label}`}
                          title={`Share on ${item.label}`}
                          className="w-9 h-9 rounded-full border border-zinc-200 bg-white text-zinc-700 hover:text-zinc-950 hover:border-zinc-950 hover:bg-zinc-50 inline-flex items-center justify-center transition-colors shrink-0"
                        >
                          <Icon className="w-3.5 h-3.5" />
                        </a>
                      );
                    })}

                  <button
                    type="button"
                    onClick={handleCopyLink}
                    aria-label={copiedLink ? 'Link copied' : 'Copy link'}
                    title={copiedLink ? 'Copied!' : 'Copy link'}
                    className="w-9 h-9 rounded-full border border-zinc-200 bg-white text-zinc-700 hover:text-zinc-950 hover:border-zinc-950 hover:bg-zinc-50 inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                  >
                    {copiedLink ? (
                      <Check className="w-3.5 h-3.5 text-zinc-950" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>
    </>
  );
};

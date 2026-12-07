import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ActiveTab, ToolTab } from '../../types';
import { KEXORA_COMPANY_INFO } from '../../data/agencyData';
import { KEXORA_TOOLS_CATALOG } from '../../data/toolsData';
import {
  Mail,
  ArrowUpRight,
  ArrowUp,
  Copy,
  Check,
} from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: ActiveTab) => void;
  onNavigatePath?: (path: string) => void;
  openContactModal: (serviceName?: string, details?: string) => void;
  openToolsWithTab?: (tab: ToolTab) => void;
}

export const Footer: React.FC<FooterProps> = ({
  setActiveTab,
  onNavigatePath,
  openContactModal,
  openToolsWithTab,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [showFloatingTop, setShowFloatingTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowFloatingTop(window.scrollY > 260);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(KEXORA_COMPANY_INFO.contact.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const pageLinks: { id: ActiveTab; label: string; path: string }[] = [
    { id: 'home', label: 'Home', path: '/' },
    { id: 'services', label: 'Services', path: '/services' },
    { id: 'pricing', label: 'Pricing Plan', path: '/pricing' },
    { id: 'tools', label: 'Our Tools', path: '/our-tools' },
    { id: 'about', label: 'About Us', path: '/about-us' },
    { id: 'news', label: 'News & Insights', path: '/news' },
    { id: 'contact', label: 'Contact Us', path: '/contact' },
  ];

  const coreServiceLinks = [
    'Web Design & Custom Development',
    'Multi-Vendor E-Commerce & Online Stores',
    'Mobile App & Game Development',
    'Digital Marketing, SEO & AI-SEO',
    'Creative UI/UX, Logo & Video Design',
    'Business, GST, Trademark & ISO Registration',
  ];

  const publishedTools = KEXORA_TOOLS_CATALOG;

  return (
    <>
      <footer
        role="contentinfo"
        data-dark-surface="true"
        itemScope
        itemType="https://schema.org/WPFooter"
        className="relative w-full overflow-hidden bg-[#0A0B0D] text-[#9CA3AF] border-t border-white/10"
      >
        {/* Subtle Ambient Obsidian Depth — Zero Boxy Containers */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_75%_55%_at_50%_0%,rgba(255,255,255,0.05),transparent_72%)]"
        />

        <div className="relative w-full max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          {/* 1. Top Editorial Call-to-Action Strip */}
          <div className="pt-12 pb-10 sm:pt-14 sm:pb-11 border-b border-white/[0.08] flex flex-col lg:flex-row lg:items-end justify-between gap-7 lg:gap-10">
            <div className="space-y-3 max-w-2xl">
              <div className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#6B7280]">
                Kexora Studio · Global Digital Engineering
              </div>
              <h2
                className="text-2xl sm:text-3xl lg:text-[2.1rem] font-bold text-[#F5F7FA] font-[Outfit] tracking-tight leading-[1.16]"
                style={{ textWrap: 'balance' }}
              >
                Ready to build a fast website, mobile app, or digital brand?
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  openContactModal('Web Design & Custom Development');
                }}
                className="group px-6 py-3 text-sm font-extrabold text-[#0A0B0D] bg-[#F5F7FA] hover:bg-white rounded-full transition-all duration-200 inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Start Your Project</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="px-5 py-3 text-sm font-semibold text-[#E5E7EB] hover:text-white bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.12] hover:border-white/25 rounded-full transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4 text-[#F5F7FA]" />
                    <span>Copied: {KEXORA_COMPANY_INFO.contact.email}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#6B7280]" />
                    <span>{KEXORA_COMPANY_INFO.contact.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* 2. Main Multi-Column Navigation & Studio Architecture */}
          <div className="py-11 sm:py-12 lg:py-13">
            <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-10 lg:gap-y-0 md:gap-x-8 lg:gap-x-10 items-start">
              {/* Column A: Brand Identity, Motto & Direct Email Desk */}
              <div
                itemScope
                itemType="https://schema.org/Organization"
                className="md:col-span-2 lg:col-span-4 flex flex-col gap-4 pb-9 md:pb-7 lg:pb-0 border-b border-white/[0.08] lg:border-b-0 lg:pr-6"
              >
                <meta itemProp="url" content="https://kexora.in/" />
                <meta itemProp="logo" content="https://kexora.in/favicon-512x512.png" />

                <a
                  href="/"
                  aria-label="Kexora Home"
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveTab('home');
                  }}
                  className="kexora-logo-font inline-flex items-center self-start whitespace-nowrap text-3xl sm:text-[2.15rem] leading-none tracking-[0.06em] text-[#F5F7FA] hover:text-white transition-colors select-none"
                >
                  <span itemProp="name">Kexora</span>
                </a>

                <p
                  itemProp="description"
                  className="text-sm sm:text-[15px] text-[#9CA3AF] leading-relaxed max-w-md"
                >
                  We design and code high-speed custom websites, e-commerce stores, Android &amp; iOS mobile apps, and 2D/3D games—backed by Google SEO, creative branding, and business registration.
                </p>

                <p className="text-sm font-medium text-[#E5E7EB] leading-snug">
                  &ldquo;{KEXORA_COMPANY_INFO.motto}&rdquo;
                </p>

                <div className="flex items-start sm:items-center gap-2.5 pt-2 text-sm">
                  <Mail
                    className="w-4 h-4 text-[#6B7280] shrink-0 mt-0.5 sm:mt-0"
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                    <a
                      itemProp="email"
                      href={`mailto:${KEXORA_COMPANY_INFO.contact.email}`}
                      className="text-[#E5E7EB] hover:text-white transition-colors font-semibold underline underline-offset-4 decoration-white/20 hover:decoration-white"
                    >
                      {KEXORA_COMPANY_INFO.contact.email}
                    </a>
                    <span aria-hidden="true" className="text-[#6B7280]">
                      ·
                    </span>
                    <a
                      itemProp="email"
                      href={`mailto:${KEXORA_COMPANY_INFO.contact.supportEmail}`}
                      className="text-[#E5E7EB] hover:text-white transition-colors font-semibold underline underline-offset-4 decoration-white/20 hover:decoration-white"
                    >
                      {KEXORA_COMPANY_INFO.contact.supportEmail}
                    </a>
                  </div>
                </div>
              </div>

              {/* Mobile/Tablet Paired Row for Navigation + Free Utilities; Separate Columns on Desktop */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:contents">
                {/* Column B: Website Navigation */}
                <nav
                  aria-label="Footer Site Navigation"
                  className="lg:col-span-2 flex flex-col gap-4"
                >
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6B7280]">
                    Navigation
                  </h3>
                  <ul className="flex flex-col gap-2.5 text-sm">
                    {pageLinks.map((item) => (
                      <li key={item.id}>
                        <a
                          href={item.path}
                          onClick={(e) => {
                            e.preventDefault();
                            setActiveTab(item.id);
                          }}
                          className="text-[#9CA3AF] hover:text-white transition-colors inline-flex items-center gap-1 group leading-snug"
                        >
                          <span>{item.label}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#6B7280] group-hover:text-white opacity-0 -translate-y-0.5 translate-x-0.5 group-hover:opacity-100 transition-all duration-150 hidden sm:inline" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                {/* Column D: Products & Tools Lab */}
                <nav
                  aria-label="Kexora Products and Tools Lab"
                  className="lg:col-span-2 lg:order-4 flex flex-col gap-4"
                >
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6B7280]">
                    Products &amp; Lab
                  </h3>
                  <ul className="flex flex-col gap-2.5 text-sm">
                    {publishedTools.length > 0 ? (
                      publishedTools.map((tool) => (
                        <li key={tool.slug}>
                          <a
                            href={`/our-tools/${tool.slug}`}
                            onClick={(e) => {
                              e.preventDefault();
                              if (openToolsWithTab) {
                                openToolsWithTab(tool.slug);
                              } else {
                                setActiveTab('tools');
                              }
                            }}
                            className="text-[#9CA3AF] hover:text-white transition-colors inline-flex items-center gap-1 group leading-snug"
                          >
                            <span>{tool.shortTitle}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#6B7280] group-hover:text-white opacity-0 group-hover:opacity-100 transition-opacity shrink-0 hidden sm:inline" />
                          </a>
                        </li>
                      ))
                    ) : (
                      <>
                        <li>
                          <a
                            href="/our-tools"
                            onClick={(e) => {
                              e.preventDefault();
                              setActiveTab('tools');
                            }}
                            className="text-[#9CA3AF] hover:text-white transition-colors inline-flex items-center gap-1 group leading-snug"
                          >
                            <span>Kexora Tools Lab</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#6B7280] group-hover:text-white opacity-0 group-hover:opacity-100 transition-opacity shrink-0 hidden sm:inline" />
                          </a>
                        </li>
                        <li>
                          <a
                            href="/news/soniclet"
                            onClick={(e) => {
                              e.preventDefault();
                              if (onNavigatePath) {
                                onNavigatePath('/news/soniclet');
                              } else {
                                setActiveTab('news');
                              }
                            }}
                            className="text-[#9CA3AF] hover:text-white transition-colors inline-flex items-center gap-1 group leading-snug"
                          >
                            <span>Soniclet Music Player</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#6B7280] group-hover:text-white opacity-0 group-hover:opacity-100 transition-opacity shrink-0 hidden sm:inline" />
                          </a>
                        </li>
                        <li>
                          <a
                            href="/pricing"
                            onClick={(e) => {
                              e.preventDefault();
                              setActiveTab('pricing');
                            }}
                            className="text-[#9CA3AF] hover:text-white transition-colors inline-flex items-center gap-1 group leading-snug"
                          >
                            <span>Pricing Plans</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#6B7280] group-hover:text-white opacity-0 group-hover:opacity-100 transition-opacity shrink-0 hidden sm:inline" />
                          </a>
                        </li>
                        <li>
                          <a
                            href="/contact"
                            onClick={(e) => {
                              e.preventDefault();
                              openContactModal(
                                'Custom Web Tool Development',
                                'I would like to request or suggest a custom utility.'
                              );
                            }}
                            className="text-[#9CA3AF] hover:text-white transition-colors inline-flex items-center gap-1 group leading-snug"
                          >
                            <span>Request a Tool</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#6B7280] group-hover:text-white opacity-0 group-hover:opacity-100 transition-opacity shrink-0 hidden sm:inline" />
                          </a>
                        </li>
                      </>
                    )}
                  </ul>
                </nav>
              </div>

              {/* Column C: Core Services */}
              <nav
                aria-label="Kexora Core Services"
                className="md:col-span-2 lg:col-span-4 lg:order-3 flex flex-col gap-4 pt-9 md:pt-7 lg:pt-0 border-t border-white/[0.08] lg:border-t-0"
              >
                <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6B7280]">
                  Core Services
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-x-6 gap-y-2.5 text-sm">
                  {coreServiceLinks.map((serviceName) => (
                    <li key={serviceName}>
                      <a
                        href="/services"
                        title={`${serviceName} by Kexora`}
                        onClick={(e) => {
                          e.preventDefault();
                          openContactModal(serviceName);
                        }}
                        className="text-[#9CA3AF] hover:text-white transition-colors inline-flex items-center gap-1 group text-left leading-snug"
                      >
                        <span>{serviceName}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#6B7280] group-hover:text-white opacity-0 group-hover:opacity-100 transition-opacity shrink-0 hidden sm:inline" />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>

          {/* 3. Clean Copyright Bar — Extra Bottom & Right Clearance So Floating Back-to-Top Never Overlaps */}
          <div className="pt-6 pb-20 sm:pb-10 lg:pb-8 sm:pr-40 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-[#6B7280]">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-1 text-center sm:text-left">
              <span className="text-[#D1D5DB] font-medium tabular-nums">
                © 2021–{Math.max(2021, new Date().getFullYear())} Kexora. All rights reserved.
              </span>
            </div>

            <div className="flex items-center gap-5 shrink-0">
              <span className="text-xs text-[#6B7280] tracking-wide">
                Web · Apps · Games · AI-SEO · Branding
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Back-to-Top Pill Button */}
      <AnimatePresence>
        {showFloatingTop && (
          <motion.button
            key="floating-back-to-top"
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            initial={{ opacity: 0, y: 18, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.92 }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="group fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 px-4 py-2.5 rounded-full bg-[#0A0B0D]/95 hover:bg-[#14161A] text-[#F5F7FA] border border-white/15 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.6)] backdrop-blur-md inline-flex items-center gap-2 text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap"
          >
            <span className="w-6 h-6 rounded-full bg-[#F5F7FA] text-[#0A0B0D] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5">
              <ArrowUp className="w-3.5 h-3.5" />
            </span>
            <span>Back to Top</span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};

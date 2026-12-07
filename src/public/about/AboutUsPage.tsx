import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ActiveTab } from '../../types';
import { KEXORA_COMPANY_INFO } from '../../data/agencyData';
import {
  ProtectedImage,
  KEXORA_MEDIA_VAULT,
  BlurKex,
  useContextualTabTitle,
} from '../universal';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Globe,
  Mail,
  MapPin,
  ShieldCheck,
} from 'lucide-react';

interface AboutUsPageProps {
  openContactModal: (serviceName?: string, details?: string) => void;
  onNavigatePage: (page: ActiveTab) => void;
  onNavigatePath?: (path: string) => void;
}

const SECTION_LINKS = [
  { id: 'who-we-are', label: 'Who We Are' },
  { id: 'what-sets-us-apart', label: 'What Sets Us Apart' },
  { id: 'how-we-work', label: 'How We Work' },
  { id: 'technologies', label: 'Technologies' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'journey', label: 'Our Journey' },
];

const DIFFERENTIATORS = [
  {
    title: 'Zero Bloat, Clean Custom Code',
    desc: 'We build lightweight websites, apps, and web portals from scratch instead of stacking heavy templates and fragile plugins.',
  },
  {
    title: 'Direct Founder & Engineer Access',
    desc: 'You communicate straight with the strategists and senior developers shipping your product — never through slow middlemen.',
  },
  {
    title: 'Sub-Second Speed & AI-SEO Built In',
    desc: 'Every site is engineered for 99+ Google PageSpeed, clean semantic HTML, structured Schema.org data, and instant indexing.',
  },
  {
    title: 'Transparent, Fair Pricing',
    desc: 'Clear 3-tier packages (Basic, Standard, Premium) with upfront scope and timelines — typically 30% below traditional agency rates.',
  },
  {
    title: '100% Client Ownership',
    desc: 'You own every line of source code, design file, domain, and cloud account from day one with zero vendor lock-in.',
  },
  {
    title: 'Dependable Post-Launch Support',
    desc: 'From Search Console setup to real-time updates and scaling, our team stays accountable long after launch day.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery & Scope',
    desc: 'We align on your business model, audience, and measurable goals to define an honest timeline and fixed deliverables.',
  },
  {
    step: '02',
    title: 'UI/UX & Architecture',
    desc: 'We design clean, mobile-first interfaces and map fast technical architecture before a single line of production code ships.',
  },
  {
    step: '03',
    title: 'Precision Engineering',
    desc: 'Our engineers write modular, maintainable TypeScript, React, mobile, or backend code tested across real devices.',
  },
  {
    step: '04',
    title: 'Launch & Growth',
    desc: 'We deploy to high-speed edge infrastructure, configure Google SEO & analytics, and support your ongoing growth.',
  },
];

const TECH_CAPABILITIES = [
  {
    domain: 'Web & E-Commerce',
    summary: 'High-speed marketing sites, multi-vendor stores, and custom web portals.',
    stack: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Node.js', 'PHP & WordPress'],
  },
  {
    domain: 'Mobile Apps & Games',
    summary: 'Native Android/iOS builds, cross-platform apps, PWAs, and 2D/3D games.',
    stack: ['Flutter', 'React Native', 'Kotlin / Material 3', 'Unity 2D/3D', 'WebGL / HTML5'],
  },
  {
    domain: 'SEO & Digital Growth',
    summary: 'Technical SEO, structured Schema.org graphs, local GMB, and conversion campaigns.',
    stack: ['Technical SEO', 'Schema.org JSON-LD', 'Core Web Vitals', 'Local SEO', 'Meta Ads'],
  },
  {
    domain: 'Cloud, Branding & Legal',
    summary: 'Edge deployments, Figma identity systems, explainer motion, and GST/ISO filings.',
    stack: ['Cloudflare Edge', 'PostgreSQL', 'Figma UI/UX', 'Brand Identity', 'GST / ISO / Trademark'],
  },
];

const MILESTONES = [
  {
    step: '01',
    period: 'Foundation · Siwan, Bihar',
    title: 'Starting With Custom Web Engineering',
    desc: 'Kexora began with a clear conviction: local and global businesses deserve fast, custom-built websites without inflated agency retainers or bloated WordPress templates.',
    highlight: '0.3s speed-first engineering culture established',
  },
  {
    step: '02',
    period: 'Expansion · Full-Stack Studio',
    title: 'Scaling Across 24 Digital & Legal Services',
    desc: 'We expanded into four cohesive pillars — Web & E-Commerce, Android/iOS Apps & Games, Technical SEO & Marketing, and Brand Identity with GST/ISO/Trademark registrations.',
    highlight: 'One accountable studio from brand idea to launch',
  },
  {
    step: '03',
    period: 'Products · Engineering Craft',
    title: 'Shipping Real Products Like Soniclet',
    desc: 'To prove our engineering beyond client decks, we launched Soniclet Music Player on Google Play — a 100% offline, zero-ad Material 3 Android app — alongside our privacy-first Tools Lab.',
    highlight: 'Real shipped software with zero ads or tracking',
  },
  {
    step: '04',
    period: 'Today · Global Delivery',
    title: 'Partnering With Ambitious Teams Worldwide',
    desc: 'Operating from Siwan, Bihar (841226) for clients across India and international markets, we deliver transparent INR/USD packages backed by direct leadership accountability.',
    highlight: '99+ Core Web Vitals & 100% client ownership',
  },
];

const LEADERS = [
  {
    name: KEXORA_COMPANY_INFO.founder.name,
    role: KEXORA_COMPANY_INFO.founder.role,
    email: KEXORA_COMPANY_INFO.founder.email,
    image: KEXORA_MEDIA_VAULT.RAJAN_KX,
    bio: KEXORA_COMPANY_INFO.founder.bio,
    focus: ['Digital Strategy', 'AI-SEO & Growth', 'Client Delivery'],
  },
  {
    name: KEXORA_COMPANY_INFO.cto.name,
    role: KEXORA_COMPANY_INFO.cto.role,
    email: KEXORA_COMPANY_INFO.cto.email,
    image: KEXORA_MEDIA_VAULT.ADITYA_CTO,
    bio: KEXORA_COMPANY_INFO.cto.bio,
    focus: ['Full-Stack Architecture', 'Mobile & Android', 'Performance Engineering'],
  },
];

export const AboutUsPage: React.FC<AboutUsPageProps> = ({
  openContactModal,
  onNavigatePage,
  onNavigatePath,
}) => {
  const [activeMilestone, setActiveMilestone] = useState(0);
  const currentMilestone = MILESTONES[activeMilestone];

  useContextualTabTitle(
    activeMilestone > 0 ? `About: ${currentMilestone.title}` : null,
    10
  );

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-white text-slate-900" data-accent-focus="indigo">
      {/* 1. Executive Light Editorial Hero */}
      <section className="pt-28 sm:pt-36 pb-16 sm:pb-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlurKex direction="up" blurPx={10}>
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-6"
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
              <span className="text-slate-900">About Us</span>
            </nav>

            <div className="max-w-4xl space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-[11px] font-bold uppercase tracking-[0.16em] text-indigo-700">
                <span>About Kexora · Digital Engineering Studio</span>
              </div>

              <h1
                className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-slate-900 font-[Outfit] leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                Building Fast, Reliable Software Without Agency Bloat
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Kexora is an independent web, mobile app, game, and SEO
                engineering studio headquartered in Siwan, Bihar — helping
                founders and growing businesses worldwide launch clean,
                high-converting digital products with 100% code ownership.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    openContactModal(
                      'Project Consultation — Kexora Studio',
                      'I would like to discuss a website, mobile app, or growth project with Kexora.'
                    )
                  }
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition-colors cursor-pointer"
                >
                  <span>Start a Conversation</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePage('services');
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-slate-900 border border-slate-200 hover:border-slate-900 text-sm font-bold transition-colors"
                >
                  <span>Explore All 24 Services</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Clean 4-Column Hairline Key Facts Bar */}
            <div className="mt-14 pt-8 border-t border-slate-200/80 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {[
                { label: 'Studio Base', value: 'Siwan, Bihar · Global' },
                { label: 'Speed Benchmark', value: '0.3s Target Load' },
                { label: 'Core Web Vitals', value: '99+ Google PageSpeed' },
                { label: 'Client Rights', value: '100% Source Ownership' },
              ].map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                    {stat.label}
                  </div>
                  <div className="text-sm sm:text-base font-extrabold text-slate-900 font-[Outfit] tabular-nums">
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>
          </BlurKex>
        </div>
      </section>

      {/* 2. Main Editorial Narrative With Sticky Pill Rail */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Sticky Left Rail */}
            <aside className="lg:col-span-3 lg:sticky lg:top-28 space-y-8">
              <div className="space-y-3">
                <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
                  On This Page
                </div>
                <nav
                  aria-label="About Us sections"
                  className="flex flex-wrap lg:flex-col gap-2"
                >
                  {SECTION_LINKS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className="text-left px-3.5 py-2 rounded-full bg-white lg:bg-transparent hover:bg-white border border-slate-200/80 lg:border-transparent hover:border-slate-200 text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="hidden lg:block pt-6 border-t border-slate-200/80 space-y-4">
                <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
                  Direct Studio Desk
                </div>
                <div className="space-y-2.5 text-xs text-slate-600">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-3.5 h-3.5 text-indigo-700 shrink-0 mt-0.5" />
                    <span>Siwan, Bihar 841226, India</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Globe className="w-3.5 h-3.5 text-indigo-700 shrink-0 mt-0.5" />
                    <span>Serving India &amp; Global Clients</span>
                  </div>
                  <a
                    href={`mailto:${KEXORA_COMPANY_INFO.contact.email}`}
                    className="flex items-center gap-2.5 font-semibold text-slate-900 hover:text-indigo-700 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-indigo-700 shrink-0" />
                    <span>{KEXORA_COMPANY_INFO.contact.email}</span>
                  </a>
                </div>
              </div>
            </aside>

            {/* Right Open Editorial Content */}
            <div className="lg:col-span-9 space-y-16 sm:space-y-20">
              {/* 01 · Who We Are */}
              <article id="who-we-are" className="scroll-mt-28 space-y-6">
                <div className="space-y-2">
                  <div className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-indigo-700">
                    01 · Who We Are
                  </div>
                  <h2
                    className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-[Outfit] leading-[1.12]"
                    style={{ textWrap: 'balance' }}
                  >
                    Engineering Discipline Meets Honest Business Outcomes
                  </h2>
                </div>

                <div className="space-y-4 text-base text-slate-600 leading-relaxed max-w-3xl">
                  <p>
                    Most businesses get stuck choosing between cheap, slow
                    templates that break on mobile and overpriced agencies that
                    charge extra for every basic edit. Kexora was built to close
                    that gap.
                  </p>
                  <p>
                    From custom e-commerce storefronts and cross-platform mobile
                    apps to technical SEO, brand identity, and GST/ISO
                    registrations, our team handles the entire digital stack
                    under one roof — with direct accountability from first brief
                    to post-launch support.
                  </p>
                </div>

                <blockquote className="pt-6 border-t border-slate-300/90 max-w-2xl">
                  <p className="text-lg sm:text-xl font-bold text-slate-900 font-[Outfit] leading-snug">
                    &ldquo;{KEXORA_COMPANY_INFO.motto}&rdquo;
                  </p>
                  <footer className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                    Kexora Engineering Standard
                  </footer>
                </blockquote>
              </article>

              {/* 02 · What Sets Us Apart */}
              <article
                id="what-sets-us-apart"
                className="scroll-mt-28 pt-12 border-t border-slate-200/80 space-y-8"
              >
                <div className="space-y-2 max-w-2xl">
                  <div className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-indigo-700">
                    02 · What Sets Us Apart
                  </div>
                  <h2
                    className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-[Outfit] leading-[1.12]"
                    style={{ textWrap: 'balance' }}
                  >
                    Why Founders &amp; Teams Choose Kexora
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
                  {DIFFERENTIATORS.map((item, idx) => (
                    <BlurKex
                      key={item.title}
                      direction="up"
                      staggerIndex={idx}
                      blurPx={8}
                      className="pt-5 border-t border-slate-300/90 space-y-2"
                    >
                      <div className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-1 stroke-[2.5]" />
                        <h3 className="text-base sm:text-lg font-extrabold text-slate-900 font-[Outfit]">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed pl-6">
                        {item.desc}
                      </p>
                    </BlurKex>
                  ))}
                </div>
              </article>

              {/* 03 · How We Work */}
              <article
                id="how-we-work"
                className="scroll-mt-28 pt-12 border-t border-slate-200/80 space-y-8"
              >
                <div className="space-y-2 max-w-2xl">
                  <div className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-indigo-700">
                    03 · How We Work
                  </div>
                  <h2
                    className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-[Outfit] leading-[1.12]"
                    style={{ textWrap: 'balance' }}
                  >
                    A Clear 4-Step Delivery Rhythm
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
                  {PROCESS_STEPS.map((item, idx) => (
                    <BlurKex
                      key={item.step}
                      direction="up"
                      staggerIndex={idx}
                      blurPx={8}
                      className="pt-5 border-t border-slate-300/90 hover:border-slate-900 transition-colors space-y-2"
                    >
                      <div className="font-mono text-xs font-bold tracking-[0.16em] text-indigo-700 tabular-nums">
                        {item.step}
                      </div>
                      <h3 className="text-lg font-extrabold text-slate-900 font-[Outfit]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </BlurKex>
                  ))}
                </div>
              </article>

              {/* 04 · Technologies & Craft */}
              <article
                id="technologies"
                className="scroll-mt-28 pt-12 border-t border-slate-200/80 space-y-8"
              >
                <div className="space-y-2 max-w-2xl">
                  <div className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-indigo-700">
                    04 · Technologies &amp; Craft
                  </div>
                  <h2
                    className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-[Outfit] leading-[1.12]"
                    style={{ textWrap: 'balance' }}
                  >
                    Modern Tools Selected for Speed &amp; Longevity
                  </h2>
                </div>

                <div className="divide-y divide-slate-200/80 border-y border-slate-200/80">
                  {TECH_CAPABILITIES.map((row) => (
                    <div
                      key={row.domain}
                      className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start"
                    >
                      <div className="md:col-span-5 space-y-1">
                        <h3 className="text-base font-extrabold text-slate-900 font-[Outfit]">
                          {row.domain}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {row.summary}
                        </p>
                      </div>
                      <div className="md:col-span-7 flex flex-wrap gap-2">
                        {row.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 text-xs font-semibold text-slate-800"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Leadership Showcase */}
      <section
        id="leadership"
        className="scroll-mt-24 py-16 sm:py-24 bg-white border-b border-slate-200/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <BlurKex direction="up" blurPx={10} className="max-w-2xl space-y-3">
            <div className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-indigo-700">
              05 · Studio Leadership
            </div>
            <h2
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-[Outfit] leading-[1.1]"
              style={{ textWrap: 'balance' }}
            >
              Meet the Founders Leading Every Project
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Every engagement is guided directly by our leadership team — no
              hand-offs to junior subcontractors once you sign.
            </p>
          </BlurKex>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
            {LEADERS.map((leader, idx) => (
              <BlurKex
                key={leader.name}
                direction="up"
                staggerIndex={idx}
                blurPx={10}
                className="pt-8 border-t border-slate-300/90 hover:border-slate-900 transition-colors flex flex-col justify-between gap-6"
              >
                <div className="space-y-6">
                  <div className="flex items-center gap-5">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
                      <ProtectedImage
                        src={leader.image}
                        alt={`${leader.name} — ${leader.role} at Kexora`}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-indigo-700">
                        {leader.role}
                      </div>
                      <h3 className="text-2xl font-extrabold text-slate-900 font-[Outfit] tracking-tight">
                        {leader.name}
                      </h3>
                      <a
                        href={`mailto:${leader.email}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>{leader.email}</span>
                      </a>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {leader.bio}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {leader.focus.map((tag) => (
                      <span
                        key={tag}
                        className="px-3.5 py-1 rounded-full bg-slate-100 text-xs font-semibold text-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-200/80 flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Direct Leadership Consultation</span>
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      openContactModal(
                        `Consultation with ${leader.name}`,
                        `I would like to connect directly with ${leader.name} (${leader.role}) regarding a project.`
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors shrink-0 cursor-pointer"
                  >
                    <span>Message {leader.name.split(' ')[0]}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </BlurKex>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive Studio Journey */}
      <section
        id="journey"
        className="scroll-mt-24 py-16 sm:py-24 bg-[#F8FAFC] border-b border-slate-200/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <BlurKex direction="up" blurPx={10} className="max-w-2xl space-y-3">
              <div className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-indigo-700">
                06 · Our Journey
              </div>
              <h2
                className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-[Outfit] leading-[1.1]"
                style={{ textWrap: 'balance' }}
              >
                How Kexora Grew From Idea to Full-Stack Studio
              </h2>
            </BlurKex>

            {/* Pill Step Switcher */}
            <div className="flex flex-wrap gap-2">
              {MILESTONES.map((milestone, index) => {
                const isActive = activeMilestone === index;
                return (
                  <button
                    key={milestone.step}
                    type="button"
                    onClick={() => setActiveMilestone(index)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer tabular-nums ${
                      isActive
                        ? 'bg-slate-900 text-white'
                        : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-900 hover:text-slate-900'
                    }`}
                  >
                    Phase {milestone.step}
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            key={currentMilestone.step}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="pt-8 border-t border-slate-300/90 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            <div className="lg:col-span-4 space-y-2">
              <div className="font-mono text-5xl sm:text-6xl font-extrabold tracking-tighter text-slate-900 tabular-nums leading-none">
                {currentMilestone.step}
              </div>
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-700 pt-1">
                {currentMilestone.period}
              </div>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-[Outfit] tracking-tight">
                {currentMilestone.title}
              </h3>
              <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                {currentMilestone.desc}
              </p>
              <div className="pt-2 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-800">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{currentMilestone.highlight}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. Executive Bottom Conversion Strip */}
      <section className="py-16 sm:py-24 pb-24 sm:pb-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlurKex
            direction="up"
            blurPx={10}
            className="pt-10 border-t border-slate-300/90 flex flex-col lg:flex-row lg:items-end justify-between gap-8"
          >
            <div className="space-y-3 max-w-2xl">
              <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-700">
                Work With Kexora
              </div>
              <h2
                className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-[Outfit] leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                Ready to Build Something Fast, Clean &amp; Built to Last?
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Share your requirements for a website, mobile app, game, or SEO
                growth plan — and get a clear scope and transparent estimate
                directly from our team.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => openContactModal('Web Design & Custom Development')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition-colors cursor-pointer"
              >
                <span>Start Your Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href="/pricing"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePage('pricing');
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-slate-900 border border-slate-200 hover:border-slate-900 text-sm font-bold transition-colors"
              >
                <span>View Pricing Plans</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="/news/soniclet"
                onClick={(e) => {
                  e.preventDefault();
                  if (onNavigatePath) {
                    onNavigatePath('/news/soniclet');
                  } else {
                    onNavigatePage('news');
                  }
                }}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-900 text-sm font-bold transition-colors"
              >
                <span>Explore Soniclet</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </BlurKex>
        </div>
      </section>
    </div>
  );
};

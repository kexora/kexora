import type { ActiveTab } from '../types';
import {
  SONICLET_ARTICLE_META,
  SONICLET_FAQS,
  SONICLET_PLAY_STORE_URL,
} from './sonicletNewsData';
import {
  SERVICE_CATALOG,
  VALID_SERVICE_SLUGS,
  getServiceBySlug,
} from './servicesCatalog';
import { getServiceTiers } from './tieredPricingEngine';
import { KEXORA_TOOLS_CATALOG } from './toolsData';

export const CANONICAL_ORIGIN = 'https://kexora.in';
export const SITE_NAME = 'Kexora';
export const SITE_ALTERNATE_NAMES = ['Kexora Studio', 'Kexora Agency'];
export const DEFAULT_OG_IMAGE = `${CANONICAL_ORIGIN}/og-image.jpg`;
export const DEFAULT_LOGO_URL = `${CANONICAL_ORIGIN}/favicon-512x512.png`;
export const SITEMAP_LASTMOD = '2026-12-06';

export type ErrorCode = 404 | 403 | 500;
export type NewsSectionKind = 'hub' | 'soniclet';

export interface BreadcrumbCrumb {
  name: string;
  path: string;
}

export interface SeoRouteDefinition {
  path: string;
  tab: ActiveTab;
  toolSlug?: string;
  serviceSlug?: string;
  newsSection?: NewsSectionKind;
  label: string;
  tabTitle: string;
  title: string;
  description: string;
  ogType: 'website' | 'article';
  priority: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  breadcrumbs: BreadcrumbCrumb[];
  schemaType:
    | 'WebSite'
    | 'CollectionPage'
    | 'WebPage'
    | 'AboutPage'
    | 'ContactPage'
    | 'SoftwareApplication'
    | 'Service'
    | 'Blog'
    | 'BlogPosting';
  datePublished?: string;
  dateModified?: string;
  authorName?: string;
}

export const ERROR_TAB_TITLES: Record<ErrorCode, string> = {
  404: 'Page Not Found | Kexora',
  403: 'Restricted Access | Kexora',
  500: 'Server Error | Kexora',
};

export const SEO_ROUTES: SeoRouteDefinition[] = [
  {
    path: '/',
    tab: 'home',
    label: 'Home',
    tabTitle: 'Kexora',
    title: 'Kexora — Web Design, App, Game & AI-SEO Agency',
    description:
      'Kexora builds custom websites, mobile apps, 2D/3D games, AI-SEO systems, and business registrations with 0.3s load speeds and transparent pricing.',
    ogType: 'website',
    priority: '1.0',
    changefreq: 'daily',
    breadcrumbs: [{ name: 'Home', path: '/' }],
    schemaType: 'WebSite',
  },
  {
    path: '/services',
    tab: 'services',
    label: 'Services',
    tabTitle: 'Services | Kexora',
    title: 'Services — Web, App, Game Development & AI-SEO | Kexora',
    description:
      'Explore 24 digital engineering services from Kexora including custom web development, multi-vendor e-commerce, Android/iOS apps, game dev, SEO, and GST/ISO registration.',
    ogType: 'website',
    priority: '0.95',
    changefreq: 'weekly',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
    ],
    schemaType: 'CollectionPage',
  },
  ...SERVICE_CATALOG.map<SeoRouteDefinition>((service) => ({
    path: service.path,
    tab: 'services',
    serviceSlug: service.slug,
    label: service.title,
    tabTitle: service.tabTitle,
    title: service.seoTitle,
    description: service.seoDescription,
    ogType: 'website',
    priority: '0.88',
    changefreq: 'weekly',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: service.shortTitle, path: service.path },
    ],
    schemaType: 'Service',
  })),
  {
    path: '/pricing',
    tab: 'pricing',
    label: 'Pricing Plan',
    tabTitle: 'Pricing | Kexora',
    title: 'Pricing Plans — Transparent 3-Tier Agency Rates | Kexora',
    description:
      'Compare Basic, Standard, and Premium pricing in INR and USD across all 24 Kexora web, app, game, branding, and SEO services with instant live quotations.',
    ogType: 'website',
    priority: '0.95',
    changefreq: 'weekly',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Pricing Plan', path: '/pricing' },
    ],
    schemaType: 'WebPage',
  },
  {
    path: '/our-tools',
    tab: 'tools',
    label: 'Our Tools',
    tabTitle: 'Tools | Kexora',
    title: 'Our Tools — Privacy-First Browser Utilities Lab | Kexora',
    description:
      'Explore Kexora Tools Lab — practical, privacy-first browser utilities engineered from scratch to run locally with zero ads and zero login walls.',
    ogType: 'website',
    priority: '0.90',
    changefreq: 'weekly',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Tools', path: '/our-tools' },
    ],
    schemaType: 'CollectionPage',
  },
  ...KEXORA_TOOLS_CATALOG.map(
    (tool): SeoRouteDefinition => ({
      path: `/our-tools/${tool.slug}`,
      tab: 'tools',
      toolSlug: tool.slug,
      label: tool.shortTitle,
      tabTitle: `${tool.shortTitle} | Kexora`,
      title: `${tool.title} | Kexora`,
      description: tool.shortDesc,
      ogType: 'website',
      priority: '0.85',
      changefreq: 'monthly',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Our Tools', path: '/our-tools' },
        { name: tool.shortTitle, path: `/our-tools/${tool.slug}` },
      ],
      schemaType: 'SoftwareApplication',
    })
  ),
  {
    path: '/about-us',
    tab: 'about',
    label: 'About Us',
    tabTitle: 'About | Kexora',
    title: 'About Us — Leadership, Engineering & Vision | Kexora',
    description:
      'Meet Rajan Singh (CEO) and Aditya Singh (CTO) at Kexora. Learn how our studio delivers 0.3s custom websites, apps, and SEO globally.',
    ogType: 'website',
    priority: '0.85',
    changefreq: 'monthly',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about-us' },
    ],
    schemaType: 'AboutPage',
  },
  {
    path: '/news',
    tab: 'news',
    newsSection: 'hub',
    label: 'News & Releases',
    tabTitle: 'News | Kexora',
    title: 'News & Releases — Official Product Launches by Kexora',
    description:
      'Explore official product releases from Kexora, including Soniclet Music Player — our 100% offline, zero-ad Material 3 Android Hi-Res music player.',
    ogType: 'website',
    priority: '0.85',
    changefreq: 'weekly',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'News', path: '/news' },
    ],
    schemaType: 'CollectionPage',
  },
  {
    path: '/news/soniclet',
    tab: 'news',
    newsSection: 'soniclet',
    label: SONICLET_ARTICLE_META.title,
    tabTitle: 'Soniclet | Kexora',
    title: 'Soniclet Music Player by Kexora — Pure Material 3, 100% Offline, Zero Ads',
    description:
      'Discover Soniclet Music Player by Kexora: 100% offline Android Hi-Res audio player with Video-to-M4A extractor, Drive Mode, 7 Material 3 widgets, 10-Band EQ, and zero ads.',
    ogType: 'article',
    priority: '0.90',
    changefreq: 'weekly',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'News', path: '/news' },
      { name: 'Soniclet', path: '/news/soniclet' },
    ],
    schemaType: 'BlogPosting',
    datePublished: SONICLET_ARTICLE_META.datePublished,
    dateModified: SONICLET_ARTICLE_META.dateModified,
    authorName: SONICLET_ARTICLE_META.author,
  },
  {
    path: '/contact',
    tab: 'contact',
    label: 'Contact Us',
    tabTitle: 'Contact | Kexora',
    title: 'Contact Us — Start Your Web, App or SEO Project | Kexora',
    description:
      'Request a custom quotation or speak directly with Kexora leadership via contact@kexora.in for websites, mobile apps, games, and SEO campaigns.',
    ogType: 'website',
    priority: '0.85',
    changefreq: 'monthly',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact Us', path: '/contact' },
    ],
    schemaType: 'ContactPage',
  },
];

export const VALID_TOOL_SLUGS = new Set(
  SEO_ROUTES.filter((r) => Boolean(r.toolSlug)).map((r) => r.toolSlug as string)
);

export type RouteResolution =
  | {
      status: 'ok';
      tab: ActiveTab;
      toolSlug: string | null;
      serviceSlug?: string | null;
      newsSection?: NewsSectionKind | null;
      canonicalPath: string;
    }
  | {
      status: 'error';
      errorCode: ErrorCode;
      requestedPath: string;
    };

export function normalizePathname(pathname: string): string {
  const withoutQuery = pathname.split('?')[0].split('#')[0];
  let trimmed = withoutQuery.trim().toLowerCase().replace(/\/+$/, '');
  if (trimmed === '' || trimmed === '/index' || trimmed === '/index.html') {
    return '/';
  }
  if (trimmed.endsWith('.html')) {
    trimmed = trimmed.slice(0, -5);
  }
  return trimmed === '' ? '/' : trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
}

export function getCanonicalUrl(routePath: string): string {
  const normalized = normalizePathname(routePath);
  return normalized === '/' ? `${CANONICAL_ORIGIN}/` : `${CANONICAL_ORIGIN}${normalized}`;
}

export function resolveRoute(pathname: string): RouteResolution {
  const clean = normalizePathname(pathname);

  // Explicit preview/error status routes
  if (clean === '/404' || clean === '/not-found') {
    return { status: 'error', errorCode: 404, requestedPath: pathname };
  }
  if (clean === '/403' || clean === '/forbidden') {
    return { status: 'error', errorCode: 403, requestedPath: pathname };
  }
  if (clean === '/500' || clean === '/server-error') {
    return { status: 'error', errorCode: 500, requestedPath: pathname };
  }

  // Tool detail routes: strictly validate slug so invalid slugs render real 404
  if (clean.startsWith('/our-tools/') || clean.startsWith('/tools/')) {
    const remainder = clean.replace(/^\/(?:our-tools|tools)\//, '');
    const parts = remainder.split('/').filter(Boolean);
    if (parts.length === 1 && VALID_TOOL_SLUGS.has(parts[0])) {
      return {
        status: 'ok',
        tab: 'tools',
        toolSlug: parts[0],
        newsSection: null,
        canonicalPath: `/our-tools/${parts[0]}`,
      };
    }
    return { status: 'error', errorCode: 404, requestedPath: pathname };
  }

  if (clean === '/our-tools' || clean === '/tools') {
    return {
      status: 'ok',
      tab: 'tools',
      toolSlug: null,
      newsSection: null,
      canonicalPath: '/our-tools',
    };
  }

  // Individual service detail routes: strictly validate slug so invalid slugs render real 404
  if (
    clean.startsWith('/services/') ||
    clean.startsWith('/service/') ||
    clean.startsWith('/our-services/')
  ) {
    const remainder = clean.replace(/^\/(?:services|service|our-services)\//, '');
    const parts = remainder.split('/').filter(Boolean);
    if (parts.length === 1 && VALID_SERVICE_SLUGS.has(parts[0])) {
      return {
        status: 'ok',
        tab: 'services',
        toolSlug: null,
        serviceSlug: parts[0],
        newsSection: null,
        canonicalPath: `/services/${parts[0]}`,
      };
    }
    return { status: 'error', errorCode: 404, requestedPath: pathname };
  }

  // Soniclet feature blog under /news/soniclet
  if (clean === '/news/soniclet' || clean === '/soniclet') {
    return {
      status: 'ok',
      tab: 'news',
      toolSlug: null,
      serviceSlug: null,
      newsSection: 'soniclet',
      canonicalPath: '/news/soniclet',
    };
  }

  switch (clean) {
    case '/':
    case '/home':
    case '/index.html':
      return {
        status: 'ok',
        tab: 'home',
        toolSlug: null,
        serviceSlug: null,
        newsSection: null,
        canonicalPath: '/',
      };
    case '/services':
    case '/service':
    case '/our-services':
      return {
        status: 'ok',
        tab: 'services',
        toolSlug: null,
        serviceSlug: null,
        newsSection: null,
        canonicalPath: '/services',
      };
    case '/pricing':
    case '/pricing-plan':
    case '/plans':
      return {
        status: 'ok',
        tab: 'pricing',
        toolSlug: null,
        newsSection: null,
        canonicalPath: '/pricing',
      };
    case '/about-us':
    case '/about':
      return {
        status: 'ok',
        tab: 'about',
        toolSlug: null,
        newsSection: null,
        canonicalPath: '/about-us',
      };
    case '/news':
    case '/blog':
      return {
        status: 'ok',
        tab: 'news',
        toolSlug: null,
        newsSection: 'hub',
        canonicalPath: '/news',
      };
    case '/contact':
    case '/contact-us':
    case '/contactus':
      return {
        status: 'ok',
        tab: 'contact',
        toolSlug: null,
        newsSection: null,
        canonicalPath: '/contact',
      };
    default:
      return { status: 'error', errorCode: 404, requestedPath: pathname };
  }
}

export function getRouteSeoByPath(routePath: string): SeoRouteDefinition {
  const clean = normalizePathname(routePath);
  const exact = SEO_ROUTES.find((r) => r.path === clean);
  return exact || SEO_ROUTES[0];
}

export function getTabTitleForPath(pathname: string): string {
  const resolution = resolveRoute(pathname);
  if (resolution.status === 'error') {
    return ERROR_TAB_TITLES[resolution.errorCode];
  }
  return getRouteSeoByPath(resolution.canonicalPath).tabTitle;
}

export function getRouteSeo(
  tab: ActiveTab,
  toolSlug: string | null,
  newsSection?: NewsSectionKind | null,
  serviceSlug?: string | null
): SeoRouteDefinition {
  if (tab === 'services' && serviceSlug) {
    const serviceMatch = SEO_ROUTES.find(
      (r) => r.tab === 'services' && r.serviceSlug === serviceSlug
    );
    if (serviceMatch) return serviceMatch;
  }
  if (tab === 'tools' && toolSlug) {
    const toolMatch = SEO_ROUTES.find((r) => r.tab === 'tools' && r.toolSlug === toolSlug);
    if (toolMatch) return toolMatch;
  }
  if (tab === 'news') {
    if (newsSection === 'soniclet') {
      const sonicletMatch = SEO_ROUTES.find((r) => r.path === '/news/soniclet');
      if (sonicletMatch) return sonicletMatch;
    }
    const newsHubMatch = SEO_ROUTES.find((r) => r.path === '/news');
    if (newsHubMatch) return newsHubMatch;
  }
  const tabMatch = SEO_ROUTES.find(
    (r) => r.tab === tab && !r.toolSlug && !r.serviceSlug
  );
  return tabMatch || SEO_ROUTES[0];
}

export function getRouteStructuredData(routePath: string): Record<string, unknown> | null {
  const clean = normalizePathname(routePath);
  const route = SEO_ROUTES.find((r) => r.path === clean);
  if (!route || route.path === '/') {
    return null;
  }

  const canonicalUrl = getCanonicalUrl(route.path);
  const breadcrumbNode =
    route.breadcrumbs.length > 1
      ? {
          '@type': 'BreadcrumbList',
          itemListElement: route.breadcrumbs.map((crumb, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: crumb.name,
            item: getCanonicalUrl(crumb.path),
          })),
        }
      : null;

  const kexoraPublisher = {
    '@type': 'Organization',
    name: SITE_NAME,
    url: `${CANONICAL_ORIGIN}/`,
    logo: {
      '@type': 'ImageObject',
      url: DEFAULT_LOGO_URL,
    },
  };

  if (route.path === '/news') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': ['CollectionPage', 'Blog'],
          '@id': `${canonicalUrl}#blog`,
          name: route.title,
          description: route.description,
          url: canonicalUrl,
          publisher: kexoraPublisher,
        },
        ...(breadcrumbNode ? [breadcrumbNode] : []),
      ],
    };
  }

  if (route.path === '/news/soniclet') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BlogPosting',
          '@id': `${canonicalUrl}#article`,
          headline: route.label,
          description: route.description,
          url: canonicalUrl,
          image: DEFAULT_OG_IMAGE,
          datePublished: route.datePublished || SONICLET_ARTICLE_META.datePublished,
          dateModified: route.dateModified || SONICLET_ARTICLE_META.dateModified,
          author: {
            '@type': 'Organization',
            name: route.authorName || SONICLET_ARTICLE_META.author,
            url: `${CANONICAL_ORIGIN}/`,
          },
          publisher: kexoraPublisher,
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': canonicalUrl,
          },
        },
        {
          '@type': 'SoftwareApplication',
          '@id': `${canonicalUrl}#software`,
          name: 'Soniclet Music Player',
          operatingSystem: 'Android',
          applicationCategory: 'MultimediaApplication',
          description: route.description,
          url: canonicalUrl,
          installUrl: SONICLET_PLAY_STORE_URL,
          downloadUrl: SONICLET_PLAY_STORE_URL,
          image: DEFAULT_OG_IMAGE,
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'INR',
          },
          author: {
            '@type': 'Organization',
            name: SITE_NAME,
            url: `${CANONICAL_ORIGIN}/`,
          },
          publisher: kexoraPublisher,
        },
        {
          '@type': 'FAQPage',
          '@id': `${canonicalUrl}#faq`,
          mainEntity: SONICLET_FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
        ...(breadcrumbNode ? [breadcrumbNode] : []),
      ],
    };
  }

  if (route.serviceSlug) {
    const service = getServiceBySlug(route.serviceSlug);
    if (service) {
      const tiers = getServiceTiers(service.id);
      return {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Service',
            '@id': `${canonicalUrl}#service`,
            name: service.title,
            serviceType: service.pillarName,
            description: service.seoDescription,
            url: canonicalUrl,
            provider: kexoraPublisher,
            areaServed: ['India', 'Worldwide'],
            offers: {
              '@type': 'AggregateOffer',
              priceCurrency: 'INR',
              lowPrice: String(tiers.basic.kexoraPriceInr),
              highPrice: String(tiers.premium.kexoraPriceInr),
              offerCount: '3',
            },
          },
          {
            '@type': 'FAQPage',
            '@id': `${canonicalUrl}#faq`,
            mainEntity: service.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          },
          ...(breadcrumbNode ? [breadcrumbNode] : []),
        ],
      };
    }
  }

  if (breadcrumbNode) {
    return {
      '@context': 'https://schema.org',
      ...breadcrumbNode,
    };
  }

  return null;
}

function levenshteinDistance(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

export function getSuggestedRoutes(badPath: string, limit = 3): SeoRouteDefinition[] {
  const clean = normalizePathname(badPath).replace(/^\//, '');
  if (!clean) return SEO_ROUTES.slice(0, limit);

  const tokens = clean.split(/[-_/]+/).filter(Boolean);

  const scored = SEO_ROUTES.filter((r) => r.path !== '/').map((route) => {
    const routeClean = route.path.replace(/^\//, '');
    const dist = levenshteinDistance(clean, routeClean);
    const labelLower = route.label.toLowerCase();
    let bonus = 0;
    for (const token of tokens) {
      if (token.length >= 2 && (routeClean.includes(token) || labelLower.includes(token))) {
        bonus += 6;
      }
    }
    const maxLen = Math.max(clean.length, routeClean.length, 1);
    const similarity = (1 - dist / maxLen) * 10 + bonus;
    return { route, similarity };
  });

  scored.sort((a, b) => b.similarity - a.similarity);
  return scored.slice(0, limit).map((s) => s.route);
}

export function isKnownValidPath(pathname: string): boolean {
  return resolveRoute(pathname).status === 'ok';
}

export interface IndexingTask {
  id: string;
  day: string;
  title: string;
  detail: string;
  copyValue?: string;
  copyLabel?: string;
}

export const SEVEN_DAY_INDEXING_PLAN: IndexingTask[] = [
  {
    id: 'day-1-https',
    day: 'Day 1',
    title: 'Enforce HTTPS & Apex Domain (kexora.in)',
    detail:
      'In Cloudflare DNS & Rules, enforce Always Use HTTPS on kexora.in and 301-redirect www and trailing-slash variants to clean apex HTTPS URLs on https://kexora.in.',
    copyValue: 'https://kexora.in/',
    copyLabel: 'Copy Canonical URL',
  },
  {
    id: 'day-2-gsc-sitemap',
    day: 'Day 2',
    title: 'Verify Domain Property & Submit XML Sitemap',
    detail:
      'Add kexora.in as a Domain Property in Google Search Console (DNS TXT record), then submit the full 12-URL sitemap under Indexing → Sitemaps.',
    copyValue: 'https://kexora.in/sitemap.xml',
    copyLabel: 'Copy Sitemap URL',
  },
  {
    id: 'day-3-inspect-core',
    day: 'Day 3',
    title: 'Request Priority Indexing on Top 5 Commercial Pages',
    detail:
      'Use Google Search Console URL Inspection → Test Live URL → Request Indexing for /, /services, /pricing, /about-us, and /contact. Static HTTP 200 HTML guarantees instant rendering.',
    copyValue: 'https://kexora.in/services',
    copyLabel: 'Copy Services URL',
  },
  {
    id: 'day-4-sitename-favicon',
    day: 'Day 4',
    title: 'Verify "Kexora" Site Name & Square Favicon Crawl',
    detail:
      'Run https://kexora.in/ through Google Rich Results Test to confirm WebSite.name = "Kexora", matching canonical https://kexora.in/, and accessible /favicon.ico + /favicon-96x96.png.',
    copyValue: 'https://kexora.in/favicon-96x96.png',
    copyLabel: 'Copy Favicon URL',
  },
  {
    id: 'day-5-inspect-tools',
    day: 'Day 5',
    title: 'Index Tool Pages, News Hub & Soniclet Feature Blog',
    detail:
      'Request indexing for /our-tools, /news, and /news/soniclet in GSC, and import your verified property into Bing Webmaster Tools (which also feeds DuckDuckGo & AI Search via llms.txt).',
    copyValue: 'https://kexora.in/news/soniclet',
    copyLabel: 'Copy Soniclet URL',
  },
  {
    id: 'day-6-404-audit',
    day: 'Day 6',
    title: 'Audit Robots, Soft-404s & Crawl Stats',
    detail:
      'Check GSC Pages report to confirm zero Soft-404 errors, confirm /robots.txt fetches cleanly, and verify invalid URLs return true HTTP 404 with noindex protection.',
    copyValue: 'https://kexora.in/robots.txt',
    copyLabel: 'Copy Robots URL',
  },
  {
    id: 'day-7-serp-check',
    day: 'Day 7',
    title: 'Confirm Full Indexing & Branded Site Name on Google',
    detail:
      'Search "site:kexora.in" and "Kexora" on Google to verify all 12 HTTPS pages are indexed, the square Kexora emblem replaces the globe icon, and Site Name updates from kexora.in to Kexora.',
    copyValue: 'site:kexora.in',
    copyLabel: 'Copy Search Query',
  },
];

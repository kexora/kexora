import fs from 'fs';
import path from 'path';

const CANONICAL_ORIGIN = 'https://kexora.in';
const DEFAULT_OG_IMAGE = `${CANONICAL_ORIGIN}/og-image.jpg`;
const DEFAULT_LOGO_URL = `${CANONICAL_ORIGIN}/favicon-512x512.png`;
const SONICLET_PLAY_STORE_URL = '[PASTE_YOUR_SONICLET_PLAY_STORE_URL_HERE]';
const DIST_DIR = path.resolve(process.cwd(), 'dist');
const INDEX_HTML_PATH = path.join(DIST_DIR, 'index.html');

const KEXORA_PUBLISHER = {
  '@type': 'Organization',
  name: 'Kexora',
  url: `${CANONICAL_ORIGIN}/`,
  logo: {
    '@type': 'ImageObject',
    url: DEFAULT_LOGO_URL,
  },
};

const SONICLET_FAQS = [
  {
    question: 'Does Soniclet Music Player work 100% offline without an internet connection?',
    answer:
      'Yes. Soniclet is engineered as a true offline-first Android music player. Library scanning, 32-bit Hi-Res playback, 10-Band EQ, Car Drive Mode, Video-to-M4A audio extraction, Smart Duplicate Cleaner, and all 7 home screen widgets run completely locally on your device with zero internet requirement. Internet access is only used if you voluntarily open the optional Live Radio section.',
  },
  {
    question: 'Where can I download Soniclet Music Player for Android?',
    answer:
      'Soniclet Music Player is officially published by Kexora on the Google Play Store. You can install it directly using any "Download on Google Play" button on this page to receive verified builds and automatic updates.',
  },
  {
    question: 'How does the built-in Video to M4A audio extractor work?',
    answer:
      'Open the Video to M4A tool inside Soniclet, pick any local MP4, MKV, WebM, or MOV video, optionally trim the start and end points, choose your preferred bitrate (128k, 192k, 256k, or 320k), and tap Extract. When the video already contains AAC audio, Soniclet performs a fast stream copy in seconds and automatically embeds a video frame as album cover art.',
  },
  {
    question: 'Will Soniclet mix my phone call recordings and WhatsApp voice notes into my songs?',
    answer:
      'No. Soniclet includes automatic Call Recordings and WhatsApp voice note separation plus a configurable Short Clip/Ringtone duration filter. Voice memos stay isolated outside your main music queue unless you explicitly browse the recordings section.',
  },
  {
    question: 'Which audio formats and Hi-Res bit depths does Soniclet support?',
    answer:
      'Soniclet plays MP3, M4A, FLAC, WAV, AAC, OGG, and OPUS files, including 24-bit and 32-bit Hi-Res lossless audio, paired with a studio-grade 10-Band Equalizer, Bass Boost, and Reverb presets.',
  },
  {
    question: 'Does Soniclet collect personal data, show ads, or upload my audio files?',
    answer:
      'Never. Soniclet has zero ads and follows a strict zero-data-collection privacy architecture. Your songs, playlists, hidden vaults, extracted M4A files, and EQ settings remain strictly on your device—nothing is uploaded to Kexora or any third-party server.',
  },
  {
    question: 'How do I customize the 7 Soniclet home screen widgets?',
    answer:
      'Long-press any empty space on your Android home screen, open Widgets, select Soniclet, and place any of the 7 styles (Tiny 1×1 through Studio Pro 4×3) onto your wallpaper. Inside Soniclet Widget Settings, you can switch themes and fine-tune corner roundness to match your setup.',
  },
];

const ROUTES = [
  {
    path: '/',
    tabTitle: 'Kexora',
    title: 'Kexora — Web Design, App, Game & AI-SEO Agency',
    description:
      'Kexora builds custom websites, mobile apps, 2D/3D games, AI-SEO systems, and business registrations with 0.3s load speeds and transparent pricing.',
    ogType: 'website',
    schemaKind: 'root',
    breadcrumbs: [{ name: 'Home', path: '/' }],
  },
  {
    path: '/services',
    tabTitle: 'Services | Kexora',
    title: 'Services — Web, App, Game Development & AI-SEO | Kexora',
    description:
      'Explore 24 digital engineering services from Kexora including custom web development, multi-vendor e-commerce, Android/iOS apps, game dev, SEO, and GST/ISO registration.',
    ogType: 'website',
    schemaKind: 'breadcrumb',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
    ],
  },
  {
    path: '/pricing',
    tabTitle: 'Pricing | Kexora',
    title: 'Pricing Plans — Transparent 3-Tier Agency Rates | Kexora',
    description:
      'Compare Basic, Standard, and Premium pricing in INR and USD across all 24 Kexora web, app, game, branding, and SEO services with instant live quotations.',
    ogType: 'website',
    schemaKind: 'breadcrumb',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Pricing Plan', path: '/pricing' },
    ],
  },
  {
    path: '/our-tools',
    tabTitle: 'Tools | Kexora',
    title: 'Our Tools — Free Privacy-First Browser Utilities | Kexora',
    description:
      'Use free in-browser tools from Kexora: WhatsApp Chat Reader, Live AI SEO Auditor, Project Cost Estimator, and Schema.org JSON-LD Builder with zero server uploads.',
    ogType: 'website',
    schemaKind: 'breadcrumb',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Tools', path: '/our-tools' },
    ],
  },
  {
    path: '/our-tools/whatsapp-reader',
    tabTitle: 'WhatsApp Reader | Kexora',
    title: 'WhatsApp Chat Export Reader — Free Local Viewer | Kexora',
    description:
      'Read and filter exported WhatsApp .txt chat logs privately inside your browser memory with zero cloud uploads, instant keyword search, and sender filters.',
    ogType: 'website',
    schemaKind: 'breadcrumb',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Tools', path: '/our-tools' },
      { name: 'WhatsApp Message Reader', path: '/our-tools/whatsapp-reader' },
    ],
  },
  {
    path: '/our-tools/seo-audit',
    tabTitle: 'SEO Audit | Kexora',
    title: 'AI SEO & Core Web Vitals Auditor — Live Domain Scan | Kexora',
    description:
      'Audit any website for Core Web Vitals (LCP, CLS), meta tags, and Schema.org sitelink readiness with actionable recommendations from Kexora.',
    ogType: 'website',
    schemaKind: 'breadcrumb',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Tools', path: '/our-tools' },
      { name: 'AI SEO Auditor', path: '/our-tools/seo-audit' },
    ],
  },
  {
    path: '/our-tools/cost-calculator',
    tabTitle: 'Cost Estimator | Kexora',
    title: 'Website & App Cost Estimator — INR & USD Calculator | Kexora',
    description:
      'Calculate transparent setup costs, timelines, and retainers for custom websites, mobile apps, games, and e-commerce stores in INR and USD.',
    ogType: 'website',
    schemaKind: 'breadcrumb',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Tools', path: '/our-tools' },
      { name: 'Cost & Speed Estimator', path: '/our-tools/cost-calculator' },
    ],
  },
  {
    path: '/our-tools/schema-generator',
    tabTitle: 'Schema Builder | Kexora',
    title: 'Schema.org JSON-LD Generator — Google Rich Results | Kexora',
    description:
      'Generate Google-compliant Organization, ProfessionalService, and WebSite JSON-LD structured data to strengthen Site Names and SERP sitelinks.',
    ogType: 'website',
    schemaKind: 'breadcrumb',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Tools', path: '/our-tools' },
      { name: 'Schema.org Builder', path: '/our-tools/schema-generator' },
    ],
  },
  {
    path: '/about-us',
    tabTitle: 'About | Kexora',
    title: 'About Us — Leadership, Engineering & Vision | Kexora',
    description:
      'Meet Rajan Singh (CEO) and Aditya Singh (CTO) at Kexora. Learn how our studio delivers 0.3s custom websites, apps, and SEO globally.',
    ogType: 'website',
    schemaKind: 'breadcrumb',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about-us' },
    ],
  },
  {
    path: '/news',
    tabTitle: 'News | Kexora',
    title: 'News & Releases — Official Product Launches by Kexora',
    description:
      'Explore official product releases from Kexora, including Soniclet Music Player — our 100% offline, zero-ad Material 3 Android Hi-Res music player.',
    ogType: 'website',
    schemaKind: 'news-hub',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'News', path: '/news' },
    ],
  },
  {
    path: '/news/soniclet',
    tabTitle: 'Soniclet | Kexora',
    headline: 'Soniclet Music Player by Kexora — Pure Material 3, 100% Offline, Zero Ads',
    title: 'Soniclet Music Player by Kexora — Pure Material 3, 100% Offline, Zero Ads',
    description:
      'Discover Soniclet Music Player by Kexora: 100% offline Android Hi-Res audio player with Video-to-M4A extractor, Drive Mode, 7 Material 3 widgets, 10-Band EQ, and zero ads.',
    ogType: 'article',
    schemaKind: 'soniclet-blog',
    datePublished: '2026-12-01',
    dateModified: '2026-12-05',
    authorName: 'Team Kexora',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'News', path: '/news' },
      { name: 'Soniclet', path: '/news/soniclet' },
    ],
  },
  {
    path: '/contact',
    tabTitle: 'Contact | Kexora',
    title: 'Contact Us — Start Your Web, App or SEO Project | Kexora',
    description:
      'Request a custom quotation or speak directly with Kexora leadership via contact@kexora.in for websites, mobile apps, games, and SEO campaigns.',
    ogType: 'website',
    schemaKind: 'breadcrumb',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact Us', path: '/contact' },
    ],
  },
];

function escapeHtmlAttr(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function getCanonicalUrl(routePath) {
  const normalized = routePath.trim().replace(/\/+$/, '');
  if (!normalized || normalized === '/') {
    return `${CANONICAL_ORIGIN}/`;
  }
  return `${CANONICAL_ORIGIN}${normalized.startsWith('/') ? normalized : `/${normalized}`}`;
}

function buildRouteJsonLd(route, canonicalUrl) {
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

  if (route.schemaKind === 'news-hub') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': ['CollectionPage', 'Blog'],
          '@id': `${canonicalUrl}#blog`,
          name: route.title,
          description: route.description,
          url: canonicalUrl,
          publisher: KEXORA_PUBLISHER,
        },
        ...(breadcrumbNode ? [breadcrumbNode] : []),
      ],
    };
  }

  if (route.schemaKind === 'soniclet-blog') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BlogPosting',
          '@id': `${canonicalUrl}#article`,
          headline: route.headline || route.title,
          description: route.description,
          url: canonicalUrl,
          image: DEFAULT_OG_IMAGE,
          datePublished: route.datePublished || '2026-12-01',
          dateModified: route.dateModified || '2026-12-05',
          author: {
            '@type': 'Organization',
            name: route.authorName || 'Team Kexora',
            url: `${CANONICAL_ORIGIN}/`,
          },
          publisher: KEXORA_PUBLISHER,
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
            name: 'Kexora',
            url: `${CANONICAL_ORIGIN}/`,
          },
          publisher: KEXORA_PUBLISHER,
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

  if (breadcrumbNode) {
    return {
      '@context': 'https://schema.org',
      ...breadcrumbNode,
    };
  }

  return null;
}

function buildRouteHtml(baseHtml, route) {
  const canonicalUrl = getCanonicalUrl(route.path);
  const escapedTabTitle = escapeHtmlAttr(route.tabTitle || route.title);
  const escapedTitle = escapeHtmlAttr(route.title);
  const escapedDesc = escapeHtmlAttr(route.description);

  const jsonLdPayload = buildRouteJsonLd(route, canonicalUrl);
  const routeJsonLdTag = jsonLdPayload
    ? `<script type="application/ld+json" data-kexora-route-ld="true">${JSON.stringify(jsonLdPayload)}</script>`
    : '';

  let html = baseHtml.replace(
    /<script type="application\/ld\+json" data-kexora-route-ld="true">[\s\S]*?<\/script>/g,
    ''
  );
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapedTabTitle}</title>`);
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta name="description" content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapedDesc}" />`
  );
  html = html.replace(
    /<meta property="og:type" content="[^"]*"\s*\/>/,
    `<meta property="og:type" content="${route.ogType}" />`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapedTitle}" />`
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapedDesc}" />`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapedTitle}" />`
  );
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${escapedDesc}" />`
  );
  if (html.includes('<!-- KEXORA_ROUTE_JSONLD -->')) {
    html = html.replace('<!-- KEXORA_ROUTE_JSONLD -->', routeJsonLdTag);
  } else if (routeJsonLdTag) {
    html = html.replace('</head>', `    ${routeJsonLdTag}\n  </head>`);
  }

  return html;
}

if (!fs.existsSync(INDEX_HTML_PATH)) {
  console.error('prerender-routes: dist/index.html not found. Run vite build first.');
  process.exit(1);
}

// Clean stale removed sub-article directories/files in dist/news before writing fresh routes
const distNewsDir = path.join(DIST_DIR, 'news');
if (fs.existsSync(distNewsDir)) {
  fs.rmSync(distNewsDir, { recursive: true, force: true });
}

const baseHtml = fs.readFileSync(INDEX_HTML_PATH, 'utf-8');
let generatedCount = 0;

// Clean root index.html placeholder while keeping canonical https://kexora.in/
const rootRoute = ROUTES.find((r) => r.path === '/');
if (rootRoute) {
  fs.writeFileSync(INDEX_HTML_PATH, buildRouteHtml(baseHtml, rootRoute), 'utf-8');
}

// Output flat HTML files (e.g. dist/news.html, dist/news/soniclet.html)
// so Cloudflare Workers / Static Assets serve clean non-trailing-slash URLs directly with HTTP 200.
for (const route of ROUTES) {
  if (route.path === '/') continue;
  const cleanRelPath = route.path.replace(/^\/+|\/+$/g, '');
  const routeHtml = buildRouteHtml(baseHtml, route);
  const targetFile = path.join(DIST_DIR, `${cleanRelPath}.html`);
  fs.mkdirSync(path.dirname(targetFile), { recursive: true });
  fs.writeFileSync(targetFile, routeHtml, 'utf-8');

  // Remove any legacy nested <route>/index.html that would cause trailing-slash redirects on Cloudflare
  const legacyNestedIndex = path.join(DIST_DIR, cleanRelPath, 'index.html');
  if (fs.existsSync(legacyNestedIndex)) {
    fs.rmSync(legacyNestedIndex, { force: true });
  }
  generatedCount++;
}

fs.writeFileSync(path.join(DIST_DIR, '.nojekyll'), '', 'utf-8');

console.log(
  `[Kexora SEO Build] Generated ${generatedCount} flat Cloudflare-ready HTTP-200 HTML files + root index.html in dist/ (${ROUTES.length} total canonical routes).`
);

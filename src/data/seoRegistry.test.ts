import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  CANONICAL_ORIGIN,
  SEO_ROUTES,
  getCanonicalUrl,
  resolveRoute,
  getRouteSeo,
  getRouteStructuredData,
  getSuggestedRoutes,
  getTabTitleForPath,
  isKnownValidPath,
  SEVEN_DAY_INDEXING_PLAN,
} from './seoRegistry';
import {
  KEXORA_AUTHOR_BIO_LINKS,
  PUBLISHED_BLOG_POSTS,
  SONICLET_FAQS,
  SONICLET_PLAY_STORE_URL,
  SONICLET_TOC_ITEMS,
} from './sonicletNewsData';
import { SERVICE_CATALOG } from './servicesCatalog';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..', '..');

// 1. Canonical configuration, origin hygiene & route coverage
assert.equal(CANONICAL_ORIGIN, 'https://kexora.in');
assert.equal(SERVICE_CATALOG.length, 24, 'Expected exactly 24 service detail entries');
assert.equal(
  SEO_ROUTES.length,
  32,
  'Expected 32 canonical routes (7 core + /news/soniclet + 24 services)'
);
assert.equal(
  PUBLISHED_BLOG_POSTS.length,
  1,
  'Expected /news and Home to list only real published posts (currently 1: Soniclet)'
);
for (const post of PUBLISHED_BLOG_POSTS) {
  assert.ok(post.slug && post.path.startsWith('/news/'), `Invalid blog post path: ${post.path}`);
  assert.ok(post.shortTitle && post.excerpt && post.category, `Missing metadata on blog post ${post.slug}`);
  assert.ok(post.publishedDate && post.updatedDate && post.readTime, `Missing dates/readTime on ${post.slug}`);
  assert.ok(post.author && post.authorRole, `Missing author metadata on ${post.slug}`);
  assert.ok(post.highlights.length >= 2, `Expected at least 2 highlight micro-tags on ${post.slug}`);
}
for (const link of KEXORA_AUTHOR_BIO_LINKS) {
  assert.ok(link.href && link.href !== '#', `Author bio link ${link.id} must not be empty or '#'`);
}
assert.equal(SONICLET_TOC_ITEMS.length, 9, 'Expected 9 anchored TOC sections on /news/soniclet');

// Homepage canonical must be strictly https://kexora.in/
const homeRoute = SEO_ROUTES.find((r) => r.path === '/');
assert.ok(homeRoute, 'Expected root homepage route in SEO_ROUTES');
assert.equal(getCanonicalUrl(homeRoute.path), 'https://kexora.in/');

// Every other route canonical must start with https://kexora.in/ and MUST NOT end with /
// Every browser tab title must use clean " | " format with zero "·" or "—" separators
const EXPECTED_STATIC_TAB_TITLES: Record<string, string> = {
  '/': 'Kexora',
  '/services': 'Services | Kexora',
  '/pricing': 'Pricing | Kexora',
  '/our-tools': 'Tools | Kexora',
  '/about-us': 'About | Kexora',
  '/contact': 'Contact | Kexora',
  '/news': 'News | Kexora',
  '/news/soniclet': 'Soniclet | Kexora',
  ...Object.fromEntries(SERVICE_CATALOG.map((srv) => [srv.path, srv.tabTitle])),
};

for (const route of SEO_ROUTES) {
  assert.equal(
    route.tabTitle.includes('·'),
    false,
    `Route ${route.path} tabTitle must not contain middle dot (·): ${route.tabTitle}`
  );
  assert.equal(
    route.tabTitle.includes('—'),
    false,
    `Route ${route.path} tabTitle must not contain em dash (—): ${route.tabTitle}`
  );
  assert.equal(
    getTabTitleForPath(route.path),
    route.tabTitle,
    `getTabTitleForPath(${route.path}) must match route.tabTitle`
  );
  assert.ok(
    EXPECTED_STATIC_TAB_TITLES[route.path],
    `Unexpected route not in EXPECTED_STATIC_TAB_TITLES: ${route.path}`
  );
  assert.equal(
    route.tabTitle,
    EXPECTED_STATIC_TAB_TITLES[route.path],
    `Unexpected tabTitle for ${route.path}`
  );

  const canonical = getCanonicalUrl(route.path);
  assert.equal(canonical.startsWith('http://'), false, `Route ${route.path} must not use http://`);
  assert.equal(
    canonical.includes('www.kexora.in'),
    false,
    `Route ${route.path} must not use www.kexora.in`
  );
  if (route.path === '/') {
    assert.equal(canonical, 'https://kexora.in/');
  } else {
    assert.ok(
      canonical.startsWith('https://kexora.in/'),
      `Expected ${route.path} canonical (${canonical}) to start with https://kexora.in/`
    );
    assert.equal(
      canonical.endsWith('/'),
      false,
      `Expected non-root route ${route.path} canonical (${canonical}) to have NO trailing slash`
    );
    assert.equal(
      route.path.endsWith('/'),
      false,
      `Expected SEO_ROUTES path ${route.path} to have NO trailing slash`
    );
  }
}
assert.equal(getTabTitleForPath('/non-existent-route'), 'Page Not Found | Kexora');

// 2. Valid routes, trailing-slash variants, .html variants & aliases resolve cleanly without 404
const homeRes = resolveRoute('/');
assert.equal(homeRes.status, 'ok');
if (homeRes.status === 'ok') {
  assert.equal(homeRes.tab, 'home');
  assert.equal(homeRes.canonicalPath, '/');
}

const aliasRes = resolveRoute('/contact-us/');
assert.equal(aliasRes.status, 'ok');
if (aliasRes.status === 'ok') {
  assert.equal(aliasRes.tab, 'contact');
  assert.equal(aliasRes.canonicalPath, '/contact');
}

const trailingSlashCases: Array<{ input: string; expected: string }> = [
  { input: '/contact/', expected: '/contact' },
  { input: '/pricing/', expected: '/pricing' },
  { input: '/services/', expected: '/services' },
  { input: '/about-us/', expected: '/about-us' },
  { input: '/news/', expected: '/news' },
  { input: '/news/soniclet/', expected: '/news/soniclet' },
  { input: '/soniclet/', expected: '/news/soniclet' },
  { input: '/our-tools/', expected: '/our-tools' },
  { input: '/contact.html', expected: '/contact' },
  { input: '/news/soniclet.html', expected: '/news/soniclet' },
  { input: '/our-tools.html', expected: '/our-tools' },
];
for (const tc of trailingSlashCases) {
  const res = resolveRoute(tc.input);
  assert.equal(res.status, 'ok', `Expected ${tc.input} to resolve cleanly without 404`);
  if (res.status === 'ok') {
    assert.equal(res.canonicalPath, tc.expected, `Expected ${tc.input} -> ${tc.expected}`);
  }
}

// Verify /news/soniclet resolves with exact metadata
const sonicletHubRes = resolveRoute('/news/soniclet');
assert.equal(sonicletHubRes.status, 'ok');
if (sonicletHubRes.status === 'ok') {
  assert.equal(sonicletHubRes.tab, 'news');
  assert.equal(sonicletHubRes.newsSection, 'soniclet');
  assert.equal(sonicletHubRes.canonicalPath, '/news/soniclet');
}

const sonicletSeo = getRouteSeo('news', null, 'soniclet');
assert.equal(sonicletSeo.path, '/news/soniclet');
assert.equal(sonicletSeo.tabTitle, 'Soniclet | Kexora');
assert.equal(sonicletSeo.schemaType, 'BlogPosting');

const toolsHubRes = resolveRoute('/our-tools');
assert.equal(toolsHubRes.status, 'ok');
if (toolsHubRes.status === 'ok') {
  assert.equal(toolsHubRes.tab, 'tools');
  assert.equal(toolsHubRes.toolSlug, null);
}

// Verify all 24 /services/<slug> routes (clean, trailing slash, .html) + runtime Service/FAQPage JSON-LD
for (const srv of SERVICE_CATALOG) {
  for (const variant of [srv.path, `${srv.path}/`, `${srv.path}.html`]) {
    const srvRes = resolveRoute(variant);
    assert.equal(srvRes.status, 'ok', `Expected ${variant} to resolve cleanly`);
    if (srvRes.status === 'ok') {
      assert.equal(srvRes.tab, 'services');
      assert.equal(srvRes.serviceSlug, srv.slug);
      assert.equal(srvRes.canonicalPath, srv.path);
    }
  }

  const srvSeo = getRouteSeo('services', null, null, srv.slug);
  assert.equal(srvSeo.path, srv.path);
  assert.equal(srvSeo.tabTitle, srv.tabTitle);
  assert.equal(srvSeo.schemaType, 'Service');

  const srvSchema = getRouteStructuredData(srv.path) as {
    '@graph': Record<string, unknown>[];
  } | null;
  assert.ok(srvSchema && Array.isArray(srvSchema['@graph']), `${srv.path} must emit JSON-LD @graph`);
  assert.ok(
    srvSchema['@graph'].some((n) => n['@type'] === 'Service'),
    `${srv.path} JSON-LD must include Service`
  );
  assert.ok(
    srvSchema['@graph'].some((n) => n['@type'] === 'FAQPage'),
    `${srv.path} JSON-LD must include FAQPage`
  );
  assert.ok(
    srvSchema['@graph'].some((n) => n['@type'] === 'BreadcrumbList'),
    `${srv.path} JSON-LD must include BreadcrumbList`
  );
}

// 3. Invalid paths, invalid tool/service slugs, and deleted/unknown news slugs return real 404 (no Soft-404!)
for (const badPath of [
  '/wrong-way-page',
  '/our-tools/non-existent-tool',
  '/our-tools/seo-audit',
  '/our-tools/whatsapp-reader',
  '/our-tools/cost-calculator',
  '/our-tools/schema-generator',
  '/services/non-existent-service',
  '/services/seo-optimization/extra-segment',
  '/news/non-existent-post',
  '/news/custom-code-vs-cms-2026',
  '/news/soniclet/extract-m4a-audio-from-video-offline-android',
  '/news/soniclet/drive-mode-safer-car-music-controls',
  '/news/soniclet/non-existent-guide',
]) {
  const res = resolveRoute(badPath);
  assert.equal(res.status, 'error', `Expected ${badPath} to return error`);
  if (res.status === 'error') {
    assert.equal(res.errorCode, 404);
  }
  assert.equal(isKnownValidPath(badPath), false);
  assert.equal(getTabTitleForPath(badPath), 'Page Not Found | Kexora');
}

// 4. Explicit 403 and 500 error preview routes
const res403 = resolveRoute('/403');
assert.equal(res403.status, 'error');
if (res403.status === 'error') assert.equal(res403.errorCode, 403);

const res500 = resolveRoute('/500');
assert.equal(res500.status, 'error');
if (res500.status === 'error') assert.equal(res500.errorCode, 500);

// 5. Fuzzy suggestion matcher recommends closest valid route for typos
const pricingSuggestions = getSuggestedRoutes('/pricng');
assert.equal(pricingSuggestions[0].path, '/pricing');

const servicesSuggestions = getSuggestedRoutes('/servce');
assert.equal(servicesSuggestions[0].path, '/services');

// 6. Metadata, Structured Data & 7-Day indexing plan validation
const pricingSeo = getRouteSeo('pricing', null);
assert.ok(pricingSeo.title.includes('Kexora'));
assert.equal(pricingSeo.breadcrumbs.length, 2);
assert.equal(SEVEN_DAY_INDEXING_PLAN.length, 7);

// Validate /news structured data (CollectionPage + Blog + BreadcrumbList)
const newsSchema = getRouteStructuredData('/news') as { '@graph': Record<string, unknown>[] } | null;
assert.ok(newsSchema && Array.isArray(newsSchema['@graph']), '/news must emit JSON-LD @graph');
assert.ok(
  newsSchema['@graph'].some((n) => Array.isArray(n['@type']) && n['@type'].includes('Blog')),
  '/news JSON-LD must include Blog / CollectionPage'
);
assert.ok(
  newsSchema['@graph'].some((n) => n['@type'] === 'BreadcrumbList'),
  '/news JSON-LD must include BreadcrumbList'
);

// Validate /news/soniclet structured data (BlogPosting + SoftwareApplication + FAQPage + BreadcrumbList)
const sonicletSchema = getRouteStructuredData('/news/soniclet') as {
  '@graph': Record<string, unknown>[];
} | null;
assert.ok(
  sonicletSchema && Array.isArray(sonicletSchema['@graph']),
  '/news/soniclet must emit JSON-LD @graph'
);
const blogPostingNode = sonicletSchema['@graph'].find((n) => n['@type'] === 'BlogPosting');
assert.ok(blogPostingNode, '/news/soniclet JSON-LD must include BlogPosting');
assert.ok(
  blogPostingNode.datePublished && blogPostingNode.dateModified,
  '/news/soniclet BlogPosting must include datePublished and dateModified'
);

const softwareNode = sonicletSchema['@graph'].find((n) => n['@type'] === 'SoftwareApplication');
assert.ok(softwareNode, '/news/soniclet JSON-LD must include SoftwareApplication');
assert.equal(softwareNode.name, 'Soniclet Music Player');
assert.equal(softwareNode.operatingSystem, 'Android');
assert.equal(softwareNode.applicationCategory, 'MultimediaApplication');
assert.equal(softwareNode.installUrl, SONICLET_PLAY_STORE_URL);
assert.equal(softwareNode.downloadUrl, SONICLET_PLAY_STORE_URL);

const faqNode = sonicletSchema['@graph'].find((n) => n['@type'] === 'FAQPage');
assert.ok(faqNode, '/news/soniclet JSON-LD must include FAQPage');
assert.equal(
  Array.isArray(faqNode.mainEntity) ? faqNode.mainEntity.length : 0,
  SONICLET_FAQS.length,
  '/news/soniclet FAQPage must match SONICLET_FAQS 1:1'
);

const sonicletBreadcrumb = sonicletSchema['@graph'].find((n) => n['@type'] === 'BreadcrumbList');
assert.ok(sonicletBreadcrumb, '/news/soniclet JSON-LD must include BreadcrumbList');

// 7. JobPosting JSON-LD structured data validation (prevents GSC missing-field issues)
function extractJsonLdBlocks(html: string): unknown[] {
  const blocks: unknown[] = [];
  const regex = /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(html)) !== null) {
    const raw = match[1].trim();
    if (!raw) continue;
    blocks.push(JSON.parse(raw));
  }
  return blocks;
}

function collectJobPostingNodes(
  node: unknown,
  out: Record<string, unknown>[] = []
): Record<string, unknown>[] {
  if (!node || typeof node !== 'object') return out;
  if (Array.isArray(node)) {
    for (const item of node) collectJobPostingNodes(item, out);
    return out;
  }
  const record = node as Record<string, unknown>;
  const typeVal = record['@type'];
  const isJobPosting =
    typeVal === 'JobPosting' ||
    (Array.isArray(typeVal) && typeVal.includes('JobPosting'));
  if (isJobPosting) {
    out.push(record);
  }
  for (const value of Object.values(record)) {
    if (value && typeof value === 'object') {
      collectJobPostingNodes(value, out);
    }
  }
  return out;
}

function assertValidJobPostingSchema(job: Record<string, unknown>, sourceLabel: string) {
  const rawLocation = job.jobLocation;
  const locations = Array.isArray(rawLocation) ? rawLocation : rawLocation ? [rawLocation] : [];
  assert.ok(locations.length > 0, `${sourceLabel}: JobPosting must define jobLocation`);

  for (const loc of locations) {
    assert.ok(loc && typeof loc === 'object', `${sourceLabel}: jobLocation entry must be an object`);
    const address = (loc as Record<string, unknown>).address as Record<string, unknown> | undefined;
    assert.ok(address && typeof address === 'object', `${sourceLabel}: jobLocation.address is required`);
    assert.ok(
      typeof address.streetAddress === 'string' && address.streetAddress.trim().length > 0,
      `${sourceLabel}: JobPosting missing jobLocation.address.streetAddress`
    );
    assert.ok(
      typeof address.addressRegion === 'string' && address.addressRegion.trim().length > 0,
      `${sourceLabel}: JobPosting missing jobLocation.address.addressRegion`
    );
    assert.ok(
      typeof address.postalCode === 'string' && address.postalCode.trim().length > 0,
      `${sourceLabel}: JobPosting missing jobLocation.address.postalCode`
    );
    assert.ok(
      typeof address.addressLocality === 'string' && address.addressLocality.trim().length > 0,
      `${sourceLabel}: JobPosting missing jobLocation.address.addressLocality`
    );
    assert.ok(
      typeof address.addressCountry === 'string' && address.addressCountry.trim().length > 0,
      `${sourceLabel}: JobPosting missing jobLocation.address.addressCountry`
    );
  }

  const baseSalary = job.baseSalary as Record<string, unknown> | undefined;
  assert.ok(baseSalary && typeof baseSalary === 'object', `${sourceLabel}: JobPosting missing baseSalary`);
  assert.equal(baseSalary['@type'], 'MonetaryAmount', `${sourceLabel}: baseSalary.@type must be MonetaryAmount`);
  assert.ok(
    typeof baseSalary.currency === 'string' && baseSalary.currency.trim().length > 0,
    `${sourceLabel}: baseSalary.currency is required`
  );
  const salaryValue = baseSalary.value as Record<string, unknown> | undefined;
  assert.ok(salaryValue && typeof salaryValue === 'object', `${sourceLabel}: baseSalary.value is required`);
  const hasNumericSalary =
    typeof salaryValue.value === 'number' ||
    (typeof salaryValue.minValue === 'number' && typeof salaryValue.maxValue === 'number');
  assert.ok(hasNumericSalary, `${sourceLabel}: baseSalary.value must specify numeric value or minValue/maxValue`);
}

// Self-test validator: rejects incomplete JobPosting & accepts complete JobPosting
assert.throws(() =>
  assertValidJobPostingSchema(
    {
      '@type': 'JobPosting',
      jobLocation: {
        '@type': 'Place',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Siwan',
          addressCountry: 'IN',
        },
      },
    },
    'incomplete-job-fixture'
  )
);

assertValidJobPostingSchema(
  {
    '@type': 'JobPosting',
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Studio Road, Siwan',
        addressLocality: 'Siwan',
        addressRegion: 'Bihar',
        postalCode: '841226',
        addressCountry: 'IN',
      },
    },
    baseSalary: {
      '@type': 'MonetaryAmount',
      currency: 'INR',
      value: {
        '@type': 'QuantitativeValue',
        minValue: 15000,
        maxValue: 40000,
        unitText: 'MONTH',
      },
    },
  },
  'valid-job-fixture'
);

// Validate all JSON-LD blocks, clean default <title>, inline title script & canonical tags in index.html
const indexHtmlPath = path.join(REPO_ROOT, 'index.html');
const indexHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
assert.ok(
  indexHtml.includes('<title>Kexora</title>'),
  'index.html must set default <title>Kexora</title>'
);
for (const route of SEO_ROUTES) {
  assert.ok(
    indexHtml.includes(`'${route.tabTitle}'`),
    `index.html synchronous first-paint title script is missing tabTitle "${route.tabTitle}" for ${route.path}`
  );
}
assert.ok(
  indexHtml.includes('<link rel="canonical" href="https://kexora.in/" />'),
  'index.html must declare homepage canonical https://kexora.in/'
);
assert.equal(indexHtml.includes('http://kexora.in'), false, 'index.html must not contain http://kexora.in');
assert.equal(indexHtml.includes('www.kexora.in'), false, 'index.html must not contain www.kexora.in');
const indexJsonLd = extractJsonLdBlocks(indexHtml);
assert.ok(indexJsonLd.length >= 1, 'Expected at least 1 JSON-LD block in index.html');
assert.equal(collectJobPostingNodes(indexJsonLd).length, 0, 'index.html must not emit fake JobPosting');

function escapeHtmlAttrForTest(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// Validate Cloudflare flat HTML prerender output in dist/ when build output exists
const distDir = path.join(REPO_ROOT, 'dist');
if (fs.existsSync(distDir)) {
  for (const route of SEO_ROUTES) {
    const expectedCanonical = getCanonicalUrl(route.path);
    const expectedEscapedTabTitle = escapeHtmlAttrForTest(route.tabTitle);
    const cleanRelPath = route.path.replace(/^\/+|\/+$/g, '');
    const htmlFile =
      route.path === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, `${cleanRelPath}.html`);
    assert.ok(fs.existsSync(htmlFile), `Missing flat prerendered HTML for route ${route.path}: ${htmlFile}`);

    if (route.path !== '/') {
      const legacyNestedIndex = path.join(distDir, cleanRelPath, 'index.html');
      assert.equal(
        fs.existsSync(legacyNestedIndex),
        false,
        `Unexpected nested directory index found at ${legacyNestedIndex} (Cloudflare requires flat HTML files)`
      );
    }

    const routeHtml = fs.readFileSync(htmlFile, 'utf-8');
    assert.ok(
      routeHtml.includes(`<title>${expectedEscapedTabTitle}</title>`),
      `Prerendered ${route.path} <title> mismatch; expected <title>${expectedEscapedTabTitle}</title>`
    );
    assert.ok(
      routeHtml.includes(`<link rel="canonical" href="${expectedCanonical}" />`),
      `Prerendered ${route.path} canonical mismatch; expected ${expectedCanonical}`
    );
    assert.ok(
      routeHtml.includes(`<meta property="og:url" content="${expectedCanonical}" />`),
      `Prerendered ${route.path} og:url mismatch; expected ${expectedCanonical}`
    );
    assert.equal(routeHtml.includes('http://kexora.in'), false, `Prerendered ${route.path} contains http://kexora.in`);
    assert.equal(routeHtml.includes('www.kexora.in'), false, `Prerendered ${route.path} contains www.kexora.in`);

    const blocks = extractJsonLdBlocks(routeHtml);
    assert.ok(blocks.length >= 1, `Expected JSON-LD in prerendered ${route.path}`);
    assert.equal(
      collectJobPostingNodes(blocks).length,
      0,
      `Prerendered ${route.path} must not contain fake JobPosting JSON-LD`
    );

    if (route.path === '/news/soniclet') {
      const rawJson = JSON.stringify(blocks);
      assert.ok(rawJson.includes('"BlogPosting"'), 'Prerendered /news/soniclet missing BlogPosting');
      assert.ok(rawJson.includes('"SoftwareApplication"'), 'Prerendered /news/soniclet missing SoftwareApplication');
      assert.ok(rawJson.includes('"FAQPage"'), 'Prerendered /news/soniclet missing FAQPage');
      assert.ok(rawJson.includes('"BreadcrumbList"'), 'Prerendered /news/soniclet missing BreadcrumbList');
    }

    if (route.serviceSlug) {
      const rawJson = JSON.stringify(blocks);
      assert.ok(rawJson.includes('"Service"'), `Prerendered ${route.path} missing Service JSON-LD`);
      assert.ok(rawJson.includes('"FAQPage"'), `Prerendered ${route.path} missing FAQPage JSON-LD`);
      assert.ok(rawJson.includes('"BreadcrumbList"'), `Prerendered ${route.path} missing BreadcrumbList JSON-LD`);
    }
  }

  // Ensure deleted news sub-article HTML files are NOT present in dist/news/
  const distNewsDir = path.join(distDir, 'news');
  if (fs.existsSync(distNewsDir)) {
    const entries = fs.readdirSync(distNewsDir);
    assert.deepEqual(
      entries,
      ['soniclet.html'],
      `Expected dist/news to contain only ['soniclet.html'], found ${JSON.stringify(entries)}`
    );
  }

  // Ensure dist/services/ contains all 24 flat HTML service pages
  const distServicesDir = path.join(distDir, 'services');
  assert.ok(fs.existsSync(distServicesDir), 'Expected dist/services directory to exist');
  const serviceHtmlEntries = fs.readdirSync(distServicesDir).sort();
  const expectedServiceHtmlEntries = SERVICE_CATALOG.map((s) => `${s.slug}.html`).sort();
  assert.deepEqual(
    serviceHtmlEntries,
    expectedServiceHtmlEntries,
    'Expected dist/services to contain exact 24 flat <slug>.html files'
  );
}

// 8. Verify seoRegistry.ts and scripts/prerender-routes.mjs stay 100% in sync
const prerenderScript = fs.readFileSync(
  path.join(REPO_ROOT, 'scripts', 'prerender-routes.mjs'),
  'utf-8'
);
for (const route of SEO_ROUTES) {
  assert.ok(
    prerenderScript.includes(`path: '${route.path}'`),
    `scripts/prerender-routes.mjs is missing canonical route ${route.path}`
  );
  assert.ok(
    prerenderScript.includes(`tabTitle: '${route.tabTitle}'`),
    `scripts/prerender-routes.mjs tabTitle is out of sync for ${route.path}`
  );
  assert.ok(
    prerenderScript.includes(route.title),
    `scripts/prerender-routes.mjs SEO title is out of sync for ${route.path}`
  );
}

// 9. Verify public/sitemap.xml & public/robots.txt canonical hygiene
const sitemapXml = fs.readFileSync(path.join(REPO_ROOT, 'public', 'sitemap.xml'), 'utf-8');
const sitemapLocs = Array.from(sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => m[1]);
assert.equal(sitemapLocs.length, SEO_ROUTES.length, 'sitemap.xml <loc> count must match SEO_ROUTES');
for (const route of SEO_ROUTES) {
  const expectedLoc = getCanonicalUrl(route.path);
  assert.ok(
    sitemapLocs.includes(expectedLoc),
    `sitemap.xml missing canonical <loc> ${expectedLoc}`
  );
}
assert.equal(sitemapXml.includes('http://kexora.in'), false, 'sitemap.xml must not use http://');
assert.equal(sitemapXml.includes('www.kexora.in'), false, 'sitemap.xml must not use www.kexora.in');

const robotsTxt = fs.readFileSync(path.join(REPO_ROOT, 'public', 'robots.txt'), 'utf-8');
assert.ok(robotsTxt.includes('Allow: /'), 'robots.txt must allow crawling of public routes');
assert.ok(
  robotsTxt.includes('Sitemap: https://kexora.in/sitemap.xml'),
  'robots.txt must reference Sitemap: https://kexora.in/sitemap.xml'
);

console.log(
  `All Kexora SEO registry (${SEO_ROUTES.length} routes), Soniclet JSON-LD, Cloudflare flat HTML canonical, sitemap/robots, JobPosting & 404/403/500 tests passed!`
);

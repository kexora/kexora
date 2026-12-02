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
  getSuggestedRoutes,
  isKnownValidPath,
  SEVEN_DAY_INDEXING_PLAN,
} from './seoRegistry';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..', '..');

// 1. Canonical configuration, origin hygiene & route coverage
assert.equal(CANONICAL_ORIGIN, 'https://kexora.in');
assert.equal(SEO_ROUTES.length, 11, 'Expected 11 canonical routes (7 core + 4 tools)');

// Homepage canonical must be strictly https://kexora.in/
const homeRoute = SEO_ROUTES.find((r) => r.path === '/');
assert.ok(homeRoute, 'Expected root homepage route in SEO_ROUTES');
assert.equal(getCanonicalUrl(homeRoute.path), 'https://kexora.in/');

// Every other route canonical must start with https://kexora.in/ and MUST NOT end with /
for (const route of SEO_ROUTES) {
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
  { input: '/our-tools/', expected: '/our-tools' },
  { input: '/our-tools/seo-audit/', expected: '/our-tools/seo-audit' },
  { input: '/contact.html', expected: '/contact' },
  { input: '/our-tools/seo-audit.html', expected: '/our-tools/seo-audit' },
];
for (const tc of trailingSlashCases) {
  const res = resolveRoute(tc.input);
  assert.equal(res.status, 'ok', `Expected ${tc.input} to resolve cleanly without 404`);
  if (res.status === 'ok') {
    assert.equal(res.canonicalPath, tc.expected, `Expected ${tc.input} -> ${tc.expected}`);
  }
}

const toolRes = resolveRoute('/our-tools/seo-audit');
assert.equal(toolRes.status, 'ok');
if (toolRes.status === 'ok') {
  assert.equal(toolRes.tab, 'tools');
  assert.equal(toolRes.toolSlug, 'seo-audit');
}

// 3. Invalid paths & invalid tool slugs return real 404 (no Soft-404 to home!)
const unknownRes = resolveRoute('/wrong-way-page');
assert.equal(unknownRes.status, 'error');
if (unknownRes.status === 'error') {
  assert.equal(unknownRes.errorCode, 404);
}
assert.equal(isKnownValidPath('/wrong-way-page'), false);

const badToolRes = resolveRoute('/our-tools/non-existent-tool');
assert.equal(badToolRes.status, 'error');
if (badToolRes.status === 'error') {
  assert.equal(badToolRes.errorCode, 404);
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

// 6. Metadata & 7-Day indexing plan validation
const pricingSeo = getRouteSeo('pricing', null);
assert.ok(pricingSeo.title.includes('Kexora'));
assert.equal(pricingSeo.breadcrumbs.length, 2);
assert.equal(SEVEN_DAY_INDEXING_PLAN.length, 7);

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

function collectJobPostingNodes(node: unknown, out: Record<string, unknown>[] = []): Record<string, unknown>[] {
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
  assert.ok(
    locations.length > 0,
    `${sourceLabel}: JobPosting must define jobLocation`
  );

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
  assert.ok(
    baseSalary && typeof baseSalary === 'object',
    `${sourceLabel}: JobPosting missing baseSalary`
  );
  assert.equal(
    baseSalary['@type'],
    'MonetaryAmount',
    `${sourceLabel}: baseSalary.@type must be MonetaryAmount`
  );
  assert.ok(
    typeof baseSalary.currency === 'string' && baseSalary.currency.trim().length > 0,
    `${sourceLabel}: baseSalary.currency is required`
  );
  const salaryValue = baseSalary.value as Record<string, unknown> | undefined;
  assert.ok(
    salaryValue && typeof salaryValue === 'object',
    `${sourceLabel}: baseSalary.value is required`
  );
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

// Validate all JSON-LD blocks & canonical tags emitted in index.html
const indexHtmlPath = path.join(REPO_ROOT, 'index.html');
const indexHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
assert.ok(
  indexHtml.includes('<link rel="canonical" href="https://kexora.in/" />'),
  'index.html must declare homepage canonical https://kexora.in/'
);
assert.equal(indexHtml.includes('http://kexora.in'), false, 'index.html must not contain http://kexora.in');
assert.equal(indexHtml.includes('www.kexora.in'), false, 'index.html must not contain www.kexora.in');
const indexJsonLd = extractJsonLdBlocks(indexHtml);
assert.ok(indexJsonLd.length >= 1, 'Expected at least 1 JSON-LD block in index.html');
for (const jobNode of collectJobPostingNodes(indexJsonLd)) {
  assertValidJobPostingSchema(jobNode, 'index.html');
}

// Validate Cloudflare flat HTML prerender output in dist/ when build output exists
const distDir = path.join(REPO_ROOT, 'dist');
if (fs.existsSync(distDir)) {
  for (const route of SEO_ROUTES) {
    const expectedCanonical = getCanonicalUrl(route.path);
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
    for (const jobNode of collectJobPostingNodes(blocks)) {
      assertValidJobPostingSchema(jobNode, `dist${route.path}`);
    }
  }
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
    prerenderScript.includes(route.title),
    `scripts/prerender-routes.mjs title is out of sync for ${route.path}`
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

// 10. Verify SchemaBuilderTool renders code snippets strictly as text preview (no live DOM JSON-LD injection)
const schemaBuilderSource = fs.readFileSync(
  path.join(REPO_ROOT, 'src', 'public', 'tools', 'SchemaBuilderTool.tsx'),
  'utf-8'
);
assert.equal(
  schemaBuilderSource.includes('dangerouslySetInnerHTML'),
  false,
  'SchemaBuilderTool.tsx must not inject sample JSON-LD via dangerouslySetInnerHTML'
);
assert.equal(
  /<script\s+type=["']application\/ld\+json["']\s*>/i.test(
    schemaBuilderSource.replace(/`[\s\S]*?`/g, '')
  ),
  false,
  'SchemaBuilderTool.tsx must only render JSON-LD examples as text previews, not live <script> tags'
);

console.log(
  'All Kexora SEO registry, Cloudflare flat HTML canonical, sitemap/robots, JobPosting & 404/403/500 tests passed!'
);

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatDynamicTabTitle,
  getTabTitleForPath,
  setBaseTabTitle,
  setContextualTabLayer,
  clearContextualTabLayer,
  resolveActiveTabTitle,
  resetTabTitleManagerForTest,
} from './tabTitle';

test('formatDynamicTabTitle creates crisp short titles with vertical bar separator', () => {
  assert.equal(formatDynamicTabTitle('Services'), 'Services | Kexora');
  assert.equal(
    formatDynamicTabTitle('Quote: SEO Optimization'),
    'Quote: SEO Optimization | Kexora'
  );
  assert.equal(formatDynamicTabTitle('Kexora'), 'Kexora');
  assert.equal(formatDynamicTabTitle(''), 'Kexora');
  assert.equal(formatDynamicTabTitle('Pricing · Kexora'), 'Pricing | Kexora');
  assert.equal(formatDynamicTabTitle('About — Kexora'), 'About | Kexora');
  assert.equal(
    formatDynamicTabTitle('Soniclet | Kexora'),
    'Soniclet | Kexora'
  );
});

test('formatDynamicTabTitle compacts long activity titles while preserving brand suffix', () => {
  const formatted = formatDynamicTabTitle(
    'Quote: Custom Android & iOS Mobile Application Development With Backend'
  );
  assert.ok(formatted.endsWith(' | Kexora'));
  assert.equal(formatted.includes('·'), false);
  assert.ok(formatted.includes('…'));
  assert.ok(formatted.length <= 46);
});

test('getTabTitleForPath resolves exact vertical-bar titles for all 36 routes and errors', () => {
  assert.equal(getTabTitleForPath('/'), 'Kexora');
  assert.equal(getTabTitleForPath('/services'), 'Services | Kexora');
  assert.equal(getTabTitleForPath('/services/'), 'Services | Kexora');
  assert.equal(
    getTabTitleForPath('/services/ecommerce-custom-web-design'),
    'Ecommerce & Custom Web | Kexora'
  );
  assert.equal(
    getTabTitleForPath('/services/seo-optimization/'),
    'SEO Optimization | Kexora'
  );
  assert.equal(
    getTabTitleForPath('/services/android-ios-mobile-apps'),
    'Android & iOS Apps | Kexora'
  );
  assert.equal(
    getTabTitleForPath('/services/iso-company-registration'),
    'ISO & Company Setup | Kexora'
  );
  assert.equal(
    getTabTitleForPath('/services/unknown-service'),
    'Page Not Found | Kexora'
  );
  assert.equal(getTabTitleForPath('/pricing'), 'Pricing | Kexora');
  assert.equal(getTabTitleForPath('/our-tools'), 'Tools | Kexora');
  assert.equal(getTabTitleForPath('/our-tools/seo-audit'), 'Page Not Found | Kexora');
  assert.equal(getTabTitleForPath('/our-tools/cost-calculator'), 'Page Not Found | Kexora');
  assert.equal(getTabTitleForPath('/our-tools/whatsapp-reader'), 'Page Not Found | Kexora');
  assert.equal(getTabTitleForPath('/our-tools/schema-generator'), 'Page Not Found | Kexora');
  assert.equal(getTabTitleForPath('/about-us'), 'About | Kexora');
  assert.equal(getTabTitleForPath('/contact'), 'Contact | Kexora');
  assert.equal(getTabTitleForPath('/news'), 'News | Kexora');
  assert.equal(getTabTitleForPath('/news/soniclet'), 'Soniclet | Kexora');
  // Deleted extra sub-article routes resolve cleanly to 404 tab title
  assert.equal(
    getTabTitleForPath('/news/soniclet/extract-m4a-audio-from-video-offline-android'),
    'Page Not Found | Kexora'
  );
  assert.equal(
    getTabTitleForPath('/news/custom-code-vs-cms-2026'),
    'Page Not Found | Kexora'
  );
  assert.equal(getTabTitleForPath('/does-not-exist'), 'Page Not Found | Kexora');
  assert.equal(getTabTitleForPath('/403'), 'Restricted Access | Kexora');
  assert.equal(getTabTitleForPath('/500'), 'Server Error | Kexora');
});

test('layered tab title stack prioritizes modals over page context and restores cleanly', () => {
  resetTabTitleManagerForTest();
  setBaseTabTitle('Pricing | Kexora');
  assert.equal(resolveActiveTabTitle(), 'Pricing | Kexora');

  // Page-level filter (priority 10)
  setContextualTabLayer('pricing-filter', 'Web Pricing (USD)', 10);
  assert.equal(resolveActiveTabTitle(), 'Web Pricing (USD) | Kexora');

  // Foreground modal (priority 30) overrides page filter
  setContextualTabLayer('services-explorer', 'Explore Services', 30);
  assert.equal(resolveActiveTabTitle(), 'Explore Services | Kexora');

  // Closing modal restores page filter
  clearContextualTabLayer('services-explorer');
  assert.equal(resolveActiveTabTitle(), 'Web Pricing (USD) | Kexora');

  // Clearing filter restores base route title
  clearContextualTabLayer('pricing-filter');
  assert.equal(resolveActiveTabTitle(), 'Pricing | Kexora');
});

import React, { useState, useEffect } from 'react';
import { ActiveTab, ToolTab, CurrencyCode } from './types';
import {
  Header,
  Footer,
  ContactModal,
  ErrorStatePage,
  setBaseTabTitle,
  formatDynamicTabTitle,
} from './public/universal';
import { HomePage } from './public/home';
import { ServicesPage } from './public/services';
import { PricingPage } from './public/pricing';
import { OurToolsPage, ToolDetailPage } from './public/tools';
import { AboutUsPage } from './public/about';
import { NewsPage, SonicletNewsPage } from './public/news';
import { ContactPage } from './public/contact';
import {
  ERROR_TAB_TITLES,
  getCanonicalUrl,
  getRouteSeo,
  getRouteStructuredData,
  resolveRoute,
  type ErrorCode,
  type NewsSectionKind,
} from './data/seoRegistry';

export const TAB_TO_PATH: Record<ActiveTab, string> = {
  home: '/',
  services: '/services',
  pricing: '/pricing',
  tools: '/our-tools',
  about: '/about-us',
  news: '/news',
  contact: '/contact',
};

export function getTabAndSlugFromPathname(pathname: string): {
  tab: ActiveTab;
  toolSlug: string | null;
  newsSection: NewsSectionKind | null;
  errorCode: ErrorCode | null;
  requestedPath: string;
} {
  const resolution = resolveRoute(pathname);
  if (resolution.status === 'ok') {
    return {
      tab: resolution.tab,
      toolSlug: resolution.toolSlug,
      newsSection: resolution.newsSection || null,
      errorCode: null,
      requestedPath: resolution.canonicalPath,
    };
  }
  return {
    tab: 'home',
    toolSlug: null,
    newsSection: null,
    errorCode: resolution.errorCode,
    requestedPath: resolution.requestedPath,
  };
}

export function getTabFromPathname(pathname: string): ActiveTab {
  return getTabAndSlugFromPathname(pathname).tab;
}

function upsertMetaTag(
  selector: string,
  attrName: 'name' | 'property',
  attrValue: string,
  content: string
) {
  let el = document.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonicalLink(href: string | null) {
  let el = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!href) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement('link');
    el.rel = 'canonical';
    document.head.appendChild(el);
  }
  el.href = href;
}

function upsertDynamicRouteSchema(schemaPayload: Record<string, unknown> | null) {
  const scriptId = 'kexora-dynamic-route-ld';
  const legacyId = 'kexora-dynamic-breadcrumb-ld';
  const legacyEl = document.getElementById(legacyId);
  if (legacyEl) legacyEl.remove();

  let el = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!schemaPayload) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement('script');
    el.id = scriptId;
    el.type = 'application/ld+json';
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(schemaPayload);
}

export default function App() {
  const initialRoute =
    typeof window !== 'undefined'
      ? getTabAndSlugFromPathname(window.location.pathname)
      : {
          tab: 'home' as ActiveTab,
          toolSlug: null,
          newsSection: null as NewsSectionKind | null,
          errorCode: null,
          requestedPath: '/',
        };

  const [activeTab, setActiveTab] = useState<ActiveTab>(initialRoute.tab);
  const [activeToolSlug, setActiveToolSlug] = useState<string | null>(
    initialRoute.toolSlug
  );
  const [activeNewsSection, setActiveNewsSection] = useState<NewsSectionKind | null>(
    initialRoute.newsSection
  );
  const [routeErrorCode, setRouteErrorCode] = useState<ErrorCode | null>(
    initialRoute.errorCode
  );
  const [requestedPath, setRequestedPath] = useState<string>(
    initialRoute.requestedPath
  );
  const [isOffline, setIsOffline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );
  const [isContactOpen, setIsContactOpen] = useState<boolean>(false);
  const [modalDetails, setModalDetails] = useState<string>('');
  const [modalService, setModalService] = useState<string>(
    'Web Design & Custom Code'
  );
  const [contactIntentService, setContactIntentService] = useState<string | null>(
    null
  );
  const [currency, setCurrency] = useState<CurrencyCode>('INR');

  // Listen to browser Back / Forward navigation (popstate)
  useEffect(() => {
    const handlePopState = () => {
      const next = getTabAndSlugFromPathname(window.location.pathname);
      setActiveTab(next.tab);
      setActiveToolSlug(next.toolSlug);
      setActiveNewsSection(next.newsSection);
      setRouteErrorCode(next.errorCode);
      setRequestedPath(next.requestedPath);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Listen to browser Offline / Online network status
  useEffect(() => {
    const handleOffline = () => setIsOffline(true);
    const handleOnline = () => setIsOffline(false);
    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);
    return () => {
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
    };
  }, []);

  // Global Image Protection: block right-click context menu & drag on any image/svg
  useEffect(() => {
    const blockMediaAction = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (
        target.tagName === 'IMG' ||
        target.tagName === 'SVG' ||
        target.closest('svg') ||
        target.closest('[data-protected-media="true"]')
      ) {
        e.preventDefault();
      }
    };
    document.addEventListener('contextmenu', blockMediaAction);
    document.addEventListener('dragstart', blockMediaAction);
    return () => {
      document.removeEventListener('contextmenu', blockMediaAction);
      document.removeEventListener('dragstart', blockMediaAction);
    };
  }, []);

  // Live Font Watcher: Automatically reloads website, heading & logo fonts whenever system.otf, heading.otf, or logos.ttf changes
  useEffect(() => {
    let lastSystemVer = '';
    let lastHeadingVer = '';
    let lastLogosVer = '';
    let isMounted = true;

    const syncLiveFonts = async () => {
      try {
        const res = await fetch('/api/fonts/meta', { cache: 'no-store' });
        if (!res.ok || !isMounted) return;
        const data = await res.json();
        const sysVer = String(data.systemVersion || '');
        const headVer = String(data.headingVersion || '');
        const logVer = String(data.logosVersion || '');

        if (
          sysVer !== lastSystemVer ||
          headVer !== lastHeadingVer ||
          logVer !== lastLogosVer
        ) {
          lastSystemVer = sysVer;
          lastHeadingVer = headVer;
          lastLogosVer = logVer;

          const styleId = 'kexora-live-font-faces';
          let styleEl = document.getElementById(styleId) as HTMLStyleElement | null;
          if (!styleEl) {
            styleEl = document.createElement('style');
            styleEl.id = styleId;
            document.head.appendChild(styleEl);
          }

          const systemUrl = `/api/media/v_4e82b9d1?v=${encodeURIComponent(sysVer)}`;
          const headingUrl = `/api/media/v_7b93c8f2?v=${encodeURIComponent(headVer)}`;
          const logosUrl = `/api/media/v_1c67d4e5?v=${encodeURIComponent(logVer)}`;

          const mathDigitRange =
            'U+0030-0039, U+00B2-00B3, U+00B9, U+2070-209F, U+2150-215F';
          const nonDigitRange =
            'U+0000-002F, U+003A-00B1, U+00B4-00B8, U+00BA-206F, U+20A0-214F, U+2160-10FFFF';

          styleEl.textContent = `
            @font-face {
              font-family: 'KexoraSystem';
              src: url('${systemUrl}');
              font-weight: 100 900;
              font-style: normal;
              font-display: swap;
            }
            @font-face {
              font-family: 'Plus Jakarta Sans';
              src: url('${systemUrl}');
              font-weight: 100 900;
              font-style: normal;
              font-display: swap;
            }
            @font-face {
              font-family: 'KexoraMathDigits';
              src: url('${systemUrl}');
              font-weight: 100 900;
              font-style: normal;
              font-display: swap;
              unicode-range: ${mathDigitRange};
            }
            @font-face {
              font-family: 'KexoraHeading';
              src: url('${headingUrl}');
              font-weight: 100 900;
              font-style: normal;
              font-display: swap;
              unicode-range: ${nonDigitRange};
            }
            @font-face {
              font-family: 'Outfit';
              src: url('${headingUrl}');
              font-weight: 100 900;
              font-style: normal;
              font-display: swap;
              unicode-range: ${nonDigitRange};
            }
            @font-face {
              font-family: 'KexoraLogos';
              src: url('${logosUrl}');
              font-weight: 100 900;
              font-style: normal;
              font-display: swap;
              unicode-range: ${nonDigitRange};
            }
          `;

          if (typeof FontFace !== 'undefined' && document.fonts) {
            const sysFace = new FontFace('KexoraSystem', `url(${systemUrl})`, {
              weight: '100 900',
              style: 'normal',
            });
            const digitsFace = new FontFace('KexoraMathDigits', `url(${systemUrl})`, {
              weight: '100 900',
              style: 'normal',
              unicodeRange: mathDigitRange,
            });
            const headFace = new FontFace('KexoraHeading', `url(${headingUrl})`, {
              weight: '100 900',
              style: 'normal',
              unicodeRange: nonDigitRange,
            });
            const logoFace = new FontFace('KexoraLogos', `url(${logosUrl})`, {
              weight: '100 900',
              style: 'normal',
              unicodeRange: nonDigitRange,
            });
            Promise.allSettled([
              sysFace.load(),
              digitsFace.load(),
              headFace.load(),
              logoFace.load(),
            ]).then((results) => {
              if (!isMounted) return;
              results.forEach((r) => {
                if (r.status === 'fulfilled') {
                  document.fonts.add(r.value);
                }
              });
            });
          }
        }
      } catch {
        // Ignore transient network errors
      }
    };

    syncLiveFonts();
    const intervalId = window.setInterval(syncLiveFonts, 3000);
    window.addEventListener('focus', syncLiveFonts);
    return () => {
      isMounted = false;
      window.clearInterval(intervalId);
      window.removeEventListener('focus', syncLiveFonts);
    };
  }, []);

  // Dynamic Head Manager: Sync clean browser tab title, SEO meta tags, canonical URL, OpenGraph, robots, and route JSON-LD
  useEffect(() => {
    if (isOffline) {
      setBaseTabTitle('Offline | Kexora');
      upsertMetaTag('meta[name="robots"]', 'name', 'robots', 'noindex, follow');
      upsertCanonicalLink(null);
      upsertDynamicRouteSchema(null);
      return;
    }

    if (routeErrorCode) {
      setBaseTabTitle(ERROR_TAB_TITLES[routeErrorCode]);
      upsertMetaTag('meta[name="robots"]', 'name', 'robots', 'noindex, follow');
      upsertMetaTag('meta[name="googlebot"]', 'name', 'googlebot', 'noindex, follow');
      upsertCanonicalLink(null);
      upsertDynamicRouteSchema(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const seo = getRouteSeo(activeTab, activeToolSlug, activeNewsSection);
    const canonicalUrl = getCanonicalUrl(seo.path);

    // Cleanly normalize trailing-slash, .html, uppercase, or legacy alias paths (e.g. /news/soniclet/ -> /news/soniclet)
    if (
      typeof window !== 'undefined' &&
      window.location.pathname !== seo.path
    ) {
      window.history.replaceState(
        {
          tab: activeTab,
          toolSlug: activeToolSlug,
          newsSection: activeNewsSection,
        },
        '',
        `${seo.path}${window.location.search}${window.location.hash}`
      );
    }

    const dynamicBaseTitle =
      activeTab === 'contact' && contactIntentService
        ? formatDynamicTabTitle(`Quote: ${contactIntentService}`)
        : seo.tabTitle;

    setBaseTabTitle(dynamicBaseTitle);
    upsertMetaTag(
      'meta[name="robots"]',
      'name',
      'robots',
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );
    upsertMetaTag(
      'meta[name="googlebot"]',
      'name',
      'googlebot',
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );
    upsertMetaTag('meta[name="description"]', 'name', 'description', seo.description);
    upsertMetaTag('meta[property="og:type"]', 'property', 'og:type', seo.ogType);
    upsertMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMetaTag('meta[property="og:title"]', 'property', 'og:title', seo.title);
    upsertMetaTag(
      'meta[property="og:description"]',
      'property',
      'og:description',
      seo.description
    );
    upsertMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', seo.title);
    upsertMetaTag(
      'meta[name="twitter:description"]',
      'name',
      'twitter:description',
      seo.description
    );
    upsertCanonicalLink(canonicalUrl);
    upsertDynamicRouteSchema(getRouteStructuredData(seo.path));

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [
    activeTab,
    activeToolSlug,
    activeNewsSection,
    routeErrorCode,
    isOffline,
    contactIntentService,
  ]);

  const navigateToPath = (path: string) => {
    const next = getTabAndSlugFromPathname(path);
    const targetUrl = next.errorCode ? path : next.requestedPath;
    if (
      typeof window !== 'undefined' &&
      window.location.pathname !== targetUrl
    ) {
      window.history.pushState(
        {
          tab: next.tab,
          toolSlug: next.toolSlug,
          newsSection: next.newsSection,
        },
        '',
        targetUrl
      );
    }
    if (next.tab !== 'contact') {
      setContactIntentService(null);
    }
    setActiveTab(next.tab);
    setActiveToolSlug(next.toolSlug);
    setActiveNewsSection(next.newsSection);
    setRouteErrorCode(next.errorCode);
    setRequestedPath(next.requestedPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavChange = (tab: ActiveTab) => {
    const targetPath = TAB_TO_PATH[tab] || '/';
    navigateToPath(targetPath);
  };

  const navigateToTool = (slug: string) => {
    navigateToPath(`/our-tools/${slug}`);
  };

  const openContactModal = (serviceName?: string, details?: string) => {
    const trimmedService = (serviceName || '').trim();
    setModalService(trimmedService || 'Web Design & Custom Development');
    setModalDetails(details || '');
    setContactIntentService(trimmedService || 'Start Project');
    const targetPath = TAB_TO_PATH.contact;
    if (
      typeof window !== 'undefined' &&
      window.location.pathname !== targetPath
    ) {
      window.history.pushState(
        { tab: 'contact', toolSlug: null, newsSection: null },
        '',
        targetPath
      );
    }
    setActiveTab('contact');
    setActiveToolSlug(null);
    setActiveNewsSection(null);
    setRouteErrorCode(null);
    setRequestedPath(targetPath);
  };

  const openToolsWithTab = (tabName: ToolTab) => {
    navigateToTool(tabName);
  };

  const isLightTopPage = Boolean(
    routeErrorCode ||
      isOffline ||
      (activeTab === 'news' && activeNewsSection === 'soniclet')
  );

  return (
    <div className="min-h-screen bg-white text-zinc-950 flex flex-col font-[Plus_Jakarta_Sans] selection:bg-zinc-950 selection:text-white">
      {/* Public Header Component with Adaptive Contrast & USD/INR Switch on Pricing Page */}
      <Header
        activeTab={activeTab}
        setActiveTab={handleNavChange}
        openContactModal={openContactModal}
        currency={currency}
        onCurrencyChange={setCurrency}
        isLightTopPage={isLightTopPage}
      />

      {/* Active Public Page View or Error Suite */}
      <main className="flex-1">
        {isOffline ? (
          <ErrorStatePage
            kind="offline"
            onNavigatePage={handleNavChange}
            onNavigateTool={navigateToTool}
            onNavigatePath={navigateToPath}
            onRetry={() => {
              if (typeof navigator !== 'undefined' && navigator.onLine) {
                setIsOffline(false);
              } else {
                window.location.reload();
              }
            }}
          />
        ) : routeErrorCode ? (
          <ErrorStatePage
            kind={routeErrorCode}
            requestedPath={requestedPath}
            onNavigatePage={handleNavChange}
            onNavigateTool={navigateToTool}
            onNavigatePath={navigateToPath}
          />
        ) : (
          <>
            {activeTab === 'home' && (
              <HomePage
                openContactModal={openContactModal}
                onNavigatePage={handleNavChange}
                onNavigatePath={navigateToPath}
                openToolsWithTab={openToolsWithTab}
              />
            )}

            {activeTab === 'services' && (
              <ServicesPage
                openContactModal={openContactModal}
                onNavigatePage={handleNavChange}
                openToolsWithTab={openToolsWithTab}
              />
            )}

            {activeTab === 'pricing' && (
              <PricingPage
                openContactModal={openContactModal}
                onNavigatePage={handleNavChange}
                onNavigateTool={navigateToTool}
                currency={currency}
                onCurrencyChange={setCurrency}
              />
            )}

            {activeTab === 'tools' &&
              (activeToolSlug ? (
                <ToolDetailPage
                  slug={activeToolSlug}
                  onNavigatePage={handleNavChange}
                  onNavigateTool={navigateToTool}
                  openContactModal={openContactModal}
                />
              ) : (
                <OurToolsPage
                  onNavigatePage={handleNavChange}
                  onNavigateTool={navigateToTool}
                  openContactModal={openContactModal}
                />
              ))}

            {activeTab === 'about' && (
              <AboutUsPage
                openContactModal={openContactModal}
                onNavigatePage={handleNavChange}
              />
            )}

            {activeTab === 'news' &&
              (activeNewsSection === 'soniclet' ? (
                <SonicletNewsPage onNavigatePath={navigateToPath} />
              ) : (
                <NewsPage
                  openContactModal={openContactModal}
                  onNavigatePage={handleNavChange}
                  onNavigatePath={navigateToPath}
                />
              ))}

            {activeTab === 'contact' && (
              <ContactPage
                initialService={modalService}
                initialDetails={modalDetails}
                onNavigatePage={handleNavChange}
              />
            )}
          </>
        )}
      </main>

      {/* Public Footer Component */}
      <Footer
        setActiveTab={handleNavChange}
        openContactModal={openContactModal}
        openToolsWithTab={openToolsWithTab}
      />

      {/* Public Contact & Proposal Modal Component */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        initialDetails={modalDetails}
        initialService={modalService}
      />
    </div>
  );
}

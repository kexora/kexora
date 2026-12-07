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

const SERVICE_DETAIL_ROUTES = [
  {
    path: '/services/ecommerce-custom-web-design',
    tabTitle: 'Ecommerce & Custom Web | Kexora',
    title: 'Ecommerce & Custom Web Design — Fast Online Stores | Kexora',
    description:
      'Launch a fast custom website or D2C online store with 0.3s load speeds, Razorpay and UPI checkout, mobile-first design, and clean product SEO.',
    ogType: 'website',
    schemaKind: 'service-detail',
    serviceName: 'Ecommerce & Custom Web Design',
    pillarName: 'Web Design & Development',
    lowPriceInr: 8999,
    highPriceInr: 24999,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Ecommerce & Custom Web', path: '/services/ecommerce-custom-web-design' },
    ],
    faqs: [
      {
        question: 'Can I add or edit products myself after the store launches?',
        answer:
          'Yes. Every custom e-commerce store includes an easy admin dashboard where you can upload product photos, adjust prices, create discount coupons, and manage orders without writing any code.',
      },
      {
        question: 'Which payment gateways do you integrate?',
        answer:
          'We integrate Razorpay, Cashfree, PhonePe, UPI intent checkout, and Stripe for international cards so your customers can pay smoothly from India or abroad.',
      },
      {
        question: 'Why choose a custom-coded store over a generic template?',
        answer:
          'Generic templates load heavy plugins that slow down mobile browsing and hurt Google rankings. Custom engineering gives you 0.3s load speed, clean code ownership, and zero recurring plugin bloat.',
      },
      {
        question: 'Do you provide support after my website goes live?',
        answer:
          'Yes. Every tier includes post-launch technical support, handover training, and optional monthly care so your store stays fast and reliable.',
      },
    ],
  },
  {
    path: '/services/responsive-wordpress-sites',
    tabTitle: 'WordPress Sites | Kexora',
    title: 'Responsive & WordPress Website Design — Clean CMS | Kexora',
    description:
      'Get a fast, secure, mobile-friendly WordPress website with custom brand styling, easy page editing, and foundational Google SEO built by Kexora.',
    ogType: 'website',
    schemaKind: 'service-detail',
    serviceName: 'Responsive & WordPress Sites',
    pillarName: 'Web Design & Development',
    lowPriceInr: 4999,
    highPriceInr: 12999,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'WordPress Sites', path: '/services/responsive-wordpress-sites' },
    ],
    faqs: [
      {
        question: 'Will my WordPress website load fast on mobile phones?',
        answer:
          'Yes. We avoid bloated page-builder stacks and configure image compression, clean CSS, and server caching so your site scores strongly on mobile speed tests.',
      },
      {
        question: 'Will you show our team how to edit pages and post blogs?',
        answer:
          'Yes. We include a clear admin walkthrough at handover so anyone on your team can update copy, photos, and articles safely.',
      },
      {
        question: 'Can you redesign my existing slow WordPress site without losing Google rankings?',
        answer:
          'Absolutely. We preserve your existing URLs, set up clean redirects where needed, and upgrade both design and speed without disrupting search visibility.',
      },
      {
        question: 'Do I own the domain, hosting, and WordPress files?',
        answer:
          '100%. Everything is set up under your business ownership with full admin credentials delivered on launch.',
      },
    ],
  },
  {
    path: '/services/php-cms-web-development',
    tabTitle: 'PHP & CMS Development | Kexora',
    title: 'PHP & Custom CMS Web Development — Scalable Backends | Kexora',
    description:
      'Build reliable dynamic PHP, Laravel, and MySQL web applications with custom admin panels, role permissions, and clean SQL architecture.',
    ogType: 'website',
    schemaKind: 'service-detail',
    serviceName: 'PHP & CMS Web Development',
    pillarName: 'Web Design & Development',
    lowPriceInr: 7499,
    highPriceInr: 19999,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'PHP & CMS Development', path: '/services/php-cms-web-development' },
    ],
    faqs: [
      {
        question: 'Do you build in modern Laravel as well as core PHP?',
        answer:
          'Yes. We recommend Laravel for scalable new systems and also engineer or upgrade core PHP/MySQL applications depending on your hosting setup.',
      },
      {
        question: 'Can you upgrade our older PHP website without losing stored data?',
        answer:
          'Yes. We carefully audit and migrate your existing MySQL database with zero data loss and test everything on staging before switching live.',
      },
      {
        question: 'Can different staff members have separate logins and permissions?',
        answer:
          'Yes. Our Standard and Premium tiers include role-based access control so admins, managers, and operators each get tailored access.',
      },
      {
        question: 'Where can this PHP application be hosted?',
        answer:
          'It runs cleanly on standard cloud VPS servers, DigitalOcean, AWS, or managed PHP hosting with full deployment assistance from our team.',
      },
    ],
  },
  {
    path: '/services/web-portal-api-integration',
    tabTitle: 'Web Portals & APIs | Kexora',
    title: 'Web Portal & API Integration — B2B & SaaS Dashboards | Kexora',
    description:
      'Build custom B2B client portals, SaaS dashboards, and seamless REST/GraphQL API integrations for payments, shipping, CRM, and WhatsApp.',
    ogType: 'website',
    schemaKind: 'service-detail',
    serviceName: 'Web Portal & API Integration',
    pillarName: 'Web Design & Development',
    lowPriceInr: 11999,
    highPriceInr: 31999,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Web Portals & APIs', path: '/services/web-portal-api-integration' },
    ],
    faqs: [
      {
        question: 'Can you connect our existing website to WhatsApp, CRM, or shipping APIs?',
        answer:
          'Yes. We build clean, documented API bridges that automate lead alerts, shipping labels, payment status updates, and CRM entries.',
      },
      {
        question: 'How do you keep customer portal data secure?',
        answer:
          'We enforce HTTPS encryption, server-side permission checks, hashed credentials, and clean input validation across every endpoint.',
      },
      {
        question: 'Can we start with an MVP portal and add more modules later?',
        answer:
          'Yes. We structure the codebase modularly so you can launch quickly with core workflows and expand features cleanly as your business grows.',
      },
      {
        question: 'Do we receive full source code and API documentation?',
        answer:
          'Yes. Upon completion you receive complete repository ownership along with clear documentation for every endpoint.',
      },
    ],
  },
  {
    path: '/services/landing-page-news-website',
    tabTitle: 'Landing & News Sites | Kexora',
    title: 'Landing Page & News Website Design — 0.3s Speed | Kexora',
    description:
      'Launch high-converting ad landing pages or fast digital news and media portals with instant load speeds, publisher CMS, and Google News schema.',
    ogType: 'website',
    schemaKind: 'service-detail',
    serviceName: 'Landing Page & News Website Designing',
    pillarName: 'Web Design & Development',
    lowPriceInr: 3499,
    highPriceInr: 9999,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Landing & News Sites', path: '/services/landing-page-news-website' },
    ],
    faqs: [
      {
        question: 'How fast can you launch a campaign landing page?',
        answer:
          'Starter landing pages typically go live in 2–3 days, while full multi-category news portals are delivered in 3–5 days.',
      },
      {
        question: 'Can multiple reporters publish articles on a news website?',
        answer:
          'Yes. Our news portal setups support author profiles, category management, and (in Premium) multi-reporter login with editorial approval workflows.',
      },
      {
        question: 'Will the site be ready for Google AdSense and Google News?',
        answer:
          'Yes. We structure clean navigation, policy pages, RSS feeds, fast mobile rendering, and NewsArticle JSON-LD required for publisher approval.',
      },
      {
        question: 'Can you connect landing page leads directly to our WhatsApp or email?',
        answer:
          'Yes. Every enquiry can notify you immediately via email, WhatsApp redirect, or CRM webhook so you respond to prospects right away.',
      },
    ],
  },
  {
    path: '/services/multi-vendor-ecommerce',
    tabTitle: 'Multi-Vendor Stores | Kexora',
    title: 'Multi-Vendor Ecommerce Marketplace Development | Kexora',
    description:
      'Build a turnkey multi-vendor marketplace where sellers onboard, list products, manage orders, and receive automated split payouts with GST invoices.',
    ogType: 'website',
    schemaKind: 'service-detail',
    serviceName: 'Multi-Vendor Ecommerce Solutions',
    pillarName: 'Web Design & Development',
    lowPriceInr: 22499,
    highPriceInr: 57499,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Multi-Vendor Stores', path: '/services/multi-vendor-ecommerce' },
    ],
    faqs: [
      {
        question: 'Can we set different commission percentages for different product categories?',
        answer:
          'Yes. You can configure flat or percentage-based commissions globally, per category, or per individual vendor from your master admin panel.',
      },
      {
        question: 'How do sellers receive their payments when a customer buys?',
        answer:
          'In Basic you manage payouts from a clean ledger; in Standard and Premium we connect automated split settlements via Razorpay Route or Stripe.',
      },
      {
        question: 'Can sellers manage their own inventory and shipping updates?',
        answer:
          'Yes. Each approved seller gets a dedicated dashboard to manage their catalog, stock quantities, order dispatch status, and earnings history.',
      },
      {
        question: 'Can we add a mobile app for our marketplace later?',
        answer:
          'Yes. We build your marketplace with clean REST APIs from day one so launching an Android or iOS app later connects seamlessly.',
      },
    ],
  },
  {
    path: '/services/android-ios-mobile-apps',
    tabTitle: 'Android & iOS Apps | Kexora',
    title: 'Android & iOS Mobile App Development — 60fps Apps | Kexora',
    description:
      'Build fast, reliable Android and iOS mobile apps with smooth 60fps interfaces, secure OTP login, cloud backends, UPI payments, and store launch support.',
    ogType: 'website',
    schemaKind: 'service-detail',
    serviceName: 'Android & iOS Mobile App Development',
    pillarName: 'App & Game Development',
    lowPriceInr: 18999,
    highPriceInr: 49499,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Android & iOS Apps', path: '/services/android-ios-mobile-apps' },
    ],
    faqs: [
      {
        question: 'Do you handle publishing the app to Google Play and the Apple App Store?',
        answer:
          'Yes. We prepare signed production bundles, compliance forms, and store graphics and guide your app all the way through store approval.',
      },
      {
        question: 'Will I own 100% of the mobile app source code?',
        answer:
          'Yes. All frontend mobile code, backend API code, and design assets belong completely to your business upon completion.',
      },
      {
        question: 'Can the app work with our existing website or database?',
        answer:
          'Yes. We can connect your new mobile app directly to your existing website backend, e-commerce store, or CRM via secure APIs.',
      },
      {
        question: 'What happens if we need new features after launch?',
        answer:
          'We write clean, well-documented code so adding new screens, payment options, or updates later is fast and cost-effective.',
      },
    ],
  },
  {
    path: '/services/cross-platform-flutter-react-native',
    tabTitle: 'Flutter & React Native | Kexora',
    title: 'Cross-Platform App Development (Flutter & React Native) | Kexora',
    description:
      'Launch on both Android and iOS faster from one clean Flutter or React Native codebase with native 60fps performance and lower maintenance costs.',
    ogType: 'website',
    schemaKind: 'service-detail',
    serviceName: 'Cross-Platform Apps (Flutter & React Native)',
    pillarName: 'App & Game Development',
    lowPriceInr: 15999,
    highPriceInr: 40999,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Flutter & React Native', path: '/services/cross-platform-flutter-react-native' },
    ],
    faqs: [
      {
        question: 'Should we choose Flutter or React Native for our app?',
        answer:
          'During our free discovery call we help you pick the best fit: Flutter shines for rich custom UI consistency, while React Native is ideal if your team already uses React and TypeScript.',
      },
      {
        question: 'Does a cross-platform app feel as smooth as a native app?',
        answer:
          'Yes. Both Flutter and React Native compile down to native components and achieve fluid 60fps performance when cleanly architected.',
      },
      {
        question: 'Can the app work when users temporarily lose internet?',
        answer:
          'Yes. We build local caching and offline sync so users can keep browsing or saving entries and sync automatically once back online.',
      },
      {
        question: 'How long does it take to build and publish?',
        answer:
          'MVPs launch in 7–10 days, while full-featured Android & iOS applications typically complete in 12–18 days.',
      },
    ],
  },
  {
    path: '/services/2d-3d-mobile-game-development',
    tabTitle: '2D & 3D Mobile Games | Kexora',
    title: '2D & 3D Mobile Game Development — Play Store Ready | Kexora',
    description:
      'Create engaging 2D and 3D mobile games with responsive 60fps controls, level progression, leaderboards, AdMob or IAP monetization, and store launch.',
    ogType: 'website',
    schemaKind: 'service-detail',
    serviceName: '2D & 3D Mobile Game Development',
    pillarName: 'App & Game Development',
    lowPriceInr: 19999,
    highPriceInr: 55499,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: '2D & 3D Mobile Games', path: '/services/2d-3d-mobile-game-development' },
    ],
    faqs: [
      {
        question: 'What kinds of mobile games do you develop?',
        answer:
          'We build hyper-casual, arcade, puzzle, quiz, card/board, educational, and 3D action/simulation mobile games for Android and iOS.',
      },
      {
        question: 'Can you help monetize the game with ads and in-app purchases?',
        answer:
          'Yes. We integrate Google AdMob (banners, interstitials, rewarded videos) as well as Google Play and Apple In-App Purchases for coins, skins, or ad removal.',
      },
      {
        question: 'Do we get full rights to the game code and art assets?',
        answer:
          'Yes. You retain 100% ownership of the game source project, custom artwork, and store listings.',
      },
      {
        question: 'Can you build multiplayer games with friend rooms?',
        answer:
          'Yes. Our Premium tier includes real-time multiplayer matchmaking, private friend rooms, server validation, and live-ops admin controls.',
      },
    ],
  },
  {
    path: '/services/html5-webgl-unity-games',
    tabTitle: 'HTML5 & Unity Games | Kexora',
    title: 'HTML5, WebGL & Unity Browser Game Development | Kexora',
    description:
      'Launch zero-install HTML5, WebGL, and Unity browser games or interactive 3D brand experiences that run smoothly on mobile and desktop browsers.',
    ogType: 'website',
    schemaKind: 'service-detail',
    serviceName: 'HTML5, WebGL & Unity Game Development',
    pillarName: 'App & Game Development',
    lowPriceInr: 12499,
    highPriceInr: 32999,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'HTML5 & Unity Games', path: '/services/html5-webgl-unity-games' },
    ],
    faqs: [
      {
        question: 'Will HTML5 and WebGL games work smoothly on both iPhone Safari and Android Chrome?',
        answer:
          'Yes. We optimize textures, audio playback, and touch responsiveness specifically for mobile Safari and Chrome as well as desktop browsers.',
      },
      {
        question: 'Can we embed the game directly inside our existing website?',
        answer:
          'Yes. We deliver a clean, self-contained web bundle that embeds seamlessly into your website or runs on a dedicated campaign link.',
      },
      {
        question: 'Can players win discount coupons or enter their details after playing?',
        answer:
          'Yes. We can connect end-screen scores to promotional coupon codes, lead forms, or a live campaign leaderboard.',
      },
      {
        question: 'Can you also build interactive 3D product viewers with Three.js or WebGL?',
        answer:
          'Yes. Our Premium tier covers custom 3D WebGL product customizers and virtual showrooms with lighting, color swatches, and cart integration.',
      },
    ],
  },
  {
    path: '/services/progressive-web-apps-pwa',
    tabTitle: 'Progressive Web Apps | Kexora',
    title: 'Progressive Web Apps (PWA) & Custom Browser Utilities | Kexora',
    description:
      'Build installable, offline-capable Progressive Web Apps and fast business utilities with instant updates and zero App Store commission fees.',
    ogType: 'website',
    schemaKind: 'service-detail',
    serviceName: 'Progressive Web Apps (PWA & Custom Utilities)',
    pillarName: 'App & Game Development',
    lowPriceInr: 7999,
    highPriceInr: 21499,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Progressive Web Apps', path: '/services/progressive-web-apps-pwa' },
    ],
    faqs: [
      {
        question: 'How is a PWA different from a regular mobile app?',
        answer:
          'A PWA runs via modern web standards so anyone can install it from a link on Android, iOS, or desktop with zero app store review delays and much lower maintenance costs.',
      },
      {
        question: 'Will a PWA still work if the user has weak or no internet?',
        answer:
          'Yes. We configure offline caching and local browser storage so key screens and entries work smoothly offline and sync automatically when connectivity returns.',
      },
      {
        question: 'Can a PWA send notifications or generate PDF receipts?',
        answer:
          'Yes. Modern PWAs support client-side PDF/CSV exports, WhatsApp sharing, camera/QR access, and web push notifications.',
      },
      {
        question: 'Can we convert our existing web portal into an installable PWA?',
        answer:
          'Yes. We can upgrade an existing React or web application with a clean web manifest, service worker caching, and mobile-first ergonomics.',
      },
    ],
  },
  {
    path: '/services/app-store-play-store-publishing-aso',
    tabTitle: 'App Store & ASO | Kexora',
    title: 'App Store & Google Play Publishing + ASO Optimization | Kexora',
    description:
      'Get your Android or iOS app approved smoothly on Google Play and the Apple App Store with compliant builds, high-converting screenshots, and keyword ASO.',
    ogType: 'website',
    schemaKind: 'service-detail',
    serviceName: 'App Store & Play Store Publishing & ASO',
    pillarName: 'App & Game Development',
    lowPriceInr: 2499,
    highPriceInr: 5999,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'App Store & ASO', path: '/services/app-store-play-store-publishing-aso' },
    ],
    faqs: [
      {
        question: 'Will the app be published under our own developer account?',
        answer:
          'Yes. We always publish under your own Google Play Console and Apple Developer accounts so your brand retains full ownership and control.',
      },
      {
        question: 'Can you help fix an app that was already rejected by Google or Apple?',
        answer:
          'Yes. We inspect the exact reviewer feedback, resolve metadata, privacy, or policy issues, and resubmit cleanly for approval.',
      },
      {
        question: 'What is ASO and why does it matter?',
        answer:
          'App Store Optimization (ASO) improves your app’s title, keywords, description, and screenshots so more people find and install your app organically without paying for every download.',
      },
      {
        question: 'How long does the publishing process take?',
        answer:
          'We prepare and submit your listing within 1–4 days; store review times by Google and Apple typically add 1–3 business days depending on account history.',
      },
    ],
  },
  {
    path: '/services/seo-optimization',
    tabTitle: 'SEO Optimization | Kexora',
    title: 'SEO Optimization — Technical & Page 1 Google Rankings | Kexora',
    description:
      'Grow steady organic website traffic and qualified leads with technical SEO, keyword optimization, Core Web Vitals speed fixes, and transparent monthly reporting.',
    ogType: 'website',
    schemaKind: 'service-detail',
    serviceName: 'SEO Optimization (Complete On-Page & Technical)',
    pillarName: 'Digital Marketing & SEO',
    lowPriceInr: 2999,
    highPriceInr: 7999,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'SEO Optimization', path: '/services/seo-optimization' },
    ],
    faqs: [
      {
        question: 'How long does SEO take to show noticeable results?',
        answer:
          'Technical fixes and indexing improvements show within the first 2–4 weeks, while strong Page 1 keyword gains typically build steadily over 60–90 days.',
      },
      {
        question: 'Do you use safe, Google-compliant SEO practices?',
        answer:
          'Strictly yes. We never use spammy link farms or automated tricks—only clean technical architecture, helpful content, and white-hat authority building.',
      },
      {
        question: 'Will I see clear reports of what improved each month?',
        answer:
          'Yes. Every month you receive an easy-to-read report showing keyword movements, organic clicks, Search Console health, and next month’s focus.',
      },
      {
        question: 'Can you optimize a website that another agency built?',
        answer:
          'Yes. We work on custom React/Next.js sites, WordPress, Shopify, and PHP websites alike.',
      },
    ],
  },
  {
    path: '/services/ai-seo-google-sitelinks',
    tabTitle: 'AI-SEO & Sitelinks | Kexora',
    title: 'AI-SEO Optimization & Google Sitelinks Schema | Kexora',
    description:
      'Structure your website with Schema.org JSON-LD graphs, entity signals, and llms.txt so Google AI Overviews, ChatGPT, and Perplexity recommend your brand.',
    ogType: 'website',
    schemaKind: 'service-detail',
    serviceName: 'AI-SEO Optimization & Google Sitelinks',
    pillarName: 'Digital Marketing & SEO',
    lowPriceInr: 3999,
    highPriceInr: 10499,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'AI-SEO & Sitelinks', path: '/services/ai-seo-google-sitelinks' },
    ],
    faqs: [
      {
        question: 'What is the difference between traditional SEO and AI-SEO?',
        answer:
          'Traditional SEO focuses on ranking web pages in keyword lists, while AI-SEO structures your brand entities, facts, FAQs, and JSON-LD schema so both Google Rich Results and AI assistants accurately summarize and recommend your business.',
      },
      {
        question: 'Will this fix structured data errors reported in Google Search Console?',
        answer:
          'Yes. We audit and resolve missing fields, duplicate graphs, and invalid schema warnings so your Search Console reports stay clean.',
      },
      {
        question: 'Can you guarantee Google sitelinks immediately?',
        answer:
          'Google awards sitelinks algorithmically, so no agency can force an instant switch—but implementing clean SiteNavigationElement schema, flat canonicals, and strong internal architecture gives your brand the strongest possible eligibility.',
      },
      {
        question: 'Does AI-SEO also help normal Google rankings?',
        answer:
          'Yes. Clean structured data, clear answer headings, and tidy canonical URLs directly strengthen conventional Google search clarity as well.',
      },
    ],
  },
  {
    path: '/services/google-my-business-local-seo',
    tabTitle: 'Local SEO & GMB | Kexora',
    title: 'Google My Business (GMB) & Local SEO Services | Kexora',
    description:
      'Rank in the Top 3 Google Maps Local Pack for near-me searches in your city and turn local Google lookups into direct phone calls and visits.',
    ogType: 'website',
    schemaKind: 'service-detail',
    serviceName: 'Google My Business (GMB) & Local SEO',
    pillarName: 'Digital Marketing & SEO',
    lowPriceInr: 1999,
    highPriceInr: 4999,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Local SEO & GMB', path: '/services/google-my-business-local-seo' },
    ],
    faqs: [
      {
        question: 'Can you optimize an existing Google Business Profile that already has reviews?',
        answer:
          'Yes. We never delete or risk your existing reviews—we strengthen your current verified profile with better categories, services, media, and citations.',
      },
      {
        question: 'Do I need a website for Local SEO to work?',
        answer:
          'You can start with just a Google Business Profile, though pairing it with a fast website and LocalBusiness schema significantly improves your Map Pack strength.',
      },
      {
        question: 'How soon do calls and direction clicks usually pick up?',
        answer:
          'Most local profiles see stronger impressions and call clicks within 2–6 weeks after full optimization and fresh customer reviews.',
      },
      {
        question: 'Can you manage multiple store or clinic locations?',
        answer:
          'Yes. Our Premium setup supports multi-location consistency and city-wide local landing optimization.',
      },
    ],
  },
  {
    path: '/services/instagram-facebook-marketing',
    tabTitle: 'Meta Ads Marketing | Kexora',
    title: 'Instagram & Facebook Ads Marketing — High-ROI Leads | Kexora',
    description:
      'Generate qualified leads and online sales with targeted Instagram and Facebook ad campaigns, Meta Pixel tracking, custom creatives, and weekly ROAS reports.',
    ogType: 'website',
    schemaKind: 'service-detail',
    serviceName: 'Instagram & Facebook Marketing',
    pillarName: 'Digital Marketing & SEO',
    lowPriceInr: 3499,
    highPriceInr: 8999,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Meta Ads Marketing', path: '/services/instagram-facebook-marketing' },
    ],
    faqs: [
      {
        question: 'Is the Meta ad spend included in the monthly management fee?',
        answer:
          'No—your ad budget goes directly to Meta from your own ad account with 100% billing transparency, while our fee covers strategy, creatives, tracking, and daily management.',
      },
      {
        question: 'How much ad budget do I need to get started?',
        answer:
          'Local lead campaigns can start effectively around ₹500–₹1,000/day, while D2C e-commerce stores typically start from ₹1,500+/day depending on product price.',
      },
      {
        question: 'Can leads go directly to our WhatsApp Business number?',
        answer:
          'Yes. We can run Click-to-WhatsApp ads, Instant Meta Lead Forms, or custom website landing-page conversion campaigns.',
      },
      {
        question: 'Will I have full access to my own Meta Ad Account?',
        answer:
          'Always. We run campaigns inside your own Business Manager so you own all audience data, pixel history, and performance metrics.',
      },
    ],
  },
  {
    path: '/services/social-media-optimization-smo',
    tabTitle: 'Social Media SMO | Kexora',
    title: 'Social Media Optimization (SMO) — Brand Content Studio | Kexora',
    description:
      'Keep your Instagram, Facebook, and LinkedIn active with custom branded posts, carousels, short reels, and consistent monthly content calendars.',
    ogType: 'website',
    schemaKind: 'service-detail',
    serviceName: 'Social Media Optimization (SMO)',
    pillarName: 'Digital Marketing & SEO',
    lowPriceInr: 2499,
    highPriceInr: 6499,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Social Media SMO', path: '/services/social-media-optimization-smo' },
    ],
    faqs: [
      {
        question: 'Do I get to review and approve posts before they go live?',
        answer:
          'Yes. We share your upcoming content batch in advance so you can review captions and visuals and request tweaks before anything is published.',
      },
      {
        question: 'Which social platforms do you manage?',
        answer:
          'We manage Instagram, Facebook, LinkedIn, and X (Twitter), tailoring sizing and tone appropriately for each audience.',
      },
      {
        question: 'Can you include festival greetings and special offer announcements?',
        answer:
          'Yes. We weave key festivals, seasonal promotions, and product announcements cleanly into your monthly calendar.',
      },
      {
        question: 'Is there a long-term lock-in contract?',
        answer:
          'No. Our monthly SMO plans are flexible and transparent so you stay because you love the output.',
      },
    ],
  },
  {
    path: '/services/content-writing-copywriting',
    tabTitle: 'Content Writing | Kexora',
    title: 'Content Writing & Website Copywriting — Human-Edited | Kexora',
    description:
      'Clarify your brand message and rank higher with 100% original, human-edited website copy, landing page messaging, and search-focused SEO blog articles.',
    ogType: 'website',
    schemaKind: 'service-detail',
    serviceName: 'Content Writing & Website Copywriting',
    pillarName: 'Digital Marketing & SEO',
    lowPriceInr: 1199,
    highPriceInr: 3499,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Content Writing', path: '/services/content-writing-copywriting' },
    ],
    faqs: [
      {
        question: 'How do you learn about our industry before writing?',
        answer:
          'We start with a quick brief covering your services, ideal customers, competitors, and key strengths, then research your niche thoroughly before drafting.',
      },
      {
        question: 'Is the writing 100% original and plagiarism-free?',
        answer:
          'Yes. Every page and article is written fresh for your brand, human-edited for clarity, and checked for originality before delivery.',
      },
      {
        question: 'Can you rewrite our existing website to improve conversions?',
        answer:
          'Yes. We regularly audit and rewrite existing homepages, service pages, and landing funnels to make them simpler, sharper, and more persuasive.',
      },
      {
        question: 'Do you include meta titles and meta descriptions for SEO?',
        answer:
          'Yes. Standard and Premium packages include ready-to-publish SEO titles, meta descriptions, and heading tags for every page or article.',
      },
    ],
  },
  {
    path: '/services/logo-design-brand-identity',
    tabTitle: 'Logo & Brand Identity | Kexora',
    title: 'Logo Designing & Brand Identity Kit — Vector Files | Kexora',
    description:
      'Build a timeless, memorable brand with custom vector logo design, typography rules, color palettes, and complete SVG, AI, PDF, and PNG source files.',
    ogType: 'website',
    schemaKind: 'service-detail',
    serviceName: 'Logo Designing & Brand Identity',
    pillarName: 'Creative & Business Services',
    lowPriceInr: 1199,
    highPriceInr: 3499,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Logo & Brand Identity', path: '/services/logo-design-brand-identity' },
    ],
    faqs: [
      {
        question: 'Will my logo be original enough for Trademark registration?',
        answer:
          'Yes. Every logo is drawn from scratch as original vector artwork—never copied from stock icon packs—making it clean for Trademark filing.',
      },
      {
        question: 'What file formats will I receive on completion?',
        answer:
          'Standard and Premium packages include full editable vector files (SVG, AI, EPS, PDF) alongside transparent PNGs and website favicons.',
      },
      {
        question: 'How fast will I see the first logo concepts?',
        answer:
          'Initial concepts are typically shared within 24–48 hours after we receive your brand brief.',
      },
      {
        question: 'Can you also design our website or packaging using the new brand identity?',
        answer:
          'Yes. Because our brand designers and web engineers work under one roof, your new identity flows seamlessly into your website, app, and brochures.',
      },
    ],
  },
  {
    path: '/services/pdf-brochure-designing',
    tabTitle: 'PDF & Brochure Design | Kexora',
    title: 'PDF, Company Profile & Brochure Designing | Kexora',
    description:
      'Present your business with confidence using executive PDF company profiles, product catalogs, investor pitch decks, and clickable WhatsApp brochures.',
    ogType: 'website',
    schemaKind: 'service-detail',
    serviceName: 'PDF & Brochure Designing',
    pillarName: 'Creative & Business Services',
    lowPriceInr: 1499,
    highPriceInr: 3999,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'PDF & Brochure Design', path: '/services/pdf-brochure-designing' },
    ],
    faqs: [
      {
        question: 'Will the PDF be small enough to share smoothly on WhatsApp?',
        answer:
          'Yes. We always deliver a crisp, compressed digital PDF optimized for instant WhatsApp and email opening alongside a high-resolution print file.',
      },
      {
        question: 'Can you help organize or polish the text for our company profile?',
        answer:
          'Yes. We tidy headings and bullet structure in all tiers, and our Premium tier includes full custom copywriting from scratch.',
      },
      {
        question: 'Can readers tap our phone number or website directly inside the PDF?',
        answer:
          'Yes. In Standard and Premium packages we embed clickable links for your website, WhatsApp chat, email, and phone number.',
      },
      {
        question: 'How many days does brochure design take?',
        answer:
          'Short 2–4 page brochures finish in 2 days, while 8–12 page company profiles and pitch decks are typically ready in 2–4 days.',
      },
    ],
  },
  {
    path: '/services/animated-explainer-videos',
    tabTitle: 'Explainer Videos | Kexora',
    title: 'Animated Explainer Videos — 2D Motion & Voiceover | Kexora',
    description:
      'Explain your product or service in 60 seconds with custom 2D motion graphics, conversion scriptwriting, Hindi or English voiceover, and web/reels exports.',
    ogType: 'website',
    schemaKind: 'service-detail',
    serviceName: 'Animated Explainer Videos',
    pillarName: 'Creative & Business Services',
    lowPriceInr: 4499,
    highPriceInr: 11499,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Explainer Videos', path: '/services/animated-explainer-videos' },
    ],
    faqs: [
      {
        question: 'Do I need to write the script myself?',
        answer:
          'No. Just share your core talking points or website link and we write a crisp, conversion-focused script for your approval.',
      },
      {
        question: 'Can you provide voiceover in Hindi, English, or both?',
        answer:
          'Yes. Standard includes either professional Hindi or English voiceover, and Premium includes dual-language versions with synced subtitles.',
      },
      {
        question: 'Will the video work nicely on Instagram Reels as well as our website?',
        answer:
          'Yes. We export properly framed widescreen (16:9) and vertical (9:16) files so it looks sharp everywhere.',
      },
      {
        question: 'What if I want small edits after viewing the draft?',
        answer:
          'We verify the script and storyboard first, then include dedicated revision rounds on the animated cut to ensure you are 100% happy.',
      },
    ],
  },
  {
    path: '/services/ui-ux-design-figma',
    tabTitle: 'UI/UX & Figma Design | Kexora',
    title: 'UI/UX Design & Figma Prototyping — Design Systems | Kexora',
    description:
      'Design clear, high-converting web apps, mobile apps, and SaaS interfaces in Figma with clickable prototypes, reusable components, and developer handoff.',
    ogType: 'website',
    schemaKind: 'service-detail',
    serviceName: 'UI/UX Design & Branding (Figma)',
    pillarName: 'Creative & Business Services',
    lowPriceInr: 3499,
    highPriceInr: 9999,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'UI/UX & Figma Design', path: '/services/ui-ux-design-figma' },
    ],
    faqs: [
      {
        question: 'Will I receive full ownership of the Figma source file?',
        answer:
          'Yes. We transfer or share full edit ownership of the organized Figma file along with all icons, tokens, and exported assets.',
      },
      {
        question: 'Can we test the clickable prototype on our phone before coding?',
        answer:
          'Yes. Our interactive Figma prototypes open right on mobile and desktop browsers so you and your team can tap through every flow.',
      },
      {
        question: 'Can Kexora also code the approved Figma design afterward?',
        answer:
          'Absolutely. Our engineers work directly alongside our designers so transitioning from approved Figma screens into production React, Flutter, or web code is seamless.',
      },
      {
        question: 'Can you redesign just our existing dashboard or checkout flow?',
        answer:
          'Yes. Our Basic tier is specifically built for focused 5-screen revamps like landing pages, checkouts, or app MVPs.',
      },
    ],
  },
  {
    path: '/services/gst-trademark-registration',
    tabTitle: 'GST & Trademark | Kexora',
    title: 'GST & Trademark Registration Services India | Kexora',
    description:
      'Get fast, hassle-free GST registration and Brand Name or Logo Trademark (TM-A) filing in India with document guidance and transparent tracking.',
    ogType: 'website',
    schemaKind: 'service-detail',
    serviceName: 'GST & Trademark Registration',
    pillarName: 'Creative & Business Services',
    lowPriceInr: 1499,
    highPriceInr: 4499,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'GST & Trademark', path: '/services/gst-trademark-registration' },
    ],
    faqs: [
      {
        question: 'Are statutory government filing fees separate from professional fees?',
        answer:
          'Government statutory fees (such as the Trademark registry fee) are billed transparently at actuals, and we help eligible founders register MSME Udyam first to unlock the 50% government fee rebate.',
      },
      {
        question: 'How soon can I use the ™ symbol next to my brand name?',
        answer:
          'As soon as your TM-A application is submitted and the official acknowledgment number is generated—typically within 24–48 hours of document receipt.',
      },
      {
        question: 'What documents are required for GST registration?',
        answer:
          'Typically PAN, Aadhaar, passport photo, bank proof, and a business address proof (electricity bill/rent agreement/NOC). We review every document before uploading to prevent rejections.',
      },
      {
        question: 'Can I bundle GST & Trademark with my website or logo launch?',
        answer:
          'Yes. Many Kexora founders combine logo design, website launch, and GST/Trademark filing together for one streamlined startup kickoff.',
      },
    ],
  },
  {
    path: '/services/iso-company-registration',
    tabTitle: 'ISO & Company Setup | Kexora',
    title: 'ISO 9001 & Company Registration (Pvt Ltd, LLP, MSME) | Kexora',
    description:
      'Incorporate your Private Limited, LLP, OPC, or MSME business and obtain verifiable ISO 9001:2015 certification with transparent end-to-end compliance guidance.',
    ogType: 'website',
    schemaKind: 'service-detail',
    serviceName: 'ISO & Company Registration',
    pillarName: 'Creative & Business Services',
    lowPriceInr: 2999,
    highPriceInr: 8499,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'ISO & Company Setup', path: '/services/iso-company-registration' },
    ],
    faqs: [
      {
        question: 'Not sure whether to register an LLP, OPC, or Private Limited company?',
        answer:
          'We walk you through the pros, compliance requirements, and costs of each structure in plain English during your free consultation before filing.',
      },
      {
        question: 'Can clients verify our ISO 9001:2015 certificate online?',
        answer:
          'Yes. Our ISO 9001:2015 certificates include online verification details so corporate buyers and tender portals can confirm authenticity.',
      },
      {
        question: 'Is the entire process handled online without visiting government offices?',
        answer:
          'Yes. All document verification, digital signatures (DSC), and MCA/MSME/ISO filings are completed 100% remotely.',
      },
      {
        question: 'How long does full company incorporation usually take?',
        answer:
          'MSME registration completes in 2–4 days, while Private Limited or LLP incorporation with ISO certification typically completes in 5–12 days depending on MCA name approval.',
      },
    ],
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
  ...SERVICE_DETAIL_ROUTES,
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
    title: 'Our Tools — Privacy-First Browser Utilities Lab | Kexora',
    description:
      'Explore Kexora Tools Lab — practical, privacy-first browser utilities engineered from scratch to run locally with zero ads and zero login walls.',
    ogType: 'website',
    schemaKind: 'breadcrumb',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Tools', path: '/our-tools' },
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

  if (route.schemaKind === 'service-detail') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': `${canonicalUrl}#service`,
          name: route.serviceName || route.title,
          serviceType: route.pillarName,
          description: route.description,
          url: canonicalUrl,
          provider: KEXORA_PUBLISHER,
          areaServed: ['India', 'Worldwide'],
          offers: {
            '@type': 'AggregateOffer',
            priceCurrency: 'INR',
            lowPrice: String(route.lowPriceInr),
            highPrice: String(route.highPriceInr),
            offerCount: '3',
          },
        },
        {
          '@type': 'FAQPage',
          '@id': `${canonicalUrl}#faq`,
          mainEntity: (route.faqs || []).map((faq) => ({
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

// Clean stale subdirectories in dist/news and dist/services before writing fresh flat HTML routes
for (const dirName of ['news', 'services']) {
  const targetDir = path.join(DIST_DIR, dirName);
  if (fs.existsSync(targetDir)) {
    fs.rmSync(targetDir, { recursive: true, force: true });
  }
}

const baseHtml = fs.readFileSync(INDEX_HTML_PATH, 'utf-8');
let generatedCount = 0;

// Clean root index.html placeholder while keeping canonical https://kexora.in/
const rootRoute = ROUTES.find((r) => r.path === '/');
if (rootRoute) {
  fs.writeFileSync(INDEX_HTML_PATH, buildRouteHtml(baseHtml, rootRoute), 'utf-8');
}

// Output flat HTML files (e.g. dist/services.html, dist/services/seo-optimization.html)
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

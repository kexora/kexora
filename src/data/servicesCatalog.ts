import { INDIVIDUAL_SERVICE_PRICING } from './agencyData';
import type { ServicePricingItem } from '../types';

export type ServicePillarId =
  | 'web-dev'
  | 'app-game'
  | 'seo-marketing'
  | 'creative-business';

export interface ServiceCapability {
  title: string;
  description: string;
}

export interface ServiceComparisonHighlight {
  feature: string;
  basic: string;
  standard: string;
  premium: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceCatalogEntry {
  id: string;
  index: string;
  slug: string;
  path: string;
  pillarId: ServicePillarId;
  pillarName: string;
  title: string;
  shortTitle: string;
  tabTitle: string;
  seoTitle: string;
  seoDescription: string;
  plainSummary: string;
  overview: string;
  turnaround: string;
  billingCycle: 'one-time' | 'monthly';
  billingLabel: string;
  microDeliverables: string[];
  whoNeedsThis: string[];
  coreCapabilities: ServiceCapability[];
  comparisonRows: ServiceComparisonHighlight[];
  faqs: ServiceFaqItem[];
}

interface ServiceEnrichment {
  slug: string;
  shortTitle: string;
  tabTitle: string;
  seoTitle: string;
  seoDescription: string;
  plainSummary: string;
  overview: string;
  microDeliverables: string[];
  whoNeedsThis: string[];
  coreCapabilities: ServiceCapability[];
  comparisonRows: ServiceComparisonHighlight[];
  faqs: ServiceFaqItem[];
}

const SERVICE_ENRICHMENTS: Record<string, ServiceEnrichment> = {
  // ==========================================================================
  // PILLAR 1: WEB DESIGN & DEVELOPMENT
  // ==========================================================================
  'srv-ecommerce-custom-web': {
    slug: 'ecommerce-custom-web-design',
    shortTitle: 'Ecommerce & Custom Web',
    tabTitle: 'Ecommerce & Custom Web | Kexora',
    seoTitle: 'Ecommerce & Custom Web Design — Fast Online Stores | Kexora',
    seoDescription:
      'Launch a fast custom website or D2C online store with 0.3s load speeds, Razorpay and UPI checkout, mobile-first design, and clean product SEO.',
    plainSummary:
      'Custom-designed websites and online stores built from scratch so your pages load instantly on mobile phones and turn visitors into paying customers.',
    overview:
      'We design and code custom business websites and D2C online stores tailored around how your customers actually browse and buy. Instead of slow, bloated templates, you get a clean, lightning-fast storefront with smooth UPI and card checkout that boosts conversion rates.',
    microDeliverables: ['Custom UI/UX', 'Razorpay & UPI', '0.3s Load Speed', 'Admin Dashboard'],
    whoNeedsThis: [
      'D2C brands and retail shops moving from WhatsApp orders to an automated online store.',
      'Growing companies frustrated with slow websites that lose mobile shoppers before checkout.',
      'Founders who want a clean, distinctive brand design instead of a look-alike template.',
      'Businesses needing smooth Indian & global payments (UPI, Razorpay, Stripe, cards).',
    ],
    coreCapabilities: [
      {
        title: 'Mobile-First Custom Design',
        description:
          'Every screen is designed around thumb-friendly shopping and clear product storytelling so visitors trust your brand immediately.',
      },
      {
        title: 'Sub-Second Speed Engineering',
        description:
          'Clean custom code ensures your pages open in roughly 0.3 seconds, keeping shoppers engaged even on regular 4G connections.',
      },
      {
        title: 'Frictionless UPI & Card Checkout',
        description:
          'Built-in Razorpay, Stripe, and UPI checkout flows reduce abandoned carts and send automatic order confirmation alerts.',
      },
      {
        title: 'Simple Product & Order Management',
        description:
          'Add new products, update prices, manage discounts, and track customer orders from an easy-to-use admin dashboard.',
      },
    ],
    comparisonRows: [
      {
        feature: 'Product & Page Capacity',
        basic: 'Up to 25 products',
        standard: 'Up to 200 products',
        premium: 'Unlimited products & categories',
      },
      {
        feature: 'Checkout & Shipping',
        basic: 'UPI / WhatsApp checkout',
        standard: 'Full cart, coupons & Razorpay/Stripe',
        premium: 'Multi-currency + automated courier & GST billing',
      },
      {
        feature: 'SEO & Performance Setup',
        basic: 'Fast load + basic meta tags',
        standard: '99+ Core Web Vitals + Product Schema',
        premium: 'Full AI-SEO graphs + Edge CDN caching',
      },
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

  'srv-responsive-wordpress': {
    slug: 'responsive-wordpress-sites',
    shortTitle: 'WordPress Sites',
    tabTitle: 'WordPress Sites | Kexora',
    seoTitle: 'Responsive & WordPress Website Design — Clean CMS | Kexora',
    seoDescription:
      'Get a fast, secure, mobile-friendly WordPress website with custom brand styling, easy page editing, and foundational Google SEO built by Kexora.',
    plainSummary:
      'Clean, fast-loading WordPress websites styled for your brand so your team can update text, images, and blog posts anytime with zero technical friction.',
    overview:
      'WordPress does not have to be slow or messy. We build lightweight, cleanly structured WordPress websites with custom layouts, proper security hardening, and simple editing controls so your team stays in complete control of day-to-day updates.',
    microDeliverables: ['Custom Brand Styling', 'Easy Visual Editor', 'Security Hardening', 'On-Page SEO'],
    whoNeedsThis: [
      'Service businesses, clinics, consultants, and agencies that publish updates regularly.',
      'Local companies wanting an affordable, professional website ready in under a week.',
      'Marketing teams who prefer familiar WordPress editing for landing pages and blogs.',
      'Existing WordPress owners looking to replace a sluggish, cluttered theme.',
    ],
    coreCapabilities: [
      {
        title: 'Bespoke Visual Styling',
        description:
          'Tailored typography, spacing, and layouts aligned with your brand—never a recycled, overcrowded theme demo.',
      },
      {
        title: 'Easy Content & Blog Updates',
        description:
          'Edit headlines, swap images, or publish new articles in minutes with a clean, clutter-free admin dashboard.',
      },
      {
        title: 'Speed & Security Hardening',
        description:
          'We strip unnecessary plugins, configure caching and SSL, and lock down login security for fast, dependable uptime.',
      },
      {
        title: 'Built-In Lead Capture & SEO',
        description:
          'Clean enquiry forms, WhatsApp click-to-chat, Google Maps embeds, and properly structured meta tags included.',
      },
    ],
    comparisonRows: [
      {
        feature: 'Included Pages',
        basic: 'Up to 3 responsive pages',
        standard: '6–8 custom business pages + blog',
        premium: '15+ pages + custom post types',
      },
      {
        feature: 'Speed & Protection',
        basic: 'Standard caching & SSL',
        standard: '95+ PageSpeed + firewall hardening',
        premium: 'Cloudflare CDN + daily automated backups',
      },
      {
        feature: 'SEO & Integrations',
        basic: 'Core meta tags & contact form',
        standard: 'On-page SEO + WhatsApp & Maps',
        premium: 'Schema.org sitelinks + CRM webhooks',
      },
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

  'srv-php-cms-dev': {
    slug: 'php-cms-web-development',
    shortTitle: 'PHP & CMS Development',
    tabTitle: 'PHP & CMS Development | Kexora',
    seoTitle: 'PHP & Custom CMS Web Development — Scalable Backends | Kexora',
    seoDescription:
      'Build reliable dynamic PHP, Laravel, and MySQL web applications with custom admin panels, role permissions, and clean SQL architecture.',
    plainSummary:
      'Custom PHP, Laravel, and database-driven websites built for businesses that need tailored admin panels, structured records, and dependable performance.',
    overview:
      'When off-the-shelf CMS platforms feel restrictive, a custom PHP or Laravel application gives you complete flexibility. We engineer clean relational databases, role-based admin dashboards, and fast server-rendered pages built to handle real business workflows.',
    microDeliverables: ['PHP / Laravel Core', 'MySQL Database', 'Role-Based Admin', 'CSV & PDF Reports'],
    whoNeedsThis: [
      'Institutes, directories, and service firms managing structured records and enquiries.',
      'Businesses outgrowing spreadsheets that need a custom private admin system.',
      'Companies maintaining or modernizing an existing PHP/MySQL web platform.',
      'Teams requiring specific staff permissions, approvals, and downloadable reports.',
    ],
    coreCapabilities: [
      {
        title: 'Clean Relational Database Design',
        description:
          'Properly indexed SQL tables keep searches, filters, and reports fast even as your customer and order records grow.',
      },
      {
        title: 'Role-Based Admin Control',
        description:
          'Assign distinct permissions for admins, editors, and staff so everyone sees only the tools they need.',
      },
      {
        title: 'Security Best Practices',
        description:
          'Parameterized queries, CSRF protection, encrypted passwords, and automated backups protect your business data.',
      },
      {
        title: 'Exportable Business Reports',
        description:
          'Generate clean CSV spreadsheets and branded PDF receipts or summaries directly from your admin panel.',
      },
    ],
    comparisonRows: [
      {
        feature: 'Application Scope',
        basic: 'Up to 5 dynamic modules',
        standard: 'Custom PHP/Laravel CMS + reports',
        premium: 'Multi-role platform + Redis & queues',
      },
      {
        feature: 'Database & Security',
        basic: 'Structured MySQL + SSL',
        standard: 'Indexed SQL + automated backups',
        premium: 'Audit logs + high-concurrency tuning',
      },
      {
        feature: 'API & Exports',
        basic: 'Standard enquiry forms',
        standard: 'CSV/PDF exports + API docs',
        premium: 'Payment gateways + third-party API sync',
      },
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

  'srv-web-portal-api': {
    slug: 'web-portal-api-integration',
    shortTitle: 'Web Portals & APIs',
    tabTitle: 'Web Portals & APIs | Kexora',
    seoTitle: 'Web Portal & API Integration — B2B & SaaS Dashboards | Kexora',
    seoDescription:
      'Build custom B2B client portals, SaaS dashboards, and seamless REST/GraphQL API integrations for payments, shipping, CRM, and WhatsApp.',
    plainSummary:
      'Custom client portals, internal dashboards, and API connections that bring your orders, payments, CRM, and operations into one smooth workspace.',
    overview:
      'Stop juggling five disconnected tools and manual spreadsheets. We engineer secure B2B client portals, SaaS dashboards, and real-time API integrations that connect your website directly to payment gateways, logistics partners, WhatsApp alerts, and accounting tools.',
    microDeliverables: ['B2B Client Portal', 'REST & GraphQL APIs', 'Live Analytics', 'Role Permissions'],
    whoNeedsThis: [
      'B2B suppliers, logistics firms, and agencies giving clients self-service order tracking.',
      'Founders launching a custom SaaS dashboard or subscription web application.',
      'Operations teams wanting automatic sync between website leads, CRM, and WhatsApp.',
      'Companies connecting legacy software to modern payment, courier, or ERP APIs.',
    ],
    coreCapabilities: [
      {
        title: 'Tailored Client & Team Dashboards',
        description:
          'Clean, responsive workspaces where customers or staff can log in, track live status, upload documents, and download invoices.',
      },
      {
        title: 'Seamless Third-Party API Sync',
        description:
          'Reliable integrations with Razorpay, Stripe, Shiprocket, WhatsApp Business API, CRMs, and accounting platforms.',
      },
      {
        title: 'Secure Access & Audit Trails',
        description:
          'Encrypted token authentication, role permissions, and clear activity logs keep sensitive business records protected.',
      },
      {
        title: 'Built to Scale Cleanly',
        description:
          'Modular backend architecture handles growing user volume smoothly without slow page refreshes or timeouts.',
      },
    ],
    comparisonRows: [
      {
        feature: 'Portal & Integration Scope',
        basic: '1 login workflow or 1 external API',
        standard: 'Full B2B portal + up to 3 API integrations',
        premium: 'Multi-tenant SaaS portal + unlimited webhooks',
      },
      {
        feature: 'Real-Time Features',
        basic: 'Status tracking & clean UI',
        standard: 'Interactive charts, uploads & PDF receipts',
        premium: 'Live WebSockets + ERP/Tally automation',
      },
      {
        feature: 'Security & Architecture',
        basic: 'Encrypted auth & error logging',
        standard: 'RBAC permissions + load testing',
        premium: 'End-to-end encryption + failover setup',
      },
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

  'srv-landing-news-site': {
    slug: 'landing-page-news-website',
    shortTitle: 'Landing & News Sites',
    tabTitle: 'Landing & News Sites | Kexora',
    seoTitle: 'Landing Page & News Website Design — 0.3s Speed | Kexora',
    seoDescription:
      'Launch high-converting ad landing pages or fast digital news and media portals with instant load speeds, publisher CMS, and Google News schema.',
    plainSummary:
      'High-converting campaign landing pages and fast-loading digital news portals built to capture more leads, boost ad returns, and rank in Google News.',
    overview:
      'Whether you are running paid ads that need instant conversion or publishing daily breaking news for thousands of readers, speed and clarity decide your revenue. We craft crisp landing pages and scalable news portals engineered for rapid reading and clean search indexing.',
    microDeliverables: ['0.3s Instant Load', 'Lead Capture Funnel', 'News Publisher CMS', 'Google News Schema'],
    whoNeedsThis: [
      'Brands running Instagram, Facebook, or Google Ads who want higher lead conversion.',
      'Digital newsrooms, regional publishers, and magazines launching an online media portal.',
      'Coaches, product launches, and event organizers needing a sharp single-page funnel.',
      'Publishers looking for clean AdSense placement and Google Discover readiness.',
    ],
    coreCapabilities: [
      {
        title: 'Conversion-Focused Layouts',
        description:
          'Clear headlines, trust proof, and frictionless enquiry or WhatsApp buttons designed to turn clicks into real leads.',
      },
      {
        title: 'Newsroom Publishing Made Simple',
        description:
          'Publish breaking news, categorize stories, manage reporter profiles, and attach e-Paper PDFs from a clean dashboard.',
      },
      {
        title: 'Google News & Discover Markup',
        description:
          'Built-in NewsArticle JSON-LD, clean RSS feeds, and fast mobile rendering help your stories get indexed rapidly.',
      },
      {
        title: 'Ad & Analytics Ready',
        description:
          'Pre-configured placements for Google AdSense, Meta Pixel, and Google Ads conversion tracking without slowing the page.',
      },
    ],
    comparisonRows: [
      {
        feature: 'Page & Content Scope',
        basic: '1 high-converting landing page',
        standard: 'Multi-section funnel OR news portal grid',
        premium: 'Full media house portal + e-Paper & tickers',
      },
      {
        feature: 'Publishing & Tracking',
        basic: 'Lead form + Pixel / Ads tag',
        standard: 'Publisher CMS, RSS & AdSense slots',
        premium: 'Multi-reporter roles, video reels & push alerts',
      },
      {
        feature: 'SEO & Traffic Readiness',
        basic: '0.3s mobile speed setup',
        standard: 'NewsArticle schema + 99+ PageSpeed',
        premium: 'High-traffic CDN + Google Publisher Center',
      },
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

  'srv-multivendor-ecommerce': {
    slug: 'multi-vendor-ecommerce',
    shortTitle: 'Multi-Vendor Stores',
    tabTitle: 'Multi-Vendor Stores | Kexora',
    seoTitle: 'Multi-Vendor Ecommerce Marketplace Development | Kexora',
    seoDescription:
      'Build a turnkey multi-vendor marketplace where sellers onboard, list products, manage orders, and receive automated split payouts with GST invoices.',
    plainSummary:
      'A complete online marketplace platform where multiple sellers can register, list products, manage orders, and receive automated commission payouts.',
    overview:
      'Launch your own niche or regional marketplace without paying massive enterprise licensing fees. We build turnkey multi-vendor platforms with clean buyer shopping flows, dedicated seller dashboards, automated split settlements, and transparent commission controls.',
    microDeliverables: ['Seller Dashboards', 'Split Payouts', 'Commission Engine', 'GST Invoices'],
    whoNeedsThis: [
      'Entrepreneurs launching a niche B2C or B2B marketplace across fashion, food, or crafts.',
      'Wholesale collectives and regional retail hubs bringing local sellers online together.',
      'Brands expanding their existing store to allow curated third-party partner brands.',
      'Founders needing automated Razorpay Route payouts and GST-compliant invoicing.',
    ],
    coreCapabilities: [
      {
        title: 'Self-Service Seller Onboarding',
        description:
          'Vendors can apply, complete verification, upload products, set stock levels, and track earnings from their own portal.',
      },
      {
        title: 'Automated Commission & Split Payouts',
        description:
          'Set global or category-level commissions and split order settlements automatically via Razorpay Route or Stripe.',
      },
      {
        title: 'Unified Buyer Checkout',
        description:
          'Customers can shop from multiple sellers in a single cart with live order tracking, verified reviews, and easy returns.',
      },
      {
        title: 'Central Marketplace Governance',
        description:
          'Approve listings, monitor seller performance, manage promotional banners, and generate GST invoices from one master panel.',
      },
    ],
    comparisonRows: [
      {
        feature: 'Vendor Capacity',
        basic: 'Up to 20 onboarded sellers',
        standard: 'Unlimited vendors + seller dashboards',
        premium: 'Unlimited sellers + KYC & bulk Excel upload',
      },
      {
        feature: 'Payouts & Billing',
        basic: 'Manual payout ledger & commission tracker',
        standard: 'Automated split payouts + GST invoices',
        premium: 'Courier API, pin-code routing & ad slots',
      },
      {
        feature: 'Buyer Experience',
        basic: 'Mobile-first store & category search',
        standard: 'Tracking, reviews, coupons & returns',
        premium: 'Installable PWA + AI product recommendations',
      },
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

  // ==========================================================================
  // PILLAR 2: APP & GAME DEVELOPMENT
  // ==========================================================================
  'srv-android-ios-app': {
    slug: 'android-ios-mobile-apps',
    shortTitle: 'Android & iOS Apps',
    tabTitle: 'Android & iOS Apps | Kexora',
    seoTitle: 'Android & iOS Mobile App Development — 60fps Apps | Kexora',
    seoDescription:
      'Build fast, reliable Android and iOS mobile apps with smooth 60fps interfaces, secure OTP login, cloud backends, UPI payments, and store launch support.',
    plainSummary:
      'Custom Android and iOS mobile applications engineered for smooth everyday use—complete with secure login, push alerts, payments, and a web admin panel.',
    overview:
      'Great mobile apps feel effortless from the very first tap. We design and engineer Android and iOS applications backed by reliable cloud APIs, clean authentication, real-time notifications, and full Play Store and App Store publishing assistance.',
    microDeliverables: ['Android & iOS', '60fps Smooth UI', 'OTP & Cloud Backend', 'Store Publishing'],
    whoNeedsThis: [
      'Startups turning a validated idea into a polished customer-facing mobile app.',
      'Retailers, clinics, and service brands offering direct booking or ordering on phones.',
      'Enterprises equipping field teams with a dedicated mobile operations app.',
      'Founders seeking one senior team for UI design, mobile code, backend API, and launch.',
    ],
    coreCapabilities: [
      {
        title: 'Clean, Responsive Mobile UX',
        description:
          'Smooth 60fps transitions and intuitive navigation tailored to both Android Material and iOS conventions.',
      },
      {
        title: 'Secure Cloud Backend & Login',
        description:
          'Fast OTP, email, or social sign-in connected to an encrypted cloud database that stays reliable under heavy usage.',
      },
      {
        title: 'Push Alerts & In-App Payments',
        description:
          'Keep users coming back with timely push notifications and seamless UPI, card, or subscription checkout.',
      },
      {
        title: 'Web Admin Panel & Store Submission',
        description:
          'Manage users, orders, and content from a browser dashboard while we handle Google Play and App Store publishing.',
      },
    ],
    comparisonRows: [
      {
        feature: 'Platform & Screens',
        basic: 'Android MVP (up to 5 screens)',
        standard: 'Android & iOS (up to 12 custom screens)',
        premium: 'Unlimited screens + offline & live GPS',
      },
      {
        feature: 'Backend & Payments',
        basic: 'OTP login + cloud database',
        standard: 'Cloud API + UPI/Razorpay + web admin',
        premium: 'Real-time WebSockets, chat & CI/CD scaling',
      },
      {
        feature: 'Store Launch & Warranty',
        basic: 'Signed APK / AAB bundle ready',
        standard: 'Play Store & App Store launch + 30-day warranty',
        premium: 'Full ASO launch kit + 24/7 CTO SLA',
      },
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

  'srv-cross-platform-flutter-rn': {
    slug: 'cross-platform-flutter-react-native',
    shortTitle: 'Flutter & React Native',
    tabTitle: 'Flutter & React Native | Kexora',
    seoTitle: 'Cross-Platform App Development (Flutter & React Native) | Kexora',
    seoDescription:
      'Launch on both Android and iOS faster from one clean Flutter or React Native codebase with native 60fps performance and lower maintenance costs.',
    plainSummary:
      'Build once and launch smoothly on both Android and iOS using Flutter or React Native—cutting development time and ongoing upkeep nearly in half.',
    overview:
      'Cross-platform engineering lets you reach both Android and iOS users simultaneously without paying for two separate teams. Using Flutter or React Native, we deliver native-feeling performance, offline storage, camera/GPS access, and consistent brand polish on every screen.',
    microDeliverables: ['Single Codebase', 'Android & iOS', 'Offline Sync', 'Hardware APIs'],
    whoNeedsThis: [
      'Startups wanting to launch on Android and iOS simultaneously on a smart budget.',
      'Product teams who want faster feature rollouts without maintaining two codebases.',
      'Businesses needing camera, GPS, QR scanning, or offline data sync on phones.',
      'Web companies extending their React product into mobile with shared engineering patterns.',
    ],
    coreCapabilities: [
      {
        title: 'One Codebase, Two App Stores',
        description:
          'Ship identical quality on Android and iOS while reducing long-term maintenance and update turnaround.',
      },
      {
        title: 'Native Hardware & Offline Support',
        description:
          'Smooth integration with device camera, GPS location, push alerts, biometrics, and local offline storage.',
      },
      {
        title: 'Fluid 60fps Animations',
        description:
          'Carefully tuned rendering and clean state management keep scrolling, forms, and transitions crisp on budget and flagship phones alike.',
      },
      {
        title: 'Integrated Web Admin Dashboard',
        description:
          'Control app content, notifications, and customer activity centrally from a clean browser portal.',
      },
    ],
    comparisonRows: [
      {
        feature: 'Screens & Architecture',
        basic: 'Up to 5 MVP screens (Android & iOS)',
        standard: '10–12 custom screens + 60fps animations',
        premium: 'Multi-module super-app + native bridges',
      },
      {
        feature: 'Device & Sync Capabilities',
        basic: 'REST API binding & user auth',
        standard: 'Offline sync, camera/GPS, push & UPI',
        premium: 'Live chat/video, background GPS & multi-language',
      },
      {
        feature: 'Launch & Telemetry',
        basic: 'Production builds + basic admin',
        standard: 'Full web admin + store bundles',
        premium: 'Cloud auto-scaling, Crashlytics & publishing',
      },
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

  'srv-2d-3d-mobile-game': {
    slug: '2d-3d-mobile-game-development',
    shortTitle: '2D & 3D Mobile Games',
    tabTitle: '2D & 3D Mobile Games | Kexora',
    seoTitle: '2D & 3D Mobile Game Development — Play Store Ready | Kexora',
    seoDescription:
      'Create engaging 2D and 3D mobile games with responsive 60fps controls, level progression, leaderboards, AdMob or IAP monetization, and store launch.',
    plainSummary:
      'Fun, responsive 2D and 3D mobile games built with crisp art, smooth 60fps physics, leaderboards, and built-in ad or in-app purchase monetization.',
    overview:
      'Whether you are creating an addictive casual puzzle game, a branded arcade experience, or a multiplayer 3D title, great gameplay comes down to tight controls and rewarding progression. We handle game mechanics, custom art, sound effects, monetization, and store publishing.',
    microDeliverables: ['2D & 3D Physics', '60fps Touch Controls', 'Leaderboards & Coins', 'AdMob & IAP'],
    whoNeedsThis: [
      'Indie founders and gaming startups launching casual, arcade, puzzle, or board games.',
      'Brands creating interactive mobile games to grow engagement and retention.',
      'Creators wanting clean AdMob rewarded ads and in-app coin/skin economies.',
      'Studios building real-time multiplayer rooms, daily tournaments, or live-ops events.',
    ],
    coreCapabilities: [
      {
        title: 'Tight 60fps Gameplay & Physics',
        description:
          'Responsive touch controls and smooth frame pacing engineered to run reliably across mid-range and flagship phones.',
      },
      {
        title: 'Progression, Rewards & Leaderboards',
        description:
          'Multi-level progression, daily rewards, unlockable skins, and cloud leaderboards that keep players coming back.',
      },
      {
        title: 'Ethical Monetization Integration',
        description:
          'Clean AdMob banner/rewarded ads and Google Play / App Store in-app purchases configured without ruining gameplay.',
      },
      {
        title: 'Custom Art, Audio & Store Packaging',
        description:
          'Cohesive visuals, crisp sound effects, and store-ready AAB/IPA packages tested across multiple screen sizes.',
      },
    ],
    comparisonRows: [
      {
        feature: 'Game Scope & Levels',
        basic: '2D casual/puzzle (up to 5 levels / endless)',
        standard: 'Custom 2D or 3D game (15+ levels + shop)',
        premium: 'Multiplayer 2D/3D with rooms & tournaments',
      },
      {
        feature: 'Monetization & Economy',
        basic: 'AdMob banners & interstitials',
        standard: 'Rewarded ads, coin shop & IAP',
        premium: 'Live-ops admin, events & anti-cheat server',
      },
      {
        feature: 'Art, Audio & Publishing',
        basic: 'SFX, high-scores & Play Store bundle',
        standard: 'Custom art, cloud leaderboards & publishing',
        premium: 'Custom 3D shaders + priority studio support',
      },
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

  'srv-html5-webgl-unity': {
    slug: 'html5-webgl-unity-games',
    shortTitle: 'HTML5 & Unity Games',
    tabTitle: 'HTML5 & Unity Games | Kexora',
    seoTitle: 'HTML5, WebGL & Unity Browser Game Development | Kexora',
    seoDescription:
      'Launch zero-install HTML5, WebGL, and Unity browser games or interactive 3D brand experiences that run smoothly on mobile and desktop browsers.',
    plainSummary:
      'Instant-play browser games and interactive 3D WebGL experiences that open right inside any mobile or desktop browser—with zero app download required.',
    overview:
      'Remove the friction of app store installs. Our HTML5 Canvas, WebGL, and Unity Web builds let users tap a link and start playing or exploring in seconds—perfect for marketing campaigns, educational portals, and interactive 3D product showcases.',
    microDeliverables: ['Zero-Install Play', 'HTML5 & WebGL', 'Mobile + Desktop', 'Score & Lead API'],
    whoNeedsThis: [
      'Brands running promotional spin-to-win, quiz, or mini-game marketing campaigns.',
      'E-commerce companies showcasing interactive 3D product viewers directly on their site.',
      'EdTech platforms building gamified learning modules for school or college browsers.',
      'Web portals adding instant-play games to increase session time and repeat visits.',
    ],
    coreCapabilities: [
      {
        title: 'Instant Browser Launch',
        description:
          'Optimized asset compression ensures fast initial loading on Chrome, Safari, and mobile browsers with zero installation.',
      },
      {
        title: 'Adaptive Touch & Keyboard Controls',
        description:
          'Smooth controls automatically adapt between phone touchscreens, tablets, and desktop mouse/keyboard setups.',
      },
      {
        title: 'Lead Capture & Reward APIs',
        description:
          'Connect game scores directly to coupon unlocks, user sign-ups, or live promotional leaderboards.',
      },
      {
        title: 'Easy Website Embedding',
        description:
          'Drop cleanly onto any landing page, React app, or CMS site with responsive scaling and analytics tracking.',
      },
    ],
    comparisonRows: [
      {
        feature: 'Interactive Format',
        basic: '2D HTML5 mini-game or brand quiz',
        standard: 'Custom HTML5 / WebGL / Unity game',
        premium: '3D WebGL configurator or multiplayer game',
      },
      {
        feature: 'Lead & Score Integration',
        basic: 'Score end-screen CTA + brand logo',
        standard: 'Live leaderboard API + coupon rewards',
        premium: 'Cart sync, multiplayer & event analytics',
      },
      {
        feature: 'Browser Performance',
        basic: 'Lightweight embeddable bundle',
        standard: '60fps compressed iOS/Android/Desktop build',
        premium: 'CDN asset streaming for sub-2s load',
      },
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

  'srv-pwa-custom-utilities': {
    slug: 'progressive-web-apps-pwa',
    shortTitle: 'Progressive Web Apps',
    tabTitle: 'Progressive Web Apps | Kexora',
    seoTitle: 'Progressive Web Apps (PWA) & Custom Browser Utilities | Kexora',
    seoDescription:
      'Build installable, offline-capable Progressive Web Apps and fast business utilities with instant updates and zero App Store commission fees.',
    plainSummary:
      'Fast, installable web apps and custom business utilities that add straight to any phone home screen, work offline, and skip app store commissions.',
    overview:
      'A Progressive Web App combines the reach of the web with the feel of a mobile app. Just like our flagship Digi Sagun platform and browser utilities, we build offline-ready PWAs with sub-100ms search, PDF exports, and instant updates across Android, iOS, and desktop.',
    microDeliverables: ['Installable on Phone', 'Works Offline', 'Sub-100ms Search', 'Zero Store Fees'],
    whoNeedsThis: [
      'Businesses wanting an app-like experience without waiting on app store approvals.',
      'Field teams, event organizers, and retailers who need tools that still work offline.',
      'Founders launching free lead-magnet calculators, readers, or utility micro-apps.',
      'Companies looking to avoid 15–30% app store fees on digital subscriptions or orders.',
    ],
    coreCapabilities: [
      {
        title: 'One-Tap Home Screen Install',
        description:
          'Users install your app straight from Chrome or Safari with your custom icon and full-screen app layout.',
      },
      {
        title: 'Offline-First Reliability',
        description:
          'Service worker caching and local IndexedDB storage keep screens usable even in low-signal areas, syncing when online.',
      },
      {
        title: 'Instant Search & PDF/CSV Export',
        description:
          'Search thousands of records in milliseconds and export clean ledgers, receipts, or reports with one tap.',
      },
      {
        title: 'Instant Updates for Everyone',
        description:
          'Roll out fixes and new features immediately without forcing customers to download heavy store updates.',
      },
    ],
    comparisonRows: [
      {
        feature: 'App & Utility Scope',
        basic: 'Installable PWA + 1 core browser utility',
        standard: 'Multi-screen PWA + cloud sync & login',
        premium: 'Enterprise offline suite + QR/barcode & push',
      },
      {
        feature: 'Data & Export Tools',
        basic: 'Instant search & basic export',
        standard: 'IndexedDB sync + PDF/CSV & WhatsApp share',
        premium: 'Multi-branch admin, audit logs & backups',
      },
      {
        feature: 'Platform Coverage',
        basic: 'Android, iOS & Desktop installable',
        standard: 'Role permissions + sub-100ms local search',
        premium: '99+ Lighthouse PWA + custom API bridges',
      },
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

  'srv-app-store-publishing-aso': {
    slug: 'app-store-play-store-publishing-aso',
    shortTitle: 'App Store & ASO',
    tabTitle: 'App Store & ASO | Kexora',
    seoTitle: 'App Store & Google Play Publishing + ASO Optimization | Kexora',
    seoDescription:
      'Get your Android or iOS app approved smoothly on Google Play and the Apple App Store with compliant builds, high-converting screenshots, and keyword ASO.',
    plainSummary:
      'Hassle-free Google Play and Apple App Store publishing—including policy compliance, sharp store screenshots, and keyword optimization for more downloads.',
    overview:
      'Getting stuck in Google Play or Apple App Store review rejections can delay your launch by weeks. We handle signed bundle prep, data-safety forms, privacy pages, high-converting visual screenshots, and App Store Optimization (ASO) so your app goes live cleanly and gets discovered.',
    microDeliverables: ['Play & App Store', 'Compliance Review', 'Store Screenshots', 'Keyword ASO'],
    whoNeedsThis: [
      'Founders who built an Android or iOS app and want smooth first-time store approval.',
      'App owners facing policy rejections, Data Safety flags, or metadata warnings.',
      'Teams whose app is live but struggling to rank for relevant search keywords.',
      'Startups needing polished device mockup screenshots and persuasive store copy.',
    ],
    coreCapabilities: [
      {
        title: 'Store Compliance & Policy Prep',
        description:
          'We verify signed AAB/IPA bundles, privacy policies, Data Safety declarations, and content ratings before submission.',
      },
      {
        title: 'High-Converting Store Graphics',
        description:
          'Clean device mockup screenshots and feature graphics designed to lift tap-to-install conversion rates.',
      },
      {
        title: 'Search-Driven ASO Copywriting',
        description:
          'Keyword-researched titles, short summaries, and descriptions that help your app rank organically in store searches.',
      },
      {
        title: 'Reviewer Follow-Up & Fix Support',
        description:
          'If store reviewers ask for clarifications or test credentials, we guide the response through to final approval.',
      },
    ],
    comparisonRows: [
      {
        feature: 'Store Coverage',
        basic: '1 store (Google Play OR Apple App Store)',
        standard: 'Both Google Play & Apple App Store',
        premium: 'Dual stores + 30s app preview video',
      },
      {
        feature: 'Graphics & Copy',
        basic: 'Standard listing copy & icon upload',
        standard: '5–8 custom screenshots + keyword ASO',
        premium: 'Competitor keyword gap, localization & A/B setup',
      },
      {
        feature: 'Approval & Monitoring',
        basic: 'Data Safety & compliance checklist',
        standard: 'Reviewer approval handling + 2 revisions',
        premium: 'Policy rejection fixes + 30-day rank tracking',
      },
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

  // ==========================================================================
  // PILLAR 3: DIGITAL MARKETING & SEO
  // ==========================================================================
  'srv-seo-optimization': {
    slug: 'seo-optimization',
    shortTitle: 'SEO Optimization',
    tabTitle: 'SEO Optimization | Kexora',
    seoTitle: 'SEO Optimization — Technical & Page 1 Google Rankings | Kexora',
    seoDescription:
      'Grow steady organic website traffic and qualified leads with technical SEO, keyword optimization, Core Web Vitals speed fixes, and transparent monthly reporting.',
    plainSummary:
      'Complete technical and keyword SEO that helps your website climb to Page 1 of Google and bring in steady, free customer enquiries every month.',
    overview:
      'Paid ads stop the moment you pause your budget, while strong SEO compounds month after month. We fix technical roadblocks, optimize your pages around real buyer searches, strengthen authority, and send plain-English monthly progress reports.',
    microDeliverables: ['Keyword Strategy', 'Technical SEO', 'Speed & Vitals', 'Monthly Reports'],
    whoNeedsThis: [
      'Businesses tired of paying high ad costs for every single customer enquiry.',
      'Companies whose website looks great but barely shows up on Google search.',
      'E-commerce stores wanting product and category pages to rank for buyer keywords.',
      'Founders seeking transparent, jargon-free SEO work with measurable ranking milestones.',
    ],
    coreCapabilities: [
      {
        title: 'Buyer-Intent Keyword Research',
        description:
          'We target the exact search phrases your real customers type when they are ready to compare and buy.',
      },
      {
        title: 'On-Page & Heading Hygiene',
        description:
          'Clean page titles, meta descriptions, heading structure, and internal linking make every page crystal clear to Google.',
      },
      {
        title: 'Technical & Core Web Vitals Fixes',
        description:
          'We clean up crawl errors, broken links, XML sitemaps, Search Console issues, and slow-loading mobile bottlenecks.',
      },
      {
        title: 'Authority Content & Quality Links',
        description:
          'Helpful SEO articles and clean, white-hat backlinks build lasting trust that survives Google algorithm updates.',
      },
    ],
    comparisonRows: [
      {
        feature: 'Pages & Keywords Tracked',
        basic: 'Up to 5 pages · 10 target keywords',
        standard: 'Up to 15 pages · 25 high-intent keywords',
        premium: 'Unlimited pages / catalog · 60+ keywords',
      },
      {
        feature: 'Content & Backlinks',
        basic: 'On-page & Search Console foundation',
        standard: '2 SEO articles/mo + authority backlinks',
        premium: '4 authority articles/mo + digital PR & CRO',
      },
      {
        feature: 'Reporting & Strategy',
        basic: 'Monthly rank & traffic summary',
        standard: 'Competitor tracking + monthly ROI review',
        premium: 'Full AI-SEO + bi-weekly strategy calls',
      },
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

  'srv-ai-seo-schema': {
    slug: 'ai-seo-google-sitelinks',
    shortTitle: 'AI-SEO & Sitelinks',
    tabTitle: 'AI-SEO & Sitelinks | Kexora',
    seoTitle: 'AI-SEO Optimization & Google Sitelinks Schema | Kexora',
    seoDescription:
      'Structure your website with Schema.org JSON-LD graphs, entity signals, and llms.txt so Google AI Overviews, ChatGPT, and Perplexity recommend your brand.',
    plainSummary:
      'Structured data and entity optimization so Google displays rich sitelinks for your brand and AI search engines like ChatGPT and Perplexity cite you accurately.',
    overview:
      'Search has evolved beyond ten blue links. Today buyers ask Google AI Overviews, ChatGPT, Gemini, and Perplexity who to hire. We engineer validated Schema.org JSON-LD graphs, clean canonicals, and answer-ready page structures so search and AI engines understand and trust your business.',
    microDeliverables: ['JSON-LD Graphs', 'Google Sitelinks', 'AI Citations', 'llms.txt Setup'],
    whoNeedsThis: [
      'Brands whose Google search result still looks plain with no sitelinks or clean brand name.',
      'B2B agencies, SaaS startups, and stores wanting citations in Google AI Overviews and ChatGPT.',
      'Websites seeing Schema errors or indexing warnings in Google Search Console.',
      'Forward-thinking founders getting ahead of AI-powered search discovery.',
    ],
    coreCapabilities: [
      {
        title: 'Interconnected Schema.org Graphs',
        description:
          'Clean Organization, WebSite, Service, Product, and FAQPage JSON-LD markup validated with zero Rich Results errors.',
      },
      {
        title: 'Google Brand Name & Sitelinks',
        description:
          'Unified canonical URLs, clean site navigation markup, and brand entity signals help Google display crisp sitelinks.',
      },
      {
        title: 'AI Search & LLM Readiness',
        description:
          'Dedicated llms.txt context and clear factual summaries make it effortless for ChatGPT, Gemini, and Perplexity to cite your brand.',
      },
      {
        title: 'Ongoing Entity Hygiene',
        description:
          'Continuous audits ensure new pages, FAQs, and products stay cleanly structured as your website expands.',
      },
    ],
    comparisonRows: [
      {
        feature: 'Structured Data Scope',
        basic: 'Organization, WebSite & Breadcrumb JSON-LD',
        standard: 'Full Service, Product, FAQ & Sitelink graphs',
        premium: 'Knowledge Panel signals + programmatic schema',
      },
      {
        feature: 'AI Search Visibility',
        basic: 'Canonical hygiene, robots.txt & llms.txt',
        standard: 'Google AI Overviews, ChatGPT & Perplexity tuning',
        premium: 'Multi-LLM prompt tracking & answer-box copy',
      },
      {
        feature: 'Validation & Support',
        basic: 'Zero-error Rich Results validation',
        standard: 'Monthly entity & structured data audits',
        premium: 'Unlimited schema updates + direct strategy desk',
      },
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

  'srv-gmb-local-seo': {
    slug: 'google-my-business-local-seo',
    shortTitle: 'Local SEO & GMB',
    tabTitle: 'Local SEO & GMB | Kexora',
    seoTitle: 'Google My Business (GMB) & Local SEO Services | Kexora',
    seoDescription:
      'Rank in the Top 3 Google Maps Local Pack for near-me searches in your city and turn local Google lookups into direct phone calls and visits.',
    plainSummary:
      'Optimize your Google Business Profile and local search signals so nearby customers find you in the Top 3 Google Maps results and call you directly.',
    overview:
      'When customers search for services "near me", the top three Google Maps results capture most of the calls. We optimize every detail of your Google Business Profile, align your local citations, add geo-tagged media, and link LocalBusiness schema from your website.',
    microDeliverables: ['Google Maps Top 3', 'Profile Optimization', 'Local Citations', 'Review Playbook'],
    whoNeedsThis: [
      'Clinics, salons, restaurants, coaching institutes, and local retail stores.',
      'Regional service providers (real estate, construction, repair, legal, agencies).',
      'New businesses needing fast, accurate Google Business Profile setup and verification.',
      'Shops showing up below local competitors on Google Maps searches.',
    ],
    coreCapabilities: [
      {
        title: 'Complete Profile Optimization',
        description:
          'Right primary and secondary categories, crisp service lists, accurate hours, and compelling business descriptions.',
      },
      {
        title: 'Consistent Local Citations (NAP)',
        description:
          'Aligning your exact Name, Address, and Phone number across trusted directories strengthens Google Maps trust.',
      },
      {
        title: 'Website-to-Maps Schema Link',
        description:
          'We add LocalBusiness JSON-LD markup on your website tied cleanly to your verified business profile.',
      },
      {
        title: 'Simple Customer Review System',
        description:
          'Get a one-tap review request link and WhatsApp template that makes earning genuine 5-star reviews effortless.',
      },
    ],
    comparisonRows: [
      {
        feature: 'Profile & Media Setup',
        basic: 'Profile setup, categories & 5 geo-photos',
        standard: 'Full optimization, catalog, Q&A & media',
        premium: 'Full dominance + 8 promotional GMB posts',
      },
      {
        feature: 'Citations & Website Signals',
        basic: 'Accurate pin, hours & review link',
        standard: '15+ local citations + LocalBusiness schema',
        premium: '40+ authority citations + local landing copy',
      },
      {
        feature: 'Tracking & Boost',
        basic: 'Complete initial setup',
        standard: 'Review playbook + 30-day rank tracking',
        premium: 'Competitor grid audit + 60-day priority boost',
      },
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

  'srv-instagram-facebook-ads': {
    slug: 'instagram-facebook-marketing',
    shortTitle: 'Meta Ads Marketing',
    tabTitle: 'Meta Ads Marketing | Kexora',
    seoTitle: 'Instagram & Facebook Ads Marketing — High-ROI Leads | Kexora',
    seoDescription:
      'Generate qualified leads and online sales with targeted Instagram and Facebook ad campaigns, Meta Pixel tracking, custom creatives, and weekly ROAS reports.',
    plainSummary:
      'Targeted Instagram and Facebook ad campaigns built to lower your cost per lead and bring steady WhatsApp enquiries, calls, or online store sales.',
    overview:
      'Boosting posts randomly burns budget fast. We build structured Meta ad funnels—pairing eye-catching creatives, precise local or national audience targeting, Meta Pixel + Conversion API tracking, and retargeting—so every rupee spent works harder.',
    microDeliverables: ['Lead & Sales Funnels', 'Pixel & CAPI Setup', 'Custom Ad Creatives', 'Weekly ROAS Reports'],
    whoNeedsThis: [
      'Local businesses and service providers wanting daily WhatsApp or form enquiries.',
      'D2C e-commerce brands scaling profitable product sales across India or globally.',
      'Founders who tried boosting Instagram posts and saw low-quality inquiries.',
      'Teams wanting transparent ad reporting without agency guesswork.',
    ],
    coreCapabilities: [
      {
        title: 'Clean Conversion Tracking',
        description:
          'Proper Meta Pixel and Conversion API setup ensures Meta learns which users actually convert into buyers.',
      },
      {
        title: 'Scroll-Stopping Ad Creatives',
        description:
          'Custom-designed statics, carousels, and short reel hooks paired with clear, persuasive ad copy.',
      },
      {
        title: 'Smart Retargeting Funnels',
        description:
          'Re-engage website visitors and Instagram engagers with tailored offers that close undecided prospects.',
      },
      {
        title: 'Weekly Performance Optimization',
        description:
          'We pause underperforming ads, scale winners, and send clear cost-per-lead and ROAS summaries every week.',
      },
    ],
    comparisonRows: [
      {
        feature: 'Active Campaigns',
        basic: '1 Lead or WhatsApp ad campaign',
        standard: 'Up to 3 campaigns (prospecting + retargeting)',
        premium: 'Unlimited funnels + Dynamic Product Ads',
      },
      {
        feature: 'Monthly Creatives',
        basic: '3 custom ad graphics & copy variants',
        standard: '6–8 creatives (reels, carousels & statics)',
        premium: '15+ monthly creatives + video ad scripts',
      },
      {
        feature: 'Tracking & Reporting',
        basic: 'Audience setup + monthly CPL summary',
        standard: 'Pixel + CAPI + weekly ROAS reports',
        premium: 'Daily scaling, CRO audits & CRM lead sync',
      },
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

  'srv-smo-social-media': {
    slug: 'social-media-optimization-smo',
    shortTitle: 'Social Media SMO',
    tabTitle: 'Social Media SMO | Kexora',
    seoTitle: 'Social Media Optimization (SMO) — Brand Content Studio | Kexora',
    seoDescription:
      'Keep your Instagram, Facebook, and LinkedIn active with custom branded posts, carousels, short reels, and consistent monthly content calendars.',
    plainSummary:
      'Consistent, polished social media posts, carousels, and short reels across Instagram, Facebook, and LinkedIn so your brand always looks credible and active.',
    overview:
      'Customers almost always check your Instagram or LinkedIn before buying. If your page looks inactive or inconsistent, trust drops immediately. We plan, design, write, and schedule a cohesive monthly content calendar that reflects your brand’s real quality.',
    microDeliverables: ['Branded Carousels', 'Short Promo Reels', 'Bio & Highlights', 'Scheduled Posting'],
    whoNeedsThis: [
      'Busy business owners who lack time to design and post consistently every week.',
      'Brands wanting a clean, unified visual feed instead of mismatched template posts.',
      'B2B founders building authority on LinkedIn alongside Instagram and Facebook.',
      'Growing companies preparing their social channels before running paid ad campaigns.',
    ],
    coreCapabilities: [
      {
        title: 'Clean, Custom Visual Design',
        description:
          'Every post and educational carousel follows your exact typography and brand aesthetic—never generic clipart.',
      },
      {
        title: 'Profile & Bio Optimization',
        description:
          'Clear value-focused bios, crisp highlight covers, and clean link-in-bio setup convert profile visits into enquiries.',
      },
      {
        title: 'Thoughtful Captions & Scheduling',
        description:
          'Human-written captions, relevant hashtags, and reliable scheduling keep your brand visible week after week.',
      },
      {
        title: 'Short-Form Reels & Motion Posts',
        description:
          'Engaging short reels and motion graphics help your brand reach new audiences organically.',
      },
    ],
    comparisonRows: [
      {
        feature: 'Monthly Post Volume',
        basic: '8 custom graphic posts / month',
        standard: '12–15 custom posts & carousels / month',
        premium: '25+ posts, carousels & festival kits',
      },
      {
        feature: 'Reels & Motion Content',
        basic: 'Static branded graphics',
        standard: '2 promotional reels / motion posts',
        premium: '8 edited Reels / Shorts per month',
      },
      {
        feature: 'Channels & Support',
        basic: 'Instagram & Facebook scheduling',
        standard: 'Instagram, Facebook, LinkedIn & X + analytics',
        premium: 'Omnichannel + founder posts & DM automation',
      },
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

  'srv-content-writing': {
    slug: 'content-writing-copywriting',
    shortTitle: 'Content Writing',
    tabTitle: 'Content Writing | Kexora',
    seoTitle: 'Content Writing & Website Copywriting — Human-Edited | Kexora',
    seoDescription:
      'Clarify your brand message and rank higher with 100% original, human-edited website copy, landing page messaging, and search-focused SEO blog articles.',
    plainSummary:
      'Clear, persuasive website copy and helpful SEO blog articles written in natural English so customers understand your offer fast and take action.',
    overview:
      'Good design grabs attention, but clear words make the sale. We write sharp, jargon-free website pages, high-converting landing scripts, and research-backed SEO articles that sound genuinely human and match what your buyers are searching for.',
    microDeliverables: ['Website Copy', 'SEO Blog Articles', '100% Original', 'Clear CTAs'],
    whoNeedsThis: [
      'Founders launching a new website who struggle to put their offer into clear words.',
      'Companies whose current website copy feels overly technical or vague.',
      'Brands publishing helpful blog posts to earn long-term organic Google traffic.',
      'Teams preparing company profiles, pitch messaging, or ad landing page scripts.',
    ],
    coreCapabilities: [
      {
        title: 'Customer-First Website Messaging',
        description:
          'Clear headlines, benefit-led sections, and natural calls-to-action that explain what you do in seconds.',
      },
      {
        title: 'Search-Intent SEO Articles',
        description:
          'Well-researched long-form articles structured with clean H2/H3 headings, meta descriptions, and natural keyword flow.',
      },
      {
        title: '100% Original & Human-Edited',
        description:
          'Zero generic filler or robotic phrasing—every piece is carefully researched, structured, and proofread.',
      },
      {
        title: 'Aligned With Your Brand Voice',
        description:
          'Whether your brand is warm and approachable or crisp and executive, we match your tone consistently.',
      },
    ],
    comparisonRows: [
      {
        feature: 'Content Volume',
        basic: '3 website pages OR 2 SEO blogs',
        standard: '6 website pages OR 5 SEO articles (1,200+ words)',
        premium: '12+ pages copybook + 10 authority articles',
      },
      {
        feature: 'SEO & Structure',
        basic: 'Clean headings & natural CTAs',
        standard: 'Keyword integration, H1–H3 & meta tags',
        premium: 'Competitor messaging matrix + FAQ schema copy',
      },
      {
        feature: 'Revisions & Delivery',
        basic: '1 edit round · 2 days',
        standard: '2 revision rounds · 2–4 days',
        premium: 'Unlimited edits until sign-off · 5–7 days',
      },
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

  // ==========================================================================
  // PILLAR 4: CREATIVE & BUSINESS SERVICES
  // ==========================================================================
  'srv-logo-designing': {
    slug: 'logo-design-brand-identity',
    shortTitle: 'Logo & Brand Identity',
    tabTitle: 'Logo & Brand Identity | Kexora',
    seoTitle: 'Logo Designing & Brand Identity Kit — Vector Files | Kexora',
    seoDescription:
      'Build a timeless, memorable brand with custom vector logo design, typography rules, color palettes, and complete SVG, AI, PDF, and PNG source files.',
    plainSummary:
      'Distinctive, custom vector logos and clean brand identity kits delivered with all editable master files so your brand looks sharp on web, apps, and print.',
    overview:
      'Your logo is the visual shorthand for your entire company. We craft clean, scalable vector marks designed to look just as sharp on a tiny phone favicon as on a storefront sign—complete with typography, color rules, and full ownership files.',
    microDeliverables: ['Custom Concepts', 'Master Vector Files', 'Color & Font Sheet', 'Commercial Rights'],
    whoNeedsThis: [
      'New startups and D2C brands building a trustworthy identity from day one.',
      'Established businesses refreshing an outdated logo for digital and mobile use.',
      'Founders preparing to file a Trademark who need 100% original vector artwork.',
      'Companies needing matching business cards, letterheads, and social profile kits.',
    ],
    coreCapabilities: [
      {
        title: 'Original Concept Exploration',
        description:
          'Thoughtful custom concepts crafted around your brand story—never recycled stock icons or clip-art templates.',
      },
      {
        title: 'Scalable Vector Master Files',
        description:
          'Receive clean SVG, AI, EPS, PDF, transparent PNG, and crisp square website favicons ready for any medium.',
      },
      {
        title: 'Cohesive Color & Typography Rules',
        description:
          'Clear HEX, RGB, and CMYK color values paired with clean font recommendations so your whole team stays consistent.',
      },
      {
        title: 'Print & Social Ready Assets',
        description:
          'Properly sized profile pictures, covers, and optional stationery layouts ready for immediate launch.',
      },
    ],
    comparisonRows: [
      {
        feature: 'Logo Concepts & Edits',
        basic: '2 custom concepts · 1 revision',
        standard: '3 distinct concepts · 3 revisions',
        premium: '5 bespoke concepts · unlimited revisions',
      },
      {
        feature: 'Delivered File Formats',
        basic: 'High-res PNG, JPG & favicon',
        standard: 'Full vector suite (SVG, AI, EPS, PDF, PNG)',
        premium: 'All vector + print + 3D mockup deck',
      },
      {
        feature: 'Brand Guidelines & Kit',
        basic: 'Commercial ownership rights',
        standard: 'Color palette, fonts & social DP kit',
        premium: '12-page brand book + business card & letterhead',
      },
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

  'srv-pdf-brochure-design': {
    slug: 'pdf-brochure-designing',
    shortTitle: 'PDF & Brochure Design',
    tabTitle: 'PDF & Brochure Design | Kexora',
    seoTitle: 'PDF, Company Profile & Brochure Designing | Kexora',
    seoDescription:
      'Present your business with confidence using executive PDF company profiles, product catalogs, investor pitch decks, and clickable WhatsApp brochures.',
    plainSummary:
      'Sharp company profiles, product catalogs, investor pitch decks, and print-ready brochures designed to impress clients on WhatsApp, email, or paper.',
    overview:
      'When a prospect asks you to "send your company profile on WhatsApp", the PDF they open shapes their decision in seconds. We design clean, modern brochures, catalogs, and pitch decks with crisp layouts, clickable contact links, and print-ready precision.',
    microDeliverables: ['Company Profiles', 'Clickable PDF Links', 'Print CMYK + Web PDF', 'Pitch Decks'],
    whoNeedsThis: [
      'B2B companies sending proposals and capability decks to corporate buyers.',
      'Manufacturers and wholesalers sharing structured product catalogs on WhatsApp.',
      'Startups preparing clear, investor-ready fundraising pitch decks.',
      'Local businesses printing crisp bi-fold or tri-fold flyers and event brochures.',
    ],
    coreCapabilities: [
      {
        title: 'Executive Editorial Layout',
        description:
          'Clean grids, scannable tables, and balanced whitespace make dense company or product info effortless to read.',
      },
      {
        title: 'WhatsApp-Friendly Clickable PDFs',
        description:
          'Lightweight compressed digital PDFs with tappable WhatsApp, phone, email, and website buttons built right in.',
      },
      {
        title: 'Print-Ready 300 DPI Precision',
        description:
          'Proper CMYK color profiles, bleed marks, and crisp margins mean your brochure prints cleanly at any press.',
      },
      {
        title: 'Editable Source Files',
        description:
          'Standard and Premium tiers deliver editable source files so your team can update prices or pages later.',
      },
    ],
    comparisonRows: [
      {
        feature: 'Page Count',
        basic: '2–4 pages (bi-fold / tri-fold)',
        standard: '8–12 pages corporate profile / deck',
        premium: '20–30 pages master catalog + copywriting',
      },
      {
        feature: 'Interactive & Visuals',
        basic: 'Clean brochure layout',
        standard: 'Infographics, product grids & clickable links',
        premium: 'Custom charts, 3D callouts & HTML5 flipbook',
      },
      {
        feature: 'Files & Revisions',
        basic: 'Print CMYK + Web PDF · 2 revisions',
        standard: 'Print + Web + source file · 3 revisions',
        premium: 'Unlimited revisions + Figma / AI master files',
      },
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

  'srv-animated-explainer-video': {
    slug: 'animated-explainer-videos',
    shortTitle: 'Explainer Videos',
    tabTitle: 'Explainer Videos | Kexora',
    seoTitle: 'Animated Explainer Videos — 2D Motion & Voiceover | Kexora',
    seoDescription:
      'Explain your product or service in 60 seconds with custom 2D motion graphics, conversion scriptwriting, Hindi or English voiceover, and web/reels exports.',
    plainSummary:
      'Engaging 2D motion graphics and product explainer videos—complete with script, voiceover, and sound design—to explain your offer clearly in under a minute.',
    overview:
      'Some products are much easier to show than explain in long paragraphs. We produce crisp, modern 2D animated explainer videos and app walkthroughs with clean storyboarding, studio voiceovers, and ready-to-post formats for your website, YouTube, and Instagram Reels.',
    microDeliverables: ['Custom Storyboard', '1080p / 4K Motion', 'Hindi / English Voice', 'Web & Reels Cuts'],
    whoNeedsThis: [
      'SaaS products, mobile apps, and tech startups demonstrating how their platform works.',
      'Service brands adding a clear 60-second overview video to their website hero.',
      'Businesses running high-retention video ads on Instagram Reels and YouTube.',
      'Founders presenting a complex offering simply to customers or investors.',
    ],
    coreCapabilities: [
      {
        title: 'Clear Script & Storyboard First',
        description:
          'You approve the exact script and visual storyboard before animation begins, ensuring zero wasted time.',
      },
      {
        title: 'Modern 2D Motion & UI Animation',
        description:
          'Clean typography, smooth transitions, and crisp UI callouts styled directly around your brand colors.',
      },
      {
        title: 'Studio Voiceover & Sound Design',
        description:
          'Clear Hindi or English professional voiceovers balanced with licensed background music and subtle SFX.',
      },
      {
        title: 'Multi-Format Delivery',
        description:
          'Delivered in widescreen 16:9 for websites and YouTube plus vertical 9:16 cuts ready for Reels and WhatsApp status.',
      },
    ],
    comparisonRows: [
      {
        feature: 'Video Duration',
        basic: '30-second HD promo / reel',
        standard: '60-second full 2D explainer video',
        premium: '90–120s flagship 2D/3D product film',
      },
      {
        feature: 'Script & Voiceover',
        basic: 'Kinetic typography + licensed music',
        standard: 'Custom script + Hindi OR English voiceover',
        premium: 'Dual Hindi & English voiceovers + subtitles',
      },
      {
        feature: 'Formats & Ad Cuts',
        basic: '16:9 + 9:16 exports',
        standard: 'Web, YouTube, Reels + 2 revisions',
        premium: '3× 15s ad cutdowns + unlimited script/visual edits',
      },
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

  'srv-ui-ux-branding': {
    slug: 'ui-ux-design-figma',
    shortTitle: 'UI/UX & Figma Design',
    tabTitle: 'UI/UX & Figma Design | Kexora',
    seoTitle: 'UI/UX Design & Figma Prototyping — Design Systems | Kexora',
    seoDescription:
      'Design clear, high-converting web apps, mobile apps, and SaaS interfaces in Figma with clickable prototypes, reusable components, and developer handoff.',
    plainSummary:
      'Clean, intuitive Figma wireframes, clickable prototypes, and reusable design systems so you can preview and perfect every screen before writing code.',
    overview:
      'Fixing design mistakes in code is expensive; perfecting user flows in Figma is fast. We map clear customer journeys, craft modern desktop and mobile interfaces, build clickable prototypes you can test immediately, and hand over developer-ready design tokens.',
    microDeliverables: ['Figma Screens', 'Clickable Prototype', 'Design System', 'Dev Handoff'],
    whoNeedsThis: [
      'Founders visualizing an app or SaaS product before investing in full development.',
      'Product teams modernizing a clunky dashboard to reduce customer confusion.',
      'Startups pitching investors with a realistic, interactive clickable prototype.',
      'Engineering teams needing clean Figma components, spacing tokens, and specs.',
    ],
    coreCapabilities: [
      {
        title: 'User Journey & Wireframe Clarity',
        description:
          'We simplify navigation and forms so first-time users know exactly where to tap without instructions.',
      },
      {
        title: 'Interactive Clickable Prototypes',
        description:
          'Walk through realistic linked screens on your phone or laptop and gather real stakeholder feedback early.',
      },
      {
        title: 'Reusable Component Libraries',
        description:
          'Buttons, inputs, tables, and typography scales built with Figma Auto-Layout keep future screens effortless.',
      },
      {
        title: 'Zero-Friction Developer Handoff',
        description:
          'Clean layer naming, spacing specs, and exportable SVG assets let engineers build pixel-accurately.',
      },
    ],
    comparisonRows: [
      {
        feature: 'Screen Coverage',
        basic: 'Up to 5 key screens (web or app MVP)',
        standard: '12–15 custom desktop & mobile screens',
        premium: '30+ screens (Web, Android & iOS)',
      },
      {
        feature: 'System & Prototyping',
        basic: 'Style guide + Auto-Layout frames',
        standard: 'Component library + clickable prototype',
        premium: 'Atomic design system + Light/Dark modes',
      },
      {
        feature: 'Handoff & Revisions',
        basic: 'Dev inspect link & asset exports',
        standard: 'User flows + 3 dedicated revisions',
        premium: 'Unlimited Figma edits + live dev walkthrough',
      },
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

  'srv-gst-trademark-reg': {
    slug: 'gst-trademark-registration',
    shortTitle: 'GST & Trademark',
    tabTitle: 'GST & Trademark | Kexora',
    seoTitle: 'GST & Trademark Registration Services India | Kexora',
    seoDescription:
      'Get fast, hassle-free GST registration and Brand Name or Logo Trademark (TM-A) filing in India with document guidance and transparent tracking.',
    plainSummary:
      'Simple, guided GST registration and Brand Name or Logo Trademark filing so you can invoice legally, join marketplaces, and protect your brand name.',
    overview:
      'Legal paperwork shouldn’t slow down your business launch. We guide you step-by-step through document collection, GST portal filing, Trademark availability checks, and TM-A applications so you get compliant quickly without confusing government portals.',
    microDeliverables: ['GSTIN Filing', 'TM-A Brand Filing', 'MSME Fee Rebate', 'ARN Tracking'],
    whoNeedsThis: [
      'New e-commerce sellers registering GSTIN for Razorpay, Shiprocket, Amazon, or Flipkart.',
      'Founders protecting their brand name or logo with the ™ symbol from day one.',
      'Service agencies and freelancers onboarding B2B clients who require GST invoices.',
      'Startups wanting MSME Udyam registration to save 50% on government Trademark fees.',
    ],
    coreCapabilities: [
      {
        title: 'Clean GST Portal Filing',
        description:
          'Complete document check, HSN/SAC code selection, application submission, and ARN tracking until GSTIN approval.',
      },
      {
        title: 'Trademark Search & Class Guidance',
        description:
          'We run a thorough brand availability check and select the right Nice Class before filing to minimize objections.',
      },
      {
        title: 'Fast ™ Usage Eligibility',
        description:
          'Once your TM-A application is filed, you receive your official filing receipt and can begin displaying ™ right away.',
      },
      {
        title: 'Clear Human Support Throughout',
        description:
          'Zero confusing legal jargon—our compliance desk tells you exactly which documents are needed and tracks every milestone.',
      },
    ],
    comparisonRows: [
      {
        feature: 'Compliance Coverage',
        basic: 'Complete GST registration filing & ARN',
        standard: 'Trademark (TM-A) OR GST + MSME kit',
        premium: 'GST + Trademark + MSME + objection shield',
      },
      {
        feature: 'Brand Search & Docs',
        basic: 'HSN/SAC setup + GSTIN certificate',
        standard: 'Availability search + 50% govt fee rebate prep',
        premium: 'Affidavit, resolution & examination reply prep',
      },
      {
        feature: 'Ongoing Tracking',
        basic: 'Filing to certificate delivery',
        standard: 'Dedicated specialist until issuance',
        premium: '1-year Trademark status monitoring',
      },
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

  'srv-iso-company-reg': {
    slug: 'iso-company-registration',
    shortTitle: 'ISO & Company Setup',
    tabTitle: 'ISO & Company Setup | Kexora',
    seoTitle: 'ISO 9001 & Company Registration (Pvt Ltd, LLP, MSME) | Kexora',
    seoDescription:
      'Incorporate your Private Limited, LLP, OPC, or MSME business and obtain verifiable ISO 9001:2015 certification with transparent end-to-end compliance guidance.',
    plainSummary:
      'Turnkey Private Limited, LLP, OPC, or MSME company incorporation alongside verifiable ISO 9001:2015 certification to elevate your business credibility.',
    overview:
      'Incorporating your company properly and earning ISO 9001:2015 certification unlocks corporate tenders, smoother banking, and instant buyer trust. Our compliance desk handles name approval, DSC/DIN, incorporation filings, PAN/TAN, and ISO documentation smoothly.',
    microDeliverables: ['Pvt Ltd / LLP / MSME', 'ISO 9001:2015', 'DSC, PAN & TAN', 'CA/CS Desk Support'],
    whoNeedsThis: [
      'Founders incorporating a Private Limited, LLP, or One Person Company (OPC) in India.',
      'Agencies, manufacturers, and B2B suppliers qualifying for corporate or government tenders.',
      'Growing startups opening a business current account and setting up formal structure.',
      'Companies wanting a single trusted partner for legal incorporation and digital launch.',
    ],
    coreCapabilities: [
      {
        title: 'Guided Company Structure Selection',
        description:
          'Plain-English advice comparing Proprietorship, MSME, OPC, LLP, and Private Limited so you pick the right fit.',
      },
      {
        title: 'End-to-End Incorporation Filing',
        description:
          'Name reservation, Digital Signatures (DSC), DIN, MOA/AOA, Certificate of Incorporation, PAN, and TAN handled cleanly.',
      },
      {
        title: 'Verifiable ISO 9001:2015 Certification',
        description:
          'Complete quality policy documentation and online-verifiable ISO certification to strengthen B2B trust.',
      },
      {
        title: 'Bank & Startup Ready Kit',
        description:
          'Receive neatly organized digital certificates and compliance checklists ready for current account opening.',
      },
    ],
    comparisonRows: [
      {
        feature: 'Registration Scope',
        basic: 'MSME Udyam + startup/partnership setup',
        standard: 'ISO 9001:2015 + LLP / OPC / Pvt Ltd filing',
        premium: 'Full Pvt Ltd / LLP + ISO + GST + MSME',
      },
      {
        feature: 'Official Deliverables',
        basic: 'MSME certificate, PAN/TAN & bank kit',
        standard: 'Verifiable ISO + 2 DSCs, DIN, PAN & TAN',
        premium: 'MOA, AOA, COI, ISO, GST, share certs',
      },
      {
        feature: 'Guidance & Timeline',
        basic: '2–4 days · guided checklist',
        standard: '5–10 days · CA/CS compliance desk',
        premium: '7–12 days · priority legal + launch desk',
      },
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
};

export const SERVICE_PILLAR_META: {
  id: ServicePillarId;
  name: string;
  shortName: string;
  tagline: string;
}[] = [
  {
    id: 'web-dev',
    name: 'Web Design & Development',
    shortName: 'Web Development',
    tagline: 'Fast custom websites, WordPress, portals, and online stores built to convert.',
  },
  {
    id: 'app-game',
    name: 'App & Game Development',
    shortName: 'Apps & Games',
    tagline: 'Smooth Android/iOS apps, PWAs, 2D/3D games, and store publishing.',
  },
  {
    id: 'seo-marketing',
    name: 'Digital Marketing & SEO',
    shortName: 'Marketing & SEO',
    tagline: 'Google rankings, AI-SEO sitelinks, local Maps visibility, and Meta ads.',
  },
  {
    id: 'creative-business',
    name: 'Creative & Business Services',
    shortName: 'Brand & Legal',
    tagline: 'Logos, brochures, explainer videos, Figma UI/UX, and GST/ISO setup.',
  },
];

export const SERVICE_CATALOG: ServiceCatalogEntry[] = INDIVIDUAL_SERVICE_PRICING.map(
  (item: ServicePricingItem) => {
    const enrichment = SERVICE_ENRICHMENTS[item.id];
    if (!enrichment) {
      throw new Error(`Missing SERVICE_ENRICHMENTS entry for service id: ${item.id}`);
    }
    return {
      id: item.id,
      index: item.index,
      slug: enrichment.slug,
      path: `/services/${enrichment.slug}`,
      pillarId: item.pillarId as ServicePillarId,
      pillarName: item.pillarName,
      title: item.title,
      shortTitle: enrichment.shortTitle,
      tabTitle: enrichment.tabTitle,
      seoTitle: enrichment.seoTitle,
      seoDescription: enrichment.seoDescription,
      plainSummary: enrichment.plainSummary,
      overview: enrichment.overview,
      turnaround: item.turnaround,
      billingCycle: item.billingCycle,
      billingLabel: item.billingLabel,
      microDeliverables: enrichment.microDeliverables,
      whoNeedsThis: enrichment.whoNeedsThis,
      coreCapabilities: enrichment.coreCapabilities,
      comparisonRows: enrichment.comparisonRows,
      faqs: enrichment.faqs,
    };
  }
);

export const VALID_SERVICE_SLUGS = new Set(SERVICE_CATALOG.map((s) => s.slug));

export function getServiceBySlug(slug: string): ServiceCatalogEntry | undefined {
  const clean = (slug || '').trim().toLowerCase().replace(/^\/+|\/+$/g, '');
  return SERVICE_CATALOG.find((s) => s.slug === clean);
}

export function getServiceByIdOrTitle(
  idOrTitle: string
): ServiceCatalogEntry | undefined {
  const clean = (idOrTitle || '').trim().toLowerCase();
  return (
    SERVICE_CATALOG.find((s) => s.id === clean || s.slug === clean) ||
    SERVICE_CATALOG.find((s) => s.title.toLowerCase() === clean) ||
    SERVICE_CATALOG.find(
      (s) =>
        s.title.toLowerCase().includes(clean) ||
        clean.includes(s.shortTitle.toLowerCase())
    )
  );
}

export function getRelatedServices(
  slug: string,
  limit = 5
): ServiceCatalogEntry[] {
  const current = getServiceBySlug(slug);
  if (!current) return SERVICE_CATALOG.slice(0, limit);
  return SERVICE_CATALOG.filter(
    (s) => s.pillarId === current.pillarId && s.slug !== current.slug
  ).slice(0, limit);
}

export const KEXORA_VS_OTHERS_ROWS: {
  criterion: string;
  kexora: string;
  typicalAgency: string;
}[] = [
  {
    criterion: 'Speed & Engineering Quality',
    kexora: 'Clean custom code engineered for 0.3s loads and 99+ Core Web Vitals',
    typicalAgency: 'Bloated off-the-shelf themes with 3–5s mobile load times',
  },
  {
    criterion: 'Search & AI-SEO Foundation',
    kexora: 'Built-in Schema.org JSON-LD, clean canonicals, and Google Sitelink readiness',
    typicalAgency: 'Basic meta tags only — technical SEO sold separately later',
  },
  {
    criterion: 'Ownership & Transparency',
    kexora: '100% source code, design, and domain ownership transferred to your brand',
    typicalAgency: 'Vendor lock-in, proprietary builders, or hidden renewal charges',
  },
  {
    criterion: 'Pricing & Scope Clarity',
    kexora: 'Fixed 3-tier studio packages guaranteed 30% below typical agency rates',
    typicalAgency: 'Vague hourly estimates and surprise add-on invoices mid-project',
  },
  {
    criterion: 'Communication & Support',
    kexora: 'Direct access to senior engineers and founders (Rajan & Aditya Singh)',
    typicalAgency: 'Slow account managers relaying messages to outsourced juniors',
  },
];

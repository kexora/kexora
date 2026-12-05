export const SONICLET_PLAY_STORE_URL = '[PASTE_YOUR_SONICLET_PLAY_STORE_URL_HERE]';

export interface PublishedNewsPost {
  id: string;
  slug: string;
  path: string;
  badge: string;
  title: string;
  summary: string;
  displayDate: string;
  datePublished: string;
  dateModified: string;
  readTime: string;
  author: string;
  externalCtaLabel?: string;
  externalCtaUrl?: string;
}

/**
 * Published real blog posts displayed on /news.
 * Add new real articles here to automatically list them in chronological order.
 */
export const PUBLISHED_NEWS_POSTS: PublishedNewsPost[] = [
  {
    id: 'soniclet',
    slug: 'soniclet',
    path: '/news/soniclet',
    badge: 'Product Release • Android App',
    title: 'Soniclet Music Player by Kexora — Pure Material 3, 100% Offline, Zero Ads',
    summary:
      'Meet our offline-first Android Hi-Res music player with a built-in Video-to-M4A extractor, distraction-free Car Drive Mode, 7 customizable Material 3 widgets, 10-Band EQ, and automatic call-recording separation.',
    displayDate: 'December 2026',
    datePublished: '2026-12-01',
    dateModified: '2026-12-05',
    readTime: '6 min read',
    author: 'Team Kexora',
    externalCtaLabel: 'Get on Google Play',
    externalCtaUrl: SONICLET_PLAY_STORE_URL,
  },
];

export const SONICLET_ARTICLE_META = {
  badge: 'Now Live on Google Play • 100% Offline • Zero Ads',
  title: 'Soniclet Music Player by Kexora — Pure Material 3, 100% Offline, Zero Ads',
  subtitle:
    'An offline-first Android Hi-Res music player engineered by Kexora with native Video-to-M4A extraction, distraction-free Drive Mode, 7 Material 3 home screen widgets, smart recording vaults, and zero ads or tracking.',
  displayDate: 'December 2026',
  datePublished: '2026-12-01',
  dateModified: '2026-12-05',
  readTime: '6 min read',
  author: 'Team Kexora',
};

export const SONICLET_KEY_HIGHLIGHTS: string[] = [
  '100% offline Android music playback supporting MP3, M4A, FLAC, WAV, AAC, OGG, and OPUS—including 24-bit and 32-bit Hi-Res audio.',
  'Built-in offline Video to M4A Audio Extractor supporting MP4, MKV, WebM, and MOV with fast stream copy, precision trimming, 128k–320k bitrates, and automatic video-frame cover art.',
  'Distraction-Free Drive Mode (Car UI) with oversized tactile buttons, pill progress bar, automatic screen-awake lock, and full-screen swipe gestures.',
  '7 customizable Material 3 home screen widgets (Tiny 1×1 through Studio Pro 4×3) with adjustable themes and corner roundness.',
  'Clean library hygiene: automatic Call Recordings & WhatsApp voice note separation, Hidden Songs & Folders vault, Smart Duplicate Cleaner, and Short Clip/Ringtone filter.',
  'Studio sound engine with 10-Band Equalizer, Bass Boost, Reverb presets, 6-Step Smart Resume across restarts, floating mini-player, and optional Live Radio.',
  'Zero ads, zero subscriptions, and zero analytics or background data collection—your audio never leaves your device.',
];

export interface SonicletWidgetSpec {
  id: string;
  name: string;
  gridSize: string;
  description: string;
}

export const SONICLET_WIDGET_SPECS: SonicletWidgetSpec[] = [
  {
    id: 'tiny-1x1',
    name: 'Tiny 1×1',
    gridSize: '1×1',
    description: 'Single-tap album art trigger with live playback ring for minimal icon grids.',
  },
  {
    id: 'pill-bar-4x1',
    name: 'Small Pill Bar 4×1',
    gridSize: '4×1',
    description: 'Floating capsule strip with track title and instant play/skip controls.',
  },
  {
    id: 'compact-player',
    name: 'Compact Player',
    gridSize: '4×1+',
    description: 'Slim horizontal bar adding an inline progress track and favorite toggle.',
  },
  {
    id: 'square-disc-2x2',
    name: 'Square Disc 2×2',
    gridSize: '2×2',
    description: 'Full-bleed square artwork tile with crisp frosted play and transport controls.',
  },
  {
    id: 'vinyl-turntable-2x2',
    name: 'Vinyl Turntable 2×2',
    gridSize: '2×2',
    description: 'Spinning analog platter with center label cover art and tonearm detail.',
  },
  {
    id: 'editorial-card-4x2',
    name: 'Editorial Card 4×2',
    gridSize: '4×2',
    description: 'Asymmetric artwork split with clean track typography and progress scrubber.',
  },
  {
    id: 'studio-pro-4x3',
    name: 'Studio Pro 4×3',
    gridSize: '4×3',
    description: 'Full launcher console with equalizer status, queue preview, and sleep timer.',
  },
];

export interface SonicletFeatureSection {
  index: string;
  id: string;
  title: string;
  summary: string;
  points: {
    label: string;
    detail: string;
  }[];
}

export const SONICLET_FEATURE_SECTIONS: SonicletFeatureSection[] = [
  {
    index: '01',
    id: 'video-to-m4a',
    title: 'Built-in Video to M4A Audio Extractor',
    summary:
      'Convert local concerts, acoustic covers, lectures, and music videos into clean offline M4A tracks directly on your Android device—without uploading files to ad-heavy converter websites.',
    points: [
      {
        label: 'Offline MP4, MKV, WebM & MOV Conversion',
        detail:
          'Pick any video directly from device storage and extract clean AAC-encoded M4A files 100% offline.',
      },
      {
        label: 'Fast Stream Copy Engine',
        detail:
          'When source videos already contain AAC audio, Soniclet copies the audio stream directly in seconds without generational re-encoding loss.',
      },
      {
        label: 'Precision Audio Trimmer & 128k–320k Bitrates',
        detail:
          'Trim intros, applause, or silence before saving, and choose exact bitrate quality from 128k up to 320k.',
      },
      {
        label: 'Automatic Video-Frame Cover Art Embedding',
        detail:
          'Extracts a clean video frame and embeds it straight into the M4A file metadata so your new track displays rich artwork automatically.',
      },
    ],
  },
  {
    index: '02',
    id: 'drive-mode',
    title: 'Distraction-Free Drive Mode (Car UI)',
    summary:
      'Everyday music players force drivers to tap tiny icons while moving. Soniclet switches into an oversized, high-contrast layout built for quick glances and safer muscle-memory control.',
    points: [
      {
        label: 'Oversized Tactile Controls & Pill Progress Bar',
        detail:
          'Large Play/Pause, Next, and Previous buttons paired with a thick pill progress bar readable at a single glance.',
      },
      {
        label: 'Automatic Screen-Awake Lock',
        detail:
          'Keeps your display awake while mounted in Drive Mode so you never have to unlock your phone mid-trip.',
      },
      {
        label: 'Full-Screen Swipe Gestures',
        detail:
          'Swipe left or right anywhere on the screen to skip tracks or tap to pause without hunting for small buttons.',
      },
    ],
  },
  {
    index: '03',
    id: 'home-screen-widgets',
    title: '7 Customizable Home Screen Widgets',
    summary:
      'Control playback straight from your Android launcher with 7 thoughtfully proportioned Material 3 widgets. Customize widget theme styles (Pure Black, Dark Glass, Light Glass, and Album Color) and adjust corner roundness (12px–36px) to match your wallpaper.',
    points: [],
  },
  {
    index: '04',
    id: 'material-3-personalization',
    title: 'Box-Free Material 3 & Personalization',
    summary:
      'Designed without heavy card borders or ad clutter, Soniclet puts your album art and typography first with thoughtful everyday customization.',
    points: [
      {
        label: 'OLED Dark, Light Mode & Dynamic Glow',
        detail:
          'Switch between true OLED Dark mode for battery-friendly night listening, clean Light mode, and Dynamic Glow colors sampled directly from active album artwork.',
      },
      {
        label: 'Custom Photo Wallpapers with Blur & Dimming',
        detail:
          'Use any personal photo as your player backdrop with independent blur and dimming sliders to preserve text legibility.',
      },
      {
        label: 'Slide-to-Reorder Home Tabs & Compact Sleep Timer',
        detail:
          'Reorder Songs, Albums, Artists, Folders, and Playlists to open your preferred view first, and set gentle fade-out sleep timers in two taps.',
      },
      {
        label: 'Special Mode & Special Date Splash Screens',
        detail:
          'Configure personal dates or milestones so Soniclet greets you with a tasteful celebratory splash screen on special days.',
      },
    ],
  },
  {
    index: '05',
    id: 'smart-library-vaults',
    title: 'Smart Library, Recording Vaults & Duplicate Cleaner',
    summary:
      'Android storage accumulates call recordings, WhatsApp voice memos, ringtones, and duplicate downloads. Soniclet isolates non-music clutter automatically so your queue stays purely musical.',
    points: [
      {
        label: 'Automatic Call Recordings & WhatsApp Voice Note Separation',
        detail:
          'Keeps call logs and WhatsApp audio notes strictly separated from your main Songs library unless you browse the dedicated recordings section.',
      },
      {
        label: 'Hidden Songs & Folders Vault',
        detail:
          'Hide private tracks or specific storage folders from normal browsing and shuffle queues in one tap.',
      },
      {
        label: 'Smart Duplicate Cleaner (Auto-Keeps Highest Bitrate)',
        detail:
          'Detects duplicate songs across folders and automatically preserves your highest-bitrate copy (such as FLAC or 320k MP3/M4A) while clearing wasted space.',
      },
      {
        label: 'Short Clip / Ringtone Filter & Per-Song Isolated Artwork',
        detail:
          'Exclude short notification sounds by duration threshold, and assign custom album artwork to individual tracks without overwriting folder-wide covers.',
      },
    ],
  },
  {
    index: '06',
    id: 'studio-sound-engine',
    title: 'Studio Sound & Playback Engine',
    summary:
      'Engineered for clean lossless decoding, smooth queue continuity, and instant session recovery across Android device reboots.',
    points: [
      {
        label: '32-bit Hi-Res Multi-Format Support',
        detail:
          'Native playback for MP3, M4A, FLAC, WAV, AAC, OGG, and OPUS—including 24-bit and 32-bit Hi-Res lossless audio.',
      },
      {
        label: '10-Band Equalizer, Bass Boost & Reverb Presets',
        detail:
          'Fine-tune 10 frequency bands manually or switch between tuned Bass Boost, Vocal, Flat, and Reverb presets for headphones and car audio.',
      },
      {
        label: '6-Step Smart Resume Across Restarts',
        detail:
          'Automatically restores your exact track, playback timestamp, queue order, shuffle state, EQ profile, and speed even after a phone restart.',
      },
      {
        label: 'Floating Mini-Player & Optional Live Radio',
        detail:
          'Keep persistent playback control while exploring folders, plus optional Live Radio streaming whenever you want to discover online stations.',
      },
    ],
  },
];

export interface SonicletQuickSpec {
  label: string;
  value: string;
}

export const SONICLET_QUICK_SPECS: SonicletQuickSpec[] = [
  {
    label: 'Audio Formats',
    value: 'MP3, M4A, FLAC, WAV, AAC, OGG, OPUS (up to 32-bit Hi-Res)',
  },
  {
    label: 'Privacy & Connectivity',
    value: '100% Offline · Zero Ads · Zero Data Collection',
  },
  {
    label: 'Video Extractor',
    value: 'MP4, MKV, WebM, MOV → M4A (128k–320k, Trimmer & Auto Cover Art)',
  },
  {
    label: 'Home Widgets',
    value: '7 Customizable Material 3 Styles (1×1 to 4×3)',
  },
  {
    label: 'Platform & Developer',
    value: 'Android (Google Play) · Engineered by Kexora',
  },
];

export interface SonicletComparisonRow {
  capability: string;
  soniclet: string;
  typical: string;
}

export const SONICLET_COMPARISON_ROWS: SonicletComparisonRow[] = [
  {
    capability: 'Privacy & Ads',
    soniclet: '100% offline, zero ads, zero trackers, no account required',
    typical: 'Banner ads, interstitial popups, or paid subscriptions',
  },
  {
    capability: 'Video to M4A Extractor',
    soniclet: 'Built-in offline extractor with trimmer, 128k–320k bitrate & cover art',
    typical: 'Requires separate ad-filled converter apps or websites',
  },
  {
    capability: 'Call & WhatsApp Isolation',
    soniclet: 'Automatic separation plus short-clip duration filter & hidden vaults',
    typical: 'Mixes voice notes and call recordings into song shuffle',
  },
  {
    capability: 'Drive Mode (Car UI)',
    soniclet: 'Oversized tactile controls, screen-awake lock & swipe gestures',
    typical: 'Cramped standard buttons hard to tap while driving',
  },
  {
    capability: 'Home Screen Widgets',
    soniclet: '7 Material 3 layouts with live theme & corner-roundness controls',
    typical: '1–2 fixed legacy widgets with rigid borders',
  },
  {
    capability: 'Duplicate Song Cleanup',
    soniclet: 'Smart Duplicate Cleaner automatically keeps highest bitrate copy',
    typical: 'Manual cleanup inside system file managers',
  },
  {
    capability: 'Session Continuity',
    soniclet: '6-Step Smart Resume restores track, timestamp, queue & EQ after reboot',
    typical: 'Frequently drops queue or playback position after restart',
  },
];

export interface SonicletFaqItem {
  question: string;
  answer: string;
}

export const SONICLET_FAQS: SonicletFaqItem[] = [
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

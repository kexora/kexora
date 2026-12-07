import type React from 'react';

export interface ToolItem {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  category: string;
  badge: string;
  tagline: string;
  shortDesc: string;
  longDesc: string;
  privacyNote: string;
  features: string[];
  metrics: { label: string; value: string }[];
  howToUse: string[];
  seoTips: string[];
  /** Optional React component rendered inside /our-tools/:slug when published */
  renderWorkspace?: () => React.ReactNode;
}

/**
 * Single source of truth for real, published Kexora Tools.
 *
 * Add each genuine utility here as it is built and tested.
 * Once added to this array, `/our-tools`, `/our-tools/:slug`, the Home Lab
 * section, and the Footer update automatically with zero duplicate wiring.
 */
export const KEXORA_TOOLS_CATALOG: ToolItem[] = [];

export const getToolBySlug = (slug: string): ToolItem | undefined => {
  return KEXORA_TOOLS_CATALOG.find((tool) => tool.slug === slug);
};

import type { LaunchConfig } from '../lib/launch.ts';

export type { LaunchConfig };

export const LOCALES = ['en', 'ar'] as const;
export type Locale = (typeof LOCALES)[number];

export type Localized<T = string> = { readonly en: T; readonly ar: T };

/** Consistent three-part taxonomy used for catalogue grouping, filters and services. */
export const CATEGORY_IDS = ['premium-websites', 'interactive-experiences', 'business-systems'] as const;
export type CategoryId = (typeof CATEGORY_IDS)[number];

/**
 * Public status model.
 * - `demo-edition`: a self-initiated demo edition exists; public release is pending owner approval.
 * - `in-preparation`: planned demo, not completed; scope may change.
 */
export const STATUS_IDS = ['demo-edition', 'in-preparation'] as const;
export type StatusId = (typeof STATUS_IDS)[number];

export type ItemCode = `${'D' | 'P'}${string}`;

export interface PreviewMedia {
  /**
   * Public path of an owner-approved image inside /public, e.g.
   * '/media/showcase/ilvane/cover.webp'. `null` renders the original
   * "preview unavailable" placeholder graphic.
   */
  readonly src: string | null;
  /** Intrinsic pixel size of the image file (used to prevent layout shift). */
  readonly width: number;
  readonly height: number;
  /** Required for both locales whenever `src` is set. */
  readonly alt: Localized;
  /** Owner approval for showing this image publicly. Default false. */
  readonly approved: boolean;
}

export interface CatalogueItem {
  readonly code: ItemCode;
  /** URL segment; lowercase letters, digits and hyphens. Never change once shared. */
  readonly slug: string;
  /** Concept brand names stay in Latin script in both locales; planned items are translated. */
  readonly name: Localized;
  readonly category: CategoryId;
  readonly status: StatusId;
  readonly featured: boolean;
  readonly sector: Localized;
  readonly summary: Localized;
  /** Business context: who this is for and the problem it addresses. */
  readonly context: Localized;
  /** What the demo demonstrates (for in-preparation items: planned scope). */
  readonly features: Localized<readonly string[]>;
  /** Demonstration path through the demo; empty when not yet defined. */
  readonly journey: Localized<readonly string[]>;
  /** Honest limits of the demo (simulations, no real transactions, etc.). */
  readonly caveats: Localized<readonly string[]>;
  /** Extra search terms. */
  readonly keywords: Localized<readonly string[]>;
  readonly preview: PreviewMedia;
  readonly launch: LaunchConfig;
}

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

/**
 * What a preview image shows, so the page can say so next to it. Every image
 * is a screenshot of a self-initiated concept demo, never client delivery.
 * - `concept-screenshot`: product renders / interface only.
 * - `ai-editorial`: the screenshot contains an AI-generated editorial image
 *   (labelled on the demo site); not an exact product model.
 * - `simulated-telemetry`: synthetic telemetry, no real equipment.
 * - `local-retrieval`: in-browser retrieval simulation, no live model.
 * - `original-art`: original procedural digital art made for the concept.
 */
export const MEDIA_DISCLOSURES = [
  'concept-screenshot',
  'ai-editorial',
  'simulated-telemetry',
  'local-retrieval',
  'original-art',
] as const;
export type MediaDisclosure = (typeof MEDIA_DISCLOSURES)[number];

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
  /** Smaller encodes of the same image (same folder and aspect), offered via srcset. */
  readonly variants?: readonly { readonly src: string; readonly width: number }[];
  /** Required for both locales whenever `src` is set. */
  readonly alt: Localized;
  /** Required whenever `src` is set; drives the visible caption. */
  readonly disclosure?: MediaDisclosure;
  /** Asset may be superseded by a pending correction; see docs/MEDIA_PROVENANCE.json. */
  readonly provisional?: boolean;
  /**
   * Owner approval for showing this image in the Demo Center. Default false.
   * It does not release the hub: indexing, hosting access control and launch
   * gates are separate (docs/RELEASE_GATE_CHECKLIST.md).
   */
  readonly approved: boolean;
  /** Pointer to the owner approval record. Required when `approved` is true. */
  readonly approvalReference?: string;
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

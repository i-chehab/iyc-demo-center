/**
 * Accent- and script-tolerant matching for EN and AR search.
 * - Latin: case-folded, diacritics removed.
 * - Arabic: tashkeel, hamza marks and tatweel removed; alef/yaa/taa-marbuta variants unified.
 * Character classes are built from code points so the source stays readable.
 */
const cp = (n: number) => String.fromCodePoint(n);
const LATIN_MARKS = new RegExp(`[${cp(0x300)}-${cp(0x36f)}]`, 'g');
const ARABIC_MARKS = new RegExp(`[${cp(0x64b)}-${cp(0x655)}${cp(0x670)}${cp(0x640)}]`, 'g');
const ALEF_VARIANTS = new RegExp(`[${cp(0x622)}${cp(0x623)}${cp(0x625)}${cp(0x671)}]`, 'g');
const ALEF_MAQSURA = new RegExp(cp(0x649), 'g');
const TAA_MARBUTA = new RegExp(cp(0x629), 'g');

export function normalizeForSearch(input: string): string {
  return input
    .normalize('NFKD')
    .replace(LATIN_MARKS, '')
    .replace(ARABIC_MARKS, '')
    .replace(ALEF_VARIANTS, cp(0x627))
    .replace(ALEF_MAQSURA, cp(0x64a))
    .replace(TAA_MARBUTA, cp(0x647))
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

/** Every whitespace-separated term of the query must appear in the haystack. */
export function matchesQuery(haystack: string, query: string): boolean {
  const q = normalizeForSearch(query);
  if (!q) return true;
  const h = normalizeForSearch(haystack);
  return q.split(' ').every((term) => h.includes(term));
}

export const MAX_QUERY_LENGTH = 80;

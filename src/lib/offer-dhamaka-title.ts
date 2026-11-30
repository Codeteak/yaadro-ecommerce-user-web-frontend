/**
 * Title keywords for the Price Drop home art card (case-insensitive).
 * Matches admin sections like “PRICE DROP” / “Price Drop”.
 *
 * Offer Dhamaka (buy-X-get-Y) is a different section — do not match “dhamaka”
 * here. Art file/path still uses offer-dhamaka.jpg.
 */
const PRICE_DROP_TITLE_RE = /\bprice\s*drop\b/i;

/** Live home + /deals: Price Drop shelf only. */
export function isPriceDropSectionTitle(title: string): boolean {
  return PRICE_DROP_TITLE_RE.test(title.trim());
}

/** @deprecated Prefer isPriceDropSectionTitle — same matcher. */
export function isOfferDhamakaSectionTitle(title: string): boolean {
  return isPriceDropSectionTitle(title);
}

/**
 * Display count for CTAs / page chrome.
 * Exact under 10; caps at “10+” so 12 products → “10+ deals”.
 */
export function offerDhamakaCountLabel(total: number): string {
  if (total <= 0) return "0 deals";
  if (total === 1) return "1 deal";
  if (total >= 10) return "10+ deals";
  return `${total} deals`;
}

/** Home See-all CTA — e.g. 12 products → “See all 10+ deals”. */
export function offerDhamakaSeeAllLabel(total: number): string {
  if (total <= 0) return "See all deals";
  return `See all ${offerDhamakaCountLabel(total)}`;
}

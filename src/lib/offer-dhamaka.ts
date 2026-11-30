import { SAMPLE_PRODUCTS, type SampleProduct } from "@/lib/sample-products";
import {
  isPriceDropSectionTitle,
} from "@/lib/offer-dhamaka-title";

export {
  isOfferDhamakaSectionTitle,
  isPriceDropSectionTitle,
  offerDhamakaCountLabel,
  offerDhamakaSeeAllLabel,
} from "@/lib/offer-dhamaka-title";

/**
 * Price Drop home promo card (purple art + sticky product footer).
 *
 * Live /home: pinned under CategoryRail when a shop_home_sections title
 * matches “Price Drop” (HomePullContent); skipped in HomeAdminShelves so it
 * is not duplicated. See all → /deals. Offer Dhamaka (buy-X-get-Y) is a
 * separate concept — not matched here.
 *
 * Art is 682×1024 and already includes “Special Offers” + “Price Drop”.
 * Do not overlay an admin/HTML title header — copy lives in the creative.
 */

export const OFFER_DHAMAKA_BG = "/home/offer-dhamaka.jpg";

export const OFFER_DHAMAKA_ART_W = 682;
export const OFFER_DHAMAKA_ART_H = 1024;

/**
 * Home-card crop height (shorter than full 1024 art).
 * Keeps Special Offers + Price Drop + basket; trims empty purple below so the
 * block doesn’t eat the whole /home viewport. Image uses object-top.
 */
export const OFFER_DHAMAKA_CARD_ART_H = 760;

/** Live See-all route for Price Drop. */
export const OFFER_DHAMAKA_DEFAULT_HREF = "/deals";

/** 2-col peek inside the card (same as festive). */
export const OFFER_DHAMAKA_PEEK = 4;

export type OfferDhamakaShelf = {
  id: string;
  title: string;
  products: SampleProduct[];
};

/** Sample Price Drop shelf for playground. */
export const SAMPLE_OFFER_DHAMAKA: OfferDhamakaShelf = {
  id: "playground-price-drop",
  title: "PRICE DROP",
  products: SAMPLE_PRODUCTS.filter((p) =>
    ["Fruits", "Vegetables", "Snacks", "Dairy"].includes(p.category),
  )
    .filter((p) => typeof p.mrp === "number" && p.mrp > p.price)
    .slice(0, 12),
};

/** Pick the Price Drop shelf (first title match with products). */
export function pickPriceDropShelf(
  shelves: OfferDhamakaShelf[] | undefined | null,
): OfferDhamakaShelf | null {
  if (!shelves?.length) return null;
  const match = shelves.find(
    (shelf) =>
      isPriceDropSectionTitle(shelf.title) && shelf.products.length > 0,
  );
  return match ?? null;
}

/** @deprecated Prefer pickPriceDropShelf — same picker. */
export function pickOfferDhamakaShelf(
  shelves: OfferDhamakaShelf[] | undefined | null,
): OfferDhamakaShelf | null {
  return pickPriceDropShelf(shelves);
}

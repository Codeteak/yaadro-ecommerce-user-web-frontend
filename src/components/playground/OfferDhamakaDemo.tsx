"use client";

import { OfferDhamakaCard } from "@/components/home/OfferDhamakaCard";
import { WeightCustomizer } from "@/components/cart/WeightCustomizer";
import { offerDhamakaSeeAllLabel } from "@/lib/offer-dhamaka";

/**
 * Playground lab for the Price Drop art card (asset: offer-dhamaka.jpg).
 * Live: under CategoryRail via HomePullContent when title matches “Price Drop”;
 * See all → /deals. Offer Dhamaka (buy-X-get-Y) is a different section.
 */
export function OfferDhamakaDemo() {
  const seeAll = offerDhamakaSeeAllLabel(12);

  return (
    <div className="max-h-[85vh] overflow-y-auto overscroll-contain rounded-2xl bg-paper ring-1 ring-black/5">
      <OfferDhamakaCard
        priority
        href="/playground/offer-dhamaka-page"
      />
      <p className="px-5 pb-6 text-center text-[12px] leading-5 text-muted">
        Live /home: “PRICE DROP” shelf → this card under the category rail;
        CTA = “{seeAll}” → /deals. This lab links to the playground See-all.
        Not Offer Dhamaka / buy-X-get-Y.
      </p>
      <WeightCustomizer />
    </div>
  );
}

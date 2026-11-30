"use client";

import { OfferDhamakaCard } from "@/components/home/OfferDhamakaCard";
import { WeightCustomizer } from "@/components/cart/WeightCustomizer";
import { offerDhamakaSeeAllLabel } from "@/lib/offer-dhamaka";
import Link from "next/link";

/**
 * Playground card-only lab — crown-blend only.
 * Live /home uses blend. Home-style context: /playground/price-drop-fold-peek.
 */
export function PriceDropCardDemo() {
  const seeAll = offerDhamakaSeeAllLabel(12);

  return (
    <div className="space-y-3">
      <p className="px-1 text-[12px] leading-5 text-muted">
        Crown+Blend (playground only) — long soft purple dissolve behind the
        product rail (no hard cut line).{" "}
        <Link
          href="/playground/price-drop-fold-peek"
          className="font-semibold text-forest underline-offset-2 hover:underline"
        >
          Open home-style demo →
        </Link>
      </p>

      <div className="max-h-[85vh] overflow-y-auto overscroll-contain rounded-2xl bg-paper ring-1 ring-black/5">
        <OfferDhamakaCard
          priority
          productOverlap="crown-blend"
          href="/playground/price-drop-page"
        />
        <p className="px-5 pb-6 text-center text-[12px] leading-5 text-muted">
          Card-only. CTA = “{seeAll}”. Live /home still Blend.
        </p>
        <WeightCustomizer />
      </div>
    </div>
  );
}

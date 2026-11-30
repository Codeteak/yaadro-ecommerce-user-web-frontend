"use client";

import { OfferDhamakaCard } from "@/components/home/OfferDhamakaCard";
import { WeightCustomizer } from "@/components/cart/WeightCustomizer";
import { offerDhamakaSeeAllLabel } from "@/lib/offer-dhamaka";
import Link from "next/link";

/**
 * Card-only lab — crown-blend (same as live /home + fold-peek).
 */
export function PriceDropCardDemo() {
  const seeAll = offerDhamakaSeeAllLabel(12);

  return (
    <div className="space-y-3">
      <p className="px-1 text-[12px] leading-5 text-muted">
        Crown+Blend — soft purple dissolve (wired live on /home).{" "}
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
          Card-only. CTA = “{seeAll}”. Same overlap as live /home.
        </p>
        <WeightCustomizer />
      </div>
    </div>
  );
}

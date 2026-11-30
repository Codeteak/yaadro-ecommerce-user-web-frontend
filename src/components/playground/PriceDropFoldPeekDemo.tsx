"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CategoryProductRails } from "@/components/home/CategoryProductRails";
import { CategoryRail } from "@/components/home/CategoryRail";
import { HomeCategoryProvider } from "@/components/home/HomeCategoryContext";
import { OfferDhamakaCard } from "@/components/home/OfferDhamakaCard";
import { ProductSection } from "@/components/home/ProductSection";
import { cn } from "@/lib/cn";
import { SAMPLE_DAIRY_SHELF } from "@/lib/daily-dairy";
import { SAMPLE_OFFER_DHAMAKA } from "@/lib/offer-dhamaka";
import { SAMPLE_PRODUCTS } from "@/lib/sample-products";

/**
 * Playground home-style phone — Price Drop under category rail.
 * Uses crown-blend only (playground). Live /home stays blend.
 */
export function PriceDropFoldPeekDemo() {
  const [hasPriceDrop, setHasPriceDrop] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  const bottomRails = useMemo(
    () => [
      {
        slug: "eggs",
        title: "Eggs",
        products: SAMPLE_PRODUCTS.filter((p) => /egg/i.test(p.name)).slice(
          0,
          6,
        ),
      },
      {
        slug: "dairy",
        title: "Dairy",
        products: SAMPLE_DAIRY_SHELF.products.slice(0, 6),
      },
    ],
    [],
  );

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [hasPriceDrop]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2 px-1">
        <button
          type="button"
          onClick={() => setHasPriceDrop(true)}
          className={cn(
            "rounded-full px-3 py-1.5 text-[12px] font-semibold ring-1 transition",
            hasPriceDrop
              ? "bg-forest text-white ring-forest"
              : "bg-white text-forest ring-black/10 hover:bg-mint",
          )}
        >
          Has Price Drop
        </button>
        <button
          type="button"
          onClick={() => setHasPriceDrop(false)}
          className={cn(
            "rounded-full px-3 py-1.5 text-[12px] font-semibold ring-1 transition",
            !hasPriceDrop
              ? "bg-forest text-white ring-forest"
              : "bg-white text-forest ring-black/10 hover:bg-mint",
          )}
        >
          No Price Drop
        </button>
      </div>

      <p className="px-1 text-[12px] leading-5 text-muted">
        Home-style: rail → Price Drop (crown-blend, playground only) → All →
        admin → Eggs/Dairy. Live /home still uses Blend.
      </p>

      <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-[1.75rem] bg-paper shadow-[0_16px_40px_rgba(0,0,0,0.12)] ring-1 ring-black/10">
        <HomeCategoryProvider>
          <div
            ref={scrollRef}
            className="h-[min(78vh,720px)] overflow-y-auto overscroll-contain bg-paper"
          >
            <div className="pt-3">
              <CategoryRail tileVariant="pill" />
            </div>

            {hasPriceDrop ? (
              <OfferDhamakaCard
                priority
                productOverlap="crown-blend"
                shelf={SAMPLE_OFFER_DHAMAKA}
                href="/playground/price-drop-page"
              />
            ) : null}

            <ProductSection />

            <div className="mx-auto w-full max-w-lg px-5 pt-5">
              <p className="rounded-2xl bg-white px-4 py-3 text-[12px] leading-5 text-muted ring-1 ring-black/[0.06]">
                {hasPriceDrop
                  ? "Other admin shelves follow — Price Drop not duplicated."
                  : "Admin shelves would start here when present."}
              </p>
            </div>

            <CategoryProductRails rails={bottomRails} className="pb-8" />
          </div>
        </HomeCategoryProvider>
      </div>
    </div>
  );
}

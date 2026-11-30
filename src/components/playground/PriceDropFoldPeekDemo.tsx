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
 * Playground only — first-glance Price Drop under the category rail.
 *
 * Matches live home flow so rail + “All” are clear:
 * 1. Category pill rail (still clickable → filters ProductSection)
 * 2. Price Drop card only when shelf exists (not duplicated lower)
 * 3. ProductSection (“All” / selected aisle under the pills)
 * 4. Other admin shelves (placeholder)
 * 5. Category product rails last (Eggs, Dairy, …)
 *
 * No Price Drop → steps 1, 3–5 only (rail area unchanged).
 * Live /home uses the same pin via HomePullContent + pickPriceDropShelf.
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
        Tap pills — they still drive the <span className="font-semibold">All</span>{" "}
        strip (ProductSection). Price Drop card only appears under the rail when
        the shelf exists; bottom Eggs/Dairy rails stay after admin. Same pin is
        live on /home.
      </p>

      <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-[1.75rem] bg-paper shadow-[0_16px_40px_rgba(0,0,0,0.12)] ring-1 ring-black/10">
        <HomeCategoryProvider>
          <div
            ref={scrollRef}
            className="h-[min(78vh,720px)] overflow-y-auto overscroll-contain bg-paper"
          >
            {/* 1. Category rail — always; pills stay clickable */}
            <div className="pt-3">
              <CategoryRail tileVariant="pill" />
            </div>

            {/* 2. Price Drop — first glance under rail, only if shelf exists */}
            {hasPriceDrop ? (
              <OfferDhamakaCard
                priority
                shelf={SAMPLE_OFFER_DHAMAKA}
                href="/playground/offer-dhamaka-page"
              />
            ) : null}

            {/* 3. Pill-driven product strip (“All” / selected aisle) */}
            <ProductSection />

            {/* 4. Other admin shelves (Price Drop not repeated here) */}
            <div className="mx-auto w-full max-w-lg px-5 pt-5">
              <p className="rounded-2xl bg-white px-4 py-3 text-[12px] leading-5 text-muted ring-1 ring-black/[0.06]">
                {hasPriceDrop
                  ? "Other admin shelves (Daily Diary, Festive, …) follow by sort_order — Price Drop already shown above, not duplicated."
                  : "Admin shelves by sort_order would start here. No Price Drop shelf → nothing extra in the rail area."}
              </p>
            </div>

            {/* 5. Category product rails — always last before favourites */}
            <CategoryProductRails rails={bottomRails} className="pb-8" />
          </div>
        </HomeCategoryProvider>
      </div>
    </div>
  );
}

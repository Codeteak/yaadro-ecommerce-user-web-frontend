"use client";

import Image from "next/image";
import Link from "next/link";
import { PrefetchStorefrontRoute } from "@/components/navigation/PrefetchStorefrontRoute";
import { ProductCard } from "@/components/product/ProductCard";
import { cn } from "@/lib/cn";
import {
  OFFER_DHAMAKA_ART_W,
  OFFER_DHAMAKA_BG,
  OFFER_DHAMAKA_CARD_ART_H,
  OFFER_DHAMAKA_DEFAULT_HREF,
  offerDhamakaSeeAllLabel,
  SAMPLE_OFFER_DHAMAKA,
  type OfferDhamakaShelf,
} from "@/lib/offer-dhamaka";
import { PRODUCT_CAROUSEL_SLOT } from "@/lib/product-card-layout";

const RAIL_PEEK = 8;

/** Live = `blend`. Playground R&D = `crown-blend`. `cut` = old compare. */
export type PriceDropProductOverlap = "cut" | "blend" | "crown-blend";

type OfferDhamakaCardProps = {
  className?: string;
  shelf?: OfferDhamakaShelf | null;
  /** Defaults to live `/deals` See-all. */
  href?: string;
  priority?: boolean;
  /**
   * `blend` = live /home default.
   * `crown-blend` = playground only — lighter pull + soft purple fade.
   * `cut` = older hard card tops (playground compare).
   */
  productOverlap?: PriceDropProductOverlap;
};

/**
 * Price Drop home promo (art asset: offer-dhamaka.jpg).
 *
 * Live: HomePullContent under CategoryRail (`blend`).
 * Playground labs use `crown-blend`. See all → /deals.
 */
export function OfferDhamakaCard({
  className,
  shelf = SAMPLE_OFFER_DHAMAKA,
  href = OFFER_DHAMAKA_DEFAULT_HREF,
  priority = false,
  productOverlap = "blend",
}: OfferDhamakaCardProps) {
  if (!shelf || shelf.products.length === 0) return null;

  const total = shelf.products.length;
  const products = shelf.products.slice(0, RAIL_PEEK);
  const seeAllLabel = offerDhamakaSeeAllLabel(total);
  const softFloat =
    productOverlap === "blend" || productOverlap === "crown-blend";
  const crownBlend = productOverlap === "crown-blend";

  /** Playground crown-blend: long soft dissolve — no hard purple bar behind cards. */
  const crownBlendFooterStyle = crownBlend
    ? {
        backgroundImage:
          "linear-gradient(to bottom, rgba(123,47,208,0) 0%, rgba(123,47,208,0) 18%, rgba(123,47,208,0.22) 38%, rgba(123,47,208,0.55) 58%, #7b2fd0 78%, #6a24b8 100%)",
      }
    : undefined;

  const footerOverlap = crownBlend
    ? cn(
        "-mt-14 sm:-mt-16",
        "px-3.5 pt-10 pb-5 sm:px-4 sm:pt-12 sm:pb-6",
      )
    : productOverlap === "blend"
      ? cn(
          "-mt-36 sm:-mt-40",
          "bg-gradient-to-b from-transparent from-0% via-[#7b2fd0]/80 via-[28%] to-[#6a24b8] to-100%",
          "px-3.5 pt-14 pb-5 sm:px-4 sm:pt-16 sm:pb-6",
        )
      : cn(
          "-mt-28 sm:-mt-32",
          "bg-gradient-to-b from-transparent via-[#7b2fd0]/95 to-[#6a24b8]",
          "px-3.5 pt-2 pb-5 sm:px-4 sm:pb-6",
        );

  return (
    <section
      aria-label={`${shelf.title} — price drop`}
      className={cn("relative w-full bg-paper px-3 py-5 sm:px-4", className)}
    >
      <PrefetchStorefrontRoute href={href} />
      <div className="relative mx-auto w-full max-w-lg rounded-[1.75rem] bg-[#7b2fd0] shadow-[0_16px_40px_rgba(80,40,100,0.32)] ring-1 ring-black/[0.08]">
        <div
          className="relative w-full overflow-hidden rounded-t-[1.75rem]"
          style={{
            aspectRatio: `${OFFER_DHAMAKA_ART_W} / ${OFFER_DHAMAKA_CARD_ART_H}`,
          }}
        >
          <Image
            src={OFFER_DHAMAKA_BG}
            alt=""
            fill
            priority={priority}
            sizes="(max-width: 512px) 100vw, 512px"
            className={cn(
              "object-cover object-top",
              crownBlend &&
                "[mask-image:linear-gradient(to_bottom,black_0%,black_62%,rgba(0,0,0,0.45)_82%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_0%,black_62%,rgba(0,0,0,0.45)_82%,transparent_100%)]",
            )}
          />
          {crownBlend ? (
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[38%]"
              style={{
                backgroundImage:
                  "linear-gradient(to bottom, rgba(123,47,208,0) 0%, rgba(123,47,208,0.25) 45%, #7b2fd0 100%)",
              }}
            />
          ) : null}
        </div>

        <div
          className={cn(
            "sticky z-10 space-y-3 rounded-b-[1.75rem]",
            footerOverlap,
            "bottom-[calc(var(--storefront-nav-clearance,5.5rem)+env(safe-area-inset-bottom,0px))]",
          )}
          style={crownBlendFooterStyle}
        >
          <div className="flex gap-3 overflow-x-auto overscroll-x-contain px-0.5 py-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {products.map((product, index) => (
              <div
                key={product.id}
                className={cn(
                  PRODUCT_CAROUSEL_SLOT,
                  "shrink-0 rounded-[1.25rem]",
                  softFloat
                    ? "shadow-[0_18px_40px_rgba(40,10,70,0.45)] ring-1 ring-white/20"
                    : "shadow-[0_12px_28px_rgba(0,0,0,0.28)]",
                )}
              >
                <ProductCard
                  product={product}
                  priority={priority && index < 2}
                />
              </div>
            ))}
            <div className="w-2 shrink-0" aria-hidden />
          </div>

          <Link
            href={href}
            prefetch
            className="flex h-11 w-full touch-manipulation items-center justify-center rounded-full bg-track text-[13px] font-bold text-black shadow-[0_8px_20px_rgba(47,107,47,0.28)] transition-colors hover:bg-leaf-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf active:bg-leaf-bright"
          >
            {seeAllLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  ClipboardList,
  Heart,
  Home,
  User,
  type LucideIcon,
} from "lucide-react";
import { HomeTopBar } from "@/components/home/HomeTopBar";
import {
  HOME_SEARCH_SAMPLE_TERMS,
  HomeSearchBar,
} from "@/components/home/HomeSearchBar";
import { OfferBanners } from "@/components/home/OfferBanners";
import { HomeCategoryProvider } from "@/components/home/HomeCategoryContext";
import { HomePullContent } from "@/components/home/HomePullContent";
import { CategoriesHub } from "@/components/categories/CategoriesHub";
import { ProfileScreen } from "@/components/profile/ProfileScreen";
import { WishlistPageContent } from "@/components/wishlist/WishlistPageContent";
import { WishlistProvider } from "@/components/wishlist/WishlistContext";
import { WeightCustomizer } from "@/components/cart/WeightCustomizer";
import { cn } from "@/lib/cn";
import { SHOP_IMAGE_FALLBACK } from "@/lib/shop-fallback-avatars";
import {
  FESTIVE_THEME_PACKS,
  festiveThemeStyle,
  type FestiveThemeId,
  getFestiveThemePack,
} from "@/lib/festive-themes";
import {
  forceClearBodyScrollLock,
  reconcileBodyScrollLock,
} from "@/lib/use-body-scroll-lock";

type LabScreen = "home" | "categories" | "wishlist" | "profile";

const LAB_TABS: {
  id: LabScreen;
  label: string;
  icon: LucideIcon;
}[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "categories", label: "Categories", icon: ClipboardList },
  { id: "wishlist", label: "Wishlist", icon: Heart },
  { id: "profile", label: "Profile", icon: User },
];

const WISHLIST_SEED_IDS = ["fr-1", "vg-1", "sn-1", "bv-1"];

/**
 * Playground R&D — sticky theme controls (always reachable), festive decor,
 * live home hero + pin sheet, full ecom tabs.
 */
export function FestiveThemeLabDemo() {
  const [themeId, setThemeId] = useState<FestiveThemeId>("christmas");
  const [screen, setScreen] = useState<LabScreen>("home");
  const [profileSignedIn, setProfileSignedIn] = useState(true);
  const pack = getFestiveThemePack(themeId);
  const phoneScrollRef = useRef<HTMLDivElement>(null);

  // Unstick body if a pin sheet left overflow:hidden; reset phone scroll on tab/theme.
  useEffect(() => {
    forceClearBodyScrollLock();
    reconcileBodyScrollLock();
  }, []);

  useEffect(() => {
    phoneScrollRef.current?.scrollTo({ top: 0 });
    reconcileBodyScrollLock();
  }, [screen, themeId, profileSignedIn]);

  return (
    <div className="space-y-3 px-1 py-2">
      <div className="rounded-2xl bg-white px-4 py-3 ring-1 ring-black/5">
        <p className="text-[13px] font-extrabold text-forest">
          Seasonal theme lab
        </p>
        <p className="mt-1 text-[12px] leading-5 text-muted">
          Playground only. Color packs only (no snow/particle effects). Thin
          sticky chips; phone scrolls below.
        </p>
        <p className="mt-2 text-[11px] leading-4 text-muted">
          <span className="font-semibold text-forest">{pack.name}</span>
          {" · "}
          {pack.blurb}
          {" · "}
          {pack.sampleWindow}
        </p>
      </div>

      {/* Thin sticky strip only — tall sticky panel was trapping the viewport. */}
      <div className="sticky top-0 z-40 -mx-1 border-b border-black/5 bg-paper/95 px-1 py-2 backdrop-blur-md">
        <div className="flex gap-2 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {FESTIVE_THEME_PACKS.map((option) => {
            const active = option.id === themeId;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setThemeId(option.id)}
                className={cn(
                  "inline-flex h-8 shrink-0 items-center rounded-full px-2.5 text-[11px] font-bold transition",
                  active
                    ? "text-black shadow-sm"
                    : "bg-white text-forest ring-1 ring-forest/10",
                )}
                style={
                  active
                    ? ({
                        backgroundColor: option.tokens.track,
                      } satisfies CSSProperties)
                    : undefined
                }
              >
                <span
                  className="mr-1.5 size-2 rounded-full ring-1 ring-black/10"
                  style={{ backgroundColor: option.tokens.track }}
                  aria-hidden
                />
                {option.name}
              </button>
            );
          })}
        </div>
      </div>

      <div
        className="festive-theme-scope relative overflow-hidden rounded-[1.75rem] bg-paper text-ink ring-1 ring-black/10 shadow-[0_16px_40px_rgba(0,0,0,0.12)]"
        data-festive-theme={pack.id}
        style={festiveThemeStyle(pack.tokens) as CSSProperties}
      >
        <WishlistProvider previewSignedIn initialIds={WISHLIST_SEED_IDS}>
          <div className="relative mx-auto flex h-[min(82vh,48rem)] w-full max-w-md flex-col bg-paper text-ink">
            <div
              ref={phoneScrollRef}
              className="relative z-10 min-h-0 flex-1 overflow-y-auto pb-[5.5rem]"
            >
              {screen === "home" ? <ThemedHomePreview /> : null}
              {screen === "categories" ? (
                <div className="bg-paper pb-4">
                  <CategoriesHub
                    className="!max-w-none"
                    onSelectCategory={() => undefined}
                    categoryHref={() => "#"}
                  />
                </div>
              ) : null}
              {screen === "wishlist" ? (
                <WishlistPageContent
                  chromePosition="inline"
                  backHref="/playground/festive-themes"
                />
              ) : null}
              {screen === "profile" ? (
                <div className="bg-paper">
                  <div className="flex gap-2 px-5 pt-3">
                    <button
                      type="button"
                      onClick={() => setProfileSignedIn(true)}
                      className={cn(
                        "h-8 rounded-full px-3 text-[11px] font-bold",
                        profileSignedIn
                          ? "bg-track text-black"
                          : "bg-mint text-forest ring-1 ring-forest/10",
                      )}
                    >
                      Signed in
                    </button>
                    <button
                      type="button"
                      onClick={() => setProfileSignedIn(false)}
                      className={cn(
                        "h-8 rounded-full px-3 text-[11px] font-bold",
                        !profileSignedIn
                          ? "bg-track text-black"
                          : "bg-mint text-forest ring-1 ring-forest/10",
                      )}
                    >
                      Guest
                    </button>
                  </div>
                  <ProfileScreen
                    key={profileSignedIn ? "in" : "guest"}
                    preview={{ signedIn: profileSignedIn }}
                    backHref="/playground/festive-themes"
                    dryRun
                    className="!min-h-0"
                  />
                </div>
              ) : null}
            </div>

            <LabBottomNav screen={screen} onChange={setScreen} />
          </div>
        </WishlistProvider>
      </div>

      <p className="px-1 text-center text-[11px] leading-4 text-muted">
        Thin sticky chip strip + phone scroller. Color tokens only — no particle
        animations.
      </p>
      <WeightCustomizer />
    </div>
  );
}

function ThemedHomePreview() {
  return (
    <div className="bg-paper text-ink">
      <section className="relative">
        <div className="relative overflow-hidden bg-gradient-to-b from-mint via-mint/90 to-leaf/30">
          <div
            className="pointer-events-none absolute -top-16 -left-16 h-48 w-48 rounded-full border-[1.25rem] border-white/25"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute top-24 right-[38%] h-20 w-20 rounded-full bg-white/20"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -right-10 -bottom-24 h-56 w-56 rounded-full border-[1.5rem] border-leaf/10"
            aria-hidden
          />

          <div className="relative mx-auto w-full max-w-lg px-5 pt-[max(1rem,env(safe-area-inset-top))]">
            <HomeTopBar
              shopName="Yaadro"
              shopImage={SHOP_IMAGE_FALLBACK}
              signedIn={false}
            />
            <HomeSearchBar
              className="mt-4"
              navigateOnSubmit={false}
              placeholderTerms={HOME_SEARCH_SAMPLE_TERMS}
              placeholderMotion="typewriter"
            />
          </div>

          <div className="relative mt-4 pb-3">
            <OfferBanners allowSample />
          </div>

          <svg
            className="absolute inset-x-0 bottom-0 h-[36px] w-full text-paper"
            viewBox="0 0 1440 40"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path
              d="M0 10 C 360 36, 1080 36, 1440 10 L1440 40 L0 40 Z"
              fill="currentColor"
            />
          </svg>
        </div>
      </section>

      <HomeCategoryProvider>
        <HomePullContent />
      </HomeCategoryProvider>
    </div>
  );
}

function LabBottomNav({
  screen,
  onChange,
}: {
  screen: LabScreen;
  onChange: (next: LabScreen) => void;
}) {
  return (
    <nav
      aria-label="Lab primary"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-50 flex justify-center px-3 pb-3 sm:px-4"
    >
      <ul className="pointer-events-auto flex w-full min-w-0 max-w-[min(100%,28rem)] items-center justify-between gap-1 rounded-full bg-[#f3f4f6]/95 px-1.5 py-2 shadow-[0_8px_28px_rgba(0,0,0,0.12)] ring-1 ring-black/5 backdrop-blur-md sm:px-2">
        {LAB_TABS.map(({ id, label, icon: Icon }) => {
          const active = screen === id;
          return (
            <li
              key={id}
              className={cn(
                "flex justify-center",
                active ? "min-w-0 shrink" : "shrink-0",
              )}
            >
              <button
                type="button"
                onClick={() => onChange(id)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative inline-flex h-11 items-center justify-center rounded-full transition-[padding,background-color,box-shadow,color,transform,gap] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf motion-safe:active:scale-[0.96]",
                  active
                    ? "gap-1.5 bg-track px-3 text-black shadow-sm sm:gap-2 sm:px-4"
                    : "size-11 px-0 text-ink hover:text-forest",
                )}
              >
                <Icon
                  aria-hidden
                  className="size-[22px] shrink-0"
                  strokeWidth={active ? 2.25 : 1.75}
                />
                {active ? (
                  <span className="text-[13px] font-semibold tracking-tight whitespace-nowrap text-black">
                    {label}
                  </span>
                ) : (
                  <span className="sr-only">{label}</span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

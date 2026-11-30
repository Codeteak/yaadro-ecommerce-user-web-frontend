/**
 * Playground R&D — seasonal storefront theme packs.
 * Not wired to live ecom. Future admin: theme_id + enabled + starts_at/ends_at.
 *
 * Packs remap the same CSS tokens as `:root` in `globals.css`
 * (`--track`, `--leaf`, `--mint`, …) so BottomNav / CTAs / mint washes follow.
 */

export type FestiveThemeId =
  | "default"
  | "christmas"
  | "onam"
  | "eid"
  | "ganesh"
  | "diwali"
  | "holi";

export type FestiveThemeTokens = {
  paper: string;
  ink: string;
  muted: string;
  leaf: string;
  leafBright: string;
  mint: string;
  forest: string;
  track: string;
};

export type FestiveThemePack = {
  id: FestiveThemeId;
  name: string;
  blurb: string;
  /** Example admin window (display only in playground). */
  sampleWindow: string;
  tokens: FestiveThemeTokens;
};

export const FESTIVE_THEME_PACKS: readonly FestiveThemePack[] = [
  {
    id: "default",
    name: "Yaadro green",
    blurb: "Live storefront baseline.",
    sampleWindow: "Always on",
    tokens: {
      paper: "#f7fbf7",
      ink: "#2f6b2f",
      muted: "#6b7280",
      leaf: "#5cb85c",
      leafBright: "#6fcf6f",
      mint: "#e3f5e3",
      forest: "#3d8f3d",
      track: "#5cb85c",
    },
  },
  {
    id: "christmas",
    name: "Christmas",
    blurb: "Festive red chrome — same nav shape, green → red.",
    sampleWindow: "Dec 1 – Dec 26",
    tokens: {
      paper: "#fff7f5",
      ink: "#5c1818",
      muted: "#7a6565",
      leaf: "#c62828",
      leafBright: "#e53935",
      mint: "#fdecea",
      forest: "#8e1b1b",
      track: "#c62828",
    },
  },
  {
    id: "onam",
    name: "Onam",
    blurb: "Saffron / marigold warmth for Kerala Onam.",
    sampleWindow: "Aug–Sep (lunar)",
    tokens: {
      paper: "#fffaf0",
      ink: "#6b3a00",
      muted: "#8a7355",
      leaf: "#ef6c00",
      leafBright: "#ff9800",
      mint: "#fff3e0",
      forest: "#bf360c",
      track: "#ef6c00",
    },
  },
  {
    id: "eid",
    name: "Eid",
    blurb: "Deep emerald with a soft gold wash.",
    sampleWindow: "Lunar calendar",
    tokens: {
      paper: "#f4faf6",
      ink: "#1b4332",
      muted: "#5c6b63",
      leaf: "#2d6a4f",
      leafBright: "#40916c",
      mint: "#d8f3dc",
      forest: "#1b4332",
      track: "#2d6a4f",
    },
  },
  {
    id: "ganesh",
    name: "Ganesh Chaturthi",
    blurb: "Marigold saffron for Ganpati season.",
    sampleWindow: "Aug–Sep (lunar)",
    tokens: {
      paper: "#fff8f0",
      ink: "#6d3b00",
      muted: "#8a7355",
      leaf: "#fb8c00",
      leafBright: "#ffa726",
      mint: "#fff3e0",
      forest: "#e65100",
      track: "#fb8c00",
    },
  },
  {
    id: "diwali",
    name: "Diwali",
    blurb: "Deep purple + warm paper for lights season.",
    sampleWindow: "Oct–Nov (lunar)",
    tokens: {
      paper: "#faf5ff",
      ink: "#4a148c",
      muted: "#6b5b7a",
      leaf: "#7b1fa2",
      leafBright: "#9c27b0",
      mint: "#f3e5f5",
      forest: "#4a148c",
      track: "#7b1fa2",
    },
  },
  {
    id: "holi",
    name: "Holi",
    blurb: "Vivid magenta for the festival of colours.",
    sampleWindow: "Mar (lunar)",
    tokens: {
      paper: "#fff5fb",
      ink: "#880e4f",
      muted: "#7a5a6a",
      leaf: "#d81b60",
      leafBright: "#ec407a",
      mint: "#fce4ec",
      forest: "#ad1457",
      track: "#d81b60",
    },
  },
] as const;

export function getFestiveThemePack(id: FestiveThemeId): FestiveThemePack {
  return (
    FESTIVE_THEME_PACKS.find((pack) => pack.id === id) ?? FESTIVE_THEME_PACKS[0]!
  );
}

/** Inline CSS variables for a scoped theme root (Tailwind `--color-*` included). */
export function festiveThemeStyle(
  tokens: FestiveThemeTokens,
): Record<string, string> {
  return {
    "--paper": tokens.paper,
    "--ink": tokens.ink,
    "--muted": tokens.muted,
    "--leaf": tokens.leaf,
    "--leaf-bright": tokens.leafBright,
    "--mint": tokens.mint,
    "--forest": tokens.forest,
    "--track": tokens.track,
    "--background": tokens.paper,
    "--foreground": tokens.ink,
    "--color-paper": tokens.paper,
    "--color-ink": tokens.ink,
    "--color-muted": tokens.muted,
    "--color-leaf": tokens.leaf,
    "--color-leaf-bright": tokens.leafBright,
    "--color-mint": tokens.mint,
    "--color-forest": tokens.forest,
    "--color-track": tokens.track,
    "--color-background": tokens.paper,
    "--color-foreground": tokens.ink,
  };
}

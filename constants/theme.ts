// Design tokens — mirrors the design system defined in global.css.
// Use these constants with StyleSheet or runtime styles where NativeWind
// className is not supported (see AGENTS.md Style Exception Rules).

export const colors = {
  primary: {
    /**
     * Keep the existing name "indigo" for code compatibility.
     * Visually this is now the HUE GUIDE vermilion/crimson.
     */
    indigo: "#9D342D",
    indigoDeep: "#762620",
    indigoWash: "#F5D9D3",

    /**
     * Heritage gold — Ngọ Môn / royal decorative color.
     */
    gold: "#A9781F",
    goldWash: "#F8F1DE",
  },

  map: {
    land: "#F3EDDE",
    garden: "#D7E3C7",
    grove: "#BFD4B7",
    water: "#A9D3D1",
    waterInk: "#285D60",
    sandstone: "#E2CFB9",
    stoneEdge: "#C3A88E",
    path: "#A58C72",
    radiusStroke: "rgba(157,52,45,0.34)",
    radiusFill: "rgba(157,52,45,0.07)",
  },

  semantic: {
    success: "#2E7A3A",
    successWash: "#E8F3E9",

    warning: "#A9781F",

    error: "#C83D35",
    errorWash: "#FBE9E7",
  },

  neutral: {
    textPrimary: "#4A382C",
    textSecondary: "#766A60",
    border: "#E6DCC9",

    surface: "#F5E9D1",
    background: "#FBF7EC",
    card: "#FDFCF7",

    onDark: "#FFFFFF",
    onDarkMuted: "rgba(255,255,255,0.76)",
  },
} as const;

/**
 * The scrim laid over a photograph so text stays readable on top of it.
 *
 * Cool-tinted rather than neutral black, to match the page it sits on. Three
 * stops rather than two, weighted late, so the image keeps its detail until the
 * text actually needs cover.
 */
export const photoScrim = {
  colors: [
    "transparent",
    "rgba(74,56,44,0.12)",
    "rgba(74,56,44,0.86)",
  ] as const,
  locations: [0, 0.42, 1] as const,
};

/**
 * Gradients.
 *
 * Colour blocking is what stops a page of white cards on a near-white ground
 * from reading as a form. The indigo runs light-to-dark diagonally so a large
 * header has somewhere to travel rather than sitting as one flat slab, and the
 * gold exists only for the reward moments the gold token already owns.
 *
 * Spread into `LinearGradient` (`[...gradients.indigo]`) — it wants a mutable
 * tuple and these are readonly.
 */
export const gradients = {
  indigo: ["#B33A32", "#9D342D", "#762620"] as const,

  indigoVeil: [
    "rgba(118,38,32,0.88)",
    "rgba(118,38,32,0.48)",
    "rgba(76,31,26,0.92)",
  ] as const,

  gold: ["#E0A94A", "#A9781F"] as const,
} as const;

/**
 * Motion.
 *
 * Springs rather than durations for anything the finger touches: a press that
 * eases on a fixed curve feels like a video, a press that springs feels like a
 * surface. Durations are kept for entrances, where a predictable stagger reads
 * better than eight independent springs firing at once.
 */
export const motion = {
  duration: { fast: 140, base: 220, slow: 360 },
  /** Milliseconds between consecutive items in a staggered list. */
  stagger: 55,
  spring: {
    /** Tight and quick — the finger is still down. */
    press: { damping: 18, stiffness: 380, mass: 0.6 },
    /** Settles without visible bounce. */
    enter: { damping: 16, stiffness: 140, mass: 0.9 },
    /** Deliberately overshoots. Rewards only. */
    pop: { damping: 10, stiffness: 170, mass: 0.8 },
  },
} as const;

/**
 * Elevation.
 *
 * Cards are separated from the page by shadow rather than by a hairline border
 * — an outline on every surface is what made the old screens read as a form
 * with pictures in it. The shadow colour is the text colour rather than black:
 * a neutral-black shadow over a cool page turns muddy.
 */
export const shadow = {
  /** Ordinary raised card in a list. */
  card: {
    shadowColor: "#4A382C",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  /** Hero cards and anything the eye should land on first. */
  raised: {
    shadowColor: "#4A382C",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 6,
  },
  /** Detached from the page entirely: the tab bar and the mini player. */
  floating: {
    shadowColor: "#4A382C",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.16,
    shadowRadius: 24,
    elevation: 12,
  },
} as const;

export const fontFamily = {
  regular: "BeVietnamPro_400Regular",
  medium: "BeVietnamPro_500Medium",
  semiBold: "BeVietnamPro_600SemiBold",
  bold: "BeVietnamPro_700Bold",
} as const;

export const fontSize = {
  display: 32,
  h1: 26,
  h2: 21,
  h3: 17,
  h4: 15,
  bodyLg: 17,
  bodyMd: 15,
  bodySm: 13,
  caption: 12,
  overline: 11,
} as const;

// Body sits near 1.7 rather than the usual 1.5: Vietnamese stacks diacritics
// both above and below the x-height, and tight leading makes tone marks
// collide. Headlines can run tighter because they seldom wrap far.
export const lineHeight = {
  display: 40,
  h1: 34,
  h2: 29,
  h3: 24,
  h4: 22,
  bodyLg: 30,
  bodyMd: 26,
  bodySm: 22,
  caption: 17,
  overline: 16,
} as const;

/** Negative tracking is what separates a sans headline from large body text. */
export const letterSpacing = {
  display: -0.6,
  h1: -0.4,
  h2: -0.2,
  overline: 0.6,
} as const;

export const fontWeight = {
  regular: "400",
  medium: "500",
  semiBold: "600",
  bold: "700",
} as const;

/** Corner radii, so cards, pills and panels stay in step. */
export const radius = {
  pill: 999,
  /** Hero cards and photographs. */
  hero: 24,
  card: 20,
  panel: 16,
  control: 12,
} as const;

/**
 * The floating tab bar's geometry.
 *
 * Shared because three things depend on it and drift silently if they
 * disagree: the bar itself, the mini player parked above it, and the bottom
 * padding every tab screen needs so its last row is not hidden underneath.
 */
export const tabBar = {
  height: 62,
  /** Inset from the screen edges — this is what makes it read as floating. */
  inset: 16,
  /** Gap between the bar and the safe-area bottom. */
  gap: 10,
  /** Gap between the bar and the mini player sitting on top of it. */
  playerGap: 10,
} as const;

/**
 * Bottom padding for a scroll view inside the tabs.
 *
 * Covers the floating bar, its gap, and the mini player above it, so the last
 * card in a list clears the furniture whether or not a story is playing.
 *
 * **Add the safe-area bottom inset to this.** The bar is positioned at
 * `insets.bottom + gap`, and a tab screen's SafeAreaView only insets the top,
 * so its content runs to the physical bottom edge. A flat constant would clear
 * the furniture on a home-button phone and hide the last card behind it on
 * every phone with a home indicator.
 */
export const tabScreenPadding = tabBar.gap + tabBar.height + tabBar.playerGap + 66;

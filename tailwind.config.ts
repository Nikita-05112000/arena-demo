import type { Config } from "tailwindcss";

// Components use these token names only. Warm and soft ivory values live in src/app/globals.css.
const token = (name: string) => `var(--c-${name})`;

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // Keep every section aligned to a wide, responsive 92% viewport content area.
      maxWidth: { site: "92vw" },
      colors: Object.fromEntries(
        [
          "page", "deep", "surface", "line", "fg", "muted", "label", "button-fg",
          "royal", "rose", "gold", "warm-white", "espresso", "taupe",
          "violet", "indigo", "lavender", "fuchsia", "cyan", "live", "live-fg",
        ].map((n) => [n, token(n)]),
      ),
      fontFamily: {
        heading: ["var(--font-playfair-display)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 12px 32px -12px rgb(113 59 67 / 0.2)",
        button: "0 8px 30px -10px rgb(113 59 67 / 0.26)",
        nav: "0 8px 30px -12px var(--c-nav-shadow)",
      },
    },
  },
};

export default config;

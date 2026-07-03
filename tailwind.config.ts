import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        "gringo-dark": "#070604",
        "gringo-surface": "#11100d",
        "gringo-cream": "#f3eadc",
        "gringo-cream-dark": "#e5d5bd",
        "gringo-orange": "#c94a24",
        "gringo-red-orange": "#e0552b",
        "gringo-gold": "#d6a24a",
        "gringo-muted": "#8f8170"
      },
      fontFamily: {
        display: ["var(--font-display)", "Arial Narrow", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"]
      },
      boxShadow: {
        "warm-xl": "0 24px 70px rgba(77, 38, 18, 0.24)",
        "ember": "0 18px 55px rgba(201, 74, 36, 0.28)"
      },
      backgroundImage: {
        "grain-texture":
          "radial-gradient(circle at 20% 20%, rgba(214, 162, 74, 0.12), transparent 26%), radial-gradient(circle at 80% 10%, rgba(224, 85, 43, 0.12), transparent 28%), linear-gradient(135deg, rgba(255,255,255,0.04) 0 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;

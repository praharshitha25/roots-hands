import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "brand-brown": "#6F4E37",
        "brand-brown-dark": "#4A3220",
        "brand-cream": "#FFF8F0",
        "brand-bg": "#FAF6F1",
        "brand-border": "#E4D5C3",
        "brand-terracotta": "#C4622D",
        "brand-gold": "#B8860B",
        "text-primary": "#2B1B12",
        "text-muted": "#8A7565",
        creamBrown: "var(--cream-brown)",
        sandBrown: "var(--sand-brown)",
        caramel: "var(--caramel)",
        honeyBrown: "var(--honey-brown)",
        black: "var(--black)",
        white: "var(--white)",
        primary: "var(--caramel)",
        primaryLight: "var(--cream-brown)",
        textPrimary: "var(--black)",
        textSecondary: "color-mix(in srgb, var(--black) 68%, var(--sand-brown))",
        background: "var(--cream-brown)",
        surface: "var(--white)",
        border: "var(--sand-brown)",
        success: "#10B981",
        warning: "#F59E0B",
      },
      boxShadow: {
        soft: "0 12px 30px rgba(26, 22, 20, 0.1)",
      },
    },
  },
  plugins: [],
};

export default config;

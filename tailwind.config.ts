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
        primary: "#7C3AED",
        primaryLight: "#EDE9FE",
        textPrimary: "#111827",
        textSecondary: "#6B7280",
        background: "#FFFFFF",
        surface: "#F9FAFB",
        border: "#E5E7EB",
        success: "#10B981",
        warning: "#F59E0B",
      },
      boxShadow: {
        soft: "0 12px 30px rgba(17, 24, 39, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;

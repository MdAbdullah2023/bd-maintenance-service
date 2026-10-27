import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: {
            DEFAULT: "#10233F",
            dark: "#0b192e",
            light: "#1a3459",
            soft: "#244574",
          },
          emerald: {
            DEFAULT: "#0D9668",
            dark: "#0a7a54",
            light: "#10b981",
            surface: "#E7F6F1",
            subtle: "#F0FAF6",
          },
          bg: {
            light: "#F5F8FA",
            card: "#FFFFFF",
            subtle: "#EDF2F6",
          },
          text: {
            primary: "#172B3A",
            secondary: "#667085",
            muted: "#98A2B3",
          },
          amber: {
            DEFAULT: "#D97706",
            surface: "#FEF3C7",
          },
        },
      },
      fontFamily: {
        sans: ["'Noto Sans Bengali'", "'Inter'", "'Hind Siliguri'", "system-ui", "-apple-system", "sans-serif"],
        bengali: ["'Noto Sans Bengali'", "'Hind Siliguri'", "'Inter'", "system-ui", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        soft: "0 2px 10px rgba(16, 35, 63, 0.04), 0 1px 3px rgba(16, 35, 63, 0.06)",
        card: "0 4px 20px -2px rgba(16, 35, 63, 0.06), 0 2px 6px -1px rgba(16, 35, 63, 0.04)",
        cardHover: "0 16px 36px -4px rgba(16, 35, 63, 0.12), 0 6px 16px -2px rgba(16, 35, 63, 0.08)",
        emeraldGlow: "0 0 25px rgba(13, 150, 104, 0.35)",
        nav: "0 4px 20px rgba(16, 35, 63, 0.06)",
      },
      animation: {
        "fade-in": "fadeIn 0.35s ease-out forwards",
        "fade-in-up": "fadeInUp 0.5s ease-out forwards",
        "pulse-subtle": "pulseSubtle 2.5s infinite ease-in-out",
        "float": "float 4s ease-in-out infinite",
        "radar": "radar 2s cubic-bezier(0, 0, 0.2, 1) infinite",
      },
      keyframes: {
        fadeIn: {
          from: { opacity: "0", transform: "translateY(6px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeInUp: {
          from: { opacity: "0", transform: "translateY(18px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        pulseSubtle: {
          "0%, 100%": { transform: "scale(1)", boxShadow: "0 0 0 0 rgba(13, 150, 104, 0.4)" },
          "50%": { transform: "scale(1.02)", boxShadow: "0 0 0 10px rgba(13, 150, 104, 0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
        radar: {
          "0%": { transform: "scale(0.95)", opacity: "0.8" },
          "100%": { transform: "scale(2.2)", opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;

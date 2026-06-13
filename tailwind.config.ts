import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        saffron: {
          50: "#fff8e5",
          100: "#ffedb8",
          200: "#ffdc75",
          300: "#ffc43a",
          400: "#f6a900",
          500: "#d88900",
          600: "#a96500",
          700: "#804a06",
          800: "#653b0b",
          900: "#56320d"
        },
        herb: {
          50: "#effaf0",
          100: "#d8f3da",
          200: "#b4e7b9",
          300: "#7fd58a",
          400: "#45b956",
          500: "#249b38",
          600: "#197c2b",
          700: "#176226",
          800: "#165020",
          900: "#13421c"
        },
        ink: "#201713",
        cream: "#fffaf1"
      },
      boxShadow: {
        glow: "0 24px 80px rgba(216, 137, 0, 0.18)",
        card: "0 20px 60px rgba(67, 43, 20, 0.12)"
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"]
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" }
        },
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" }
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 1.6s ease-in-out infinite"
      }
    }
  },
  plugins: [typography]
};

export default config;

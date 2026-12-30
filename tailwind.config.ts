import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{ts,tsx,js,jsx}",
    "./components/**/*.{ts,tsx,js,jsx}",
    "./lib/**/*.{ts,tsx,js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: "#f0f7f2",
          100: "#dcede1",
          200: "#bbdbc5",
          300: "#8fc2a1",
          400: "#61a67a",
          500: "#3f8a5c",
          600: "#2e6e47",
          700: "#26573a",
          800: "#1f452f",
          900: "#163526",
          950: "#0c2117",
        },
        mountain: {
          50: "#f2f7fa",
          100: "#e0ecf3",
          200: "#c2d9e7",
          300: "#98bfd5",
          400: "#669cbd",
          500: "#4680a6",
          600: "#38678a",
          700: "#305370",
          800: "#2b455c",
          900: "#273a4d",
          950: "#1a2634",
        },
        cream: {
          50: "#fdfbf7",
          100: "#faf6ee",
          200: "#f4ecdc",
          300: "#eadbc2",
          400: "#dcc5a2",
        },
        ember: {
          50: "#fdf5ee",
          100: "#fae7d5",
          400: "#e08a4c",
          500: "#d97706",
          600: "#c2571a",
          700: "#a44616",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-fraunces)", "Georgia", "serif"],
      },
      letterSpacing: {
        widest2: "0.22em",
      },
      boxShadow: {
        card: "0 1px 2px rgba(12,33,23,0.05), 0 8px 24px -8px rgba(12,33,23,0.14)",
        lift: "0 2px 4px rgba(12,33,23,0.06), 0 20px 40px -12px rgba(12,33,23,0.22)",
      },
      backgroundImage: {
        "hero-fade": "linear-gradient(to top, rgba(10,26,19,0.72) 0%, rgba(10,26,19,0.25) 45%, rgba(10,26,19,0.05) 100%)",
      },
      typography: {
        DEFAULT: {
          css: {
            "--tw-prose-body": "#334155",
          },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};

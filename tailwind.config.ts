import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: "#f1f8f4",
          100: "#dcefe3",
          200: "#b9dfc9",
          300: "#8bc9a8",
          400: "#5aad83",
          500: "#3a9066",
          600: "#297450",
          700: "#215d41",
          800: "#1c4a35",
          900: "#173d2c",
          950: "#0c221a",
        },
        surface: {
          DEFAULT: "#ffffff",
          muted: "#f7f9f8",
          border: "#ebefec",
          dark: "#121815",
          darkMuted: "#1a221e",
          darkBorder: "#28322c",
        },
        ink: {
          900: "#14181a",
          700: "#3f4a45",
          500: "#5b665f",
          400: "#8b968f",
          300: "#c9d1cb",
          100: "#eef2ef",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui"],
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.25rem",
      },
      boxShadow: {
        card: "0 1px 2px 0 rgb(20 24 26 / 0.03), 0 1px 3px -1px rgb(20 24 26 / 0.05)",
        popover: "0 12px 32px -8px rgb(20 24 26 / 0.16)",
      },
    },
  },
  plugins: [],
};
export default config;

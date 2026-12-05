import type { Config } from "tailwindcss";

/* Styling lives in styles/global.css; Tailwind supplies the reset and utilities. */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#122e25",
        muted: "#506057",
        brand: { DEFAULT: "#087a50", deep: "#065f3f", mint: "#34d399" },
        amber: "#f59b24",
        line: "#dbe5da",
        tint: "#edf5ed",
        paper: "#f8faf6",
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from "tailwindcss";

/* Styling lives in styles/global.css; Tailwind supplies the reset and utilities. */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;

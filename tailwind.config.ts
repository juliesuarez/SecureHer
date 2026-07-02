import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // SecureHer brand — calm, trustworthy purple/teal.
        brand: {
          DEFAULT: "#6d28d9",
          dark: "#5b21b6",
          light: "#ede9fe",
        },
        severity: {
          low: "#16a34a",
          medium: "#ca8a04",
          high: "#ea580c",
          critical: "#dc2626",
        },
      },
    },
  },
  plugins: [],
};

export default config;

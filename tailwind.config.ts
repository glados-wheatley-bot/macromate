import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#DC2626",
        secondary: "#1F2937",
        accent: "#F59E0B",
        background: "#111827",
        foreground: "#F9FAFB",
      },
    },
  },
  plugins: [],
} satisfies Config;

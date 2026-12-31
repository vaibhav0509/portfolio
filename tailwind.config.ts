import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#09090B",
        panel: "#111113",
        raised: "#18181B",
        line: "#27272A",
        fg: "#FAFAFA",
        dim: "#A1A1AA",
        muted: "#8E8E98", // #71717A is only 4.1:1 on bg, below WCAG AA for small text
        accent: "#8B5CF6",
        glow: "#A78BFA",
        ok: "#4ADE80",
        brand: {
          50:  "#f0f4ff",
          100: "#e0e9ff",
          200: "#c7d7fe",
          300: "#a5bcfd",
          400: "#8098fa",
          500: "#4f6ef7",
          600: "#3b55e6",
          700: "#2d44c9",
          800: "#2638a8",
          900: "#253485",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "Courier New", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;

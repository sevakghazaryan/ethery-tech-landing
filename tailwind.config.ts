import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-dm-sans)", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      colors: {
        // Brand blue: #2563EB passes WCAG AA (5.17:1) on white for text and buttons.
        brand: { DEFAULT: "#2563EB", dark: "#1D4ED8", light: "#7FA9F8", soft: "#E6EEFD" },
        // Industrial palette: night (header, heroes, footer), ink (text),
        // steel (secondary text), mist (alt light sections), panel/line (dark surfaces).
        // night: header, heroes, footer; night-band: the key-figure strip under heroes.
        night: { DEFAULT: "#050C18", band: "#081325" },
        ink: "#0B1B2E",
        steel: "#526175",
        mist: "#F4F7FB",
        panel: "#0E2038",
        line: "#1B2F4B",
        // Form field borders: 3.5:1 on white, 3.2:1 on the dark panel (WCAG 1.4.11).
        field: { DEFAULT: "#7D8A9C", dark: "#56718F" },
        // Dark-theme page background and alternate section background.
        surface: { dark: "#08162B", "alt-dark": "#0A1A31" },
        foottext: "#8FA6BC",
      },
    },
  },
  plugins: [],
};
export default config;

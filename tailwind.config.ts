import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "rgb(var(--color-canvas) / <alpha-value>)",
        surface: "rgb(var(--color-surface) / <alpha-value>)",
        surfaceStrong: "rgb(var(--color-surface-strong) / <alpha-value>)",
        ink: "rgb(var(--color-ink) / <alpha-value>)",
        muted: "rgb(var(--color-muted) / <alpha-value>)",
        line: "rgb(var(--color-line) / <alpha-value>)",
        brand: {
          DEFAULT: "rgb(var(--color-brand) / <alpha-value>)",
          dark: "rgb(var(--color-brand-dark) / <alpha-value>)",
          soft: "rgb(var(--color-brand-soft) / <alpha-value>)",
          accent: "rgb(var(--color-accent) / <alpha-value>)",
        },
      },
      // Night theme: on navy, "brand-dark" / "brand-soft" text must be light, while the same
      // tokens stay dark for backgrounds. Text-only overrides keep every existing class readable.
      textColor: {
        brand: {
          dark: "rgb(var(--color-accent) / <alpha-value>)",
          soft: "#E8F6FF",
        },
        navy: "#0A1B32",
      },
      boxShadow: {
        card: "var(--shadow-card)",
        lift: "var(--shadow-lift)",
      },
      borderRadius: {
        lg: "var(--radius-lg)",
        xl: "var(--radius-xl)",
        "2xl": "var(--radius-2xl)",
      },
      maxWidth: {
        content: "72rem",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Segoe UI", "sans-serif"],
      },
      backgroundImage: {
        hero: "linear-gradient(180deg, #07121F, #0A1B32)",
        sheen: "linear-gradient(135deg, rgba(255,255,255,0.12), rgba(255,255,255,0))",
      },
    },
  },
  plugins: [],
};

export default config;

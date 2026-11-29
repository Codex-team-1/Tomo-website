import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.5rem",
        lg: "2rem",
      },
      screens: {
        sm: "640px",
        md: "720px",
        lg: "1120px",
      },
    },
    extend: {
      colors: {
        espresso: {
          900: "#331F12",
          950: "#241509",
        },
        cream: {
          50: "#FBF7F0",
          100: "#F4EBDD",
        },
        caramel: {
          DEFAULT: "#9A6232",
          dark: "#D9A56B",
          hover: "#845228",
        },
        mocha: {
          600: "#6B4A36",
        },
        sand: {
          200: "#E7D8C3",
          300: "#D3BDA1",
        },
        latte: {
          400: "#B8987A",
        },
        semantic: {
          success: "#566B47",
          warning: "#8F6414",
          error: "#9B3B2E",
          info: "#4F6672",
        },
        bg: "rgb(var(--color-bg-rgb) / <alpha-value>)",
        surface: "rgb(var(--color-surface-rgb) / <alpha-value>)",
        card: "rgb(var(--color-card-rgb) / <alpha-value>)",
        border: "rgb(var(--color-border-rgb) / <alpha-value>)",
        primary: {
          DEFAULT: "rgb(var(--color-primary-rgb) / <alpha-value>)",
          foreground: "rgb(var(--color-on-primary-rgb) / <alpha-value>)",
        },
        secondary: {
          DEFAULT: "rgb(var(--color-text-secondary-rgb) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "rgb(var(--color-accent-rgb) / <alpha-value>)",
          foreground: "rgb(var(--color-on-accent-rgb) / <alpha-value>)",
        },
        disabled: "rgb(var(--color-disabled-rgb) / <alpha-value>)",
        decor: "rgb(var(--color-decor-rgb) / <alpha-value>)",
        success: {
          DEFAULT: "rgb(var(--color-success-rgb) / <alpha-value>)",
          tint: "var(--color-success-tint)",
        },
        warning: {
          DEFAULT: "rgb(var(--color-warning-rgb) / <alpha-value>)",
          tint: "var(--color-warning-tint)",
        },
        error: {
          DEFAULT: "rgb(var(--color-error-rgb) / <alpha-value>)",
          tint: "var(--color-error-tint)",
        },
        info: {
          DEFAULT: "rgb(var(--color-info-rgb) / <alpha-value>)",
          tint: "var(--color-info-tint)",
        },
      },
      fontFamily: {
        display: [
          '"Fraunces"',
          '"Noto Naskh Arabic"',
          "Georgia",
          "serif",
        ],
        sans: [
          '"DM Sans"',
          '"IBM Plex Sans Arabic"',
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
        arabicDisplay: ['"Noto Naskh Arabic"', "serif"],
        arabicSans: ['"IBM Plex Sans Arabic"', "sans-serif"],
      },
      fontSize: {
        "display-mobile": ["2.25rem", { lineHeight: "1.15", fontWeight: "600" }],
        "display-desktop": ["3rem", { lineHeight: "1.15", fontWeight: "600" }],
        "h1-mobile": ["1.875rem", { lineHeight: "1.15", fontWeight: "600" }],
        "h1-desktop": ["2.5rem", { lineHeight: "1.15", fontWeight: "600" }],
        "h2-mobile": ["1.5rem", { lineHeight: "1.15", fontWeight: "600" }],
        "h2-desktop": ["2rem", { lineHeight: "1.15", fontWeight: "600" }],
        "h3-mobile": ["1.25rem", { lineHeight: "1.2", fontWeight: "600" }],
        "h3-desktop": ["1.5rem", { lineHeight: "1.2", fontWeight: "600" }],
        "h4-mobile": ["1.125rem", { lineHeight: "1.25", fontWeight: "600" }],
        "h4-desktop": ["1.25rem", { lineHeight: "1.25", fontWeight: "600" }],
        "body-l": ["1.0625rem", { lineHeight: "1.5" }],
        "body-m": ["0.9375rem", { lineHeight: "1.5" }],
        "body-s": ["0.8125rem", { lineHeight: "1.5" }],
        caption: ["0.75rem", { lineHeight: "1.4" }],
        button: ["0.9375rem", { lineHeight: "1", fontWeight: "600" }],
        label: ["0.75rem", { lineHeight: "1.2", letterSpacing: "0.08em", fontWeight: "600" }],
      },
      borderRadius: {
        input: "8px",
        card: "16px",
        sheet: "24px",
        blob: "32px 12px 32px 12px",
        "blob-soft": "32px 32px 12px 32px",
        pill: "9999px",
      },
      boxShadow: {
        "cocoa-sm": "0 2px 8px rgba(51, 31, 18, 0.08)",
        "cocoa-md": "0 8px 24px rgba(51, 31, 18, 0.12)",
        "cocoa-lg": "0 16px 48px rgba(51, 31, 18, 0.16)",
      },
      transitionDuration: {
        fast: "120ms",
        base: "220ms",
        slow: "360ms",
      },
      transitionTimingFunction: {
        tomo: "cubic-bezier(0.22, 0.61, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;

/**
 * Design tokens ported 1:1 from webvanta2.html, mapped to CSS variables
 * so light and dark themes share one aesthetic (editorial paper, indigo accent).
 */
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx}"],
  safelist: ["visual-1", "visual-2", "visual-3", "visual-4"],
  theme: {
    extend: {
      colors: {
        paper: "rgb(var(--paper) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        "line-strong": "rgb(var(--line-strong) / <alpha-value>)",
        surface: {
          DEFAULT: "rgb(var(--surface) / <alpha-value>)",
          hover: "rgb(var(--surface-hover) / <alpha-value>)",
        },
        brand: { DEFAULT: "rgb(var(--brand) / <alpha-value>)", soft: "rgb(var(--brand-soft) / <alpha-value>)" },
        logo: "rgb(var(--logo) / <alpha-value>)",
      },
      fontFamily: {
        display: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
      },
      borderRadius: { soft: "10px", card: "18px", panel: "28px" },
      boxShadow: {
        lift: "0 18px 36px -24px rgb(var(--shadow) / 0.22)",
        "lift-lg": "0 22px 42px -26px rgb(var(--shadow) / 0.25)",
        panel: "0 16px 36px -28px rgb(var(--shadow) / 0.25)",
        mock: "0 12px 24px -14px rgb(var(--shadow) / 0.16)",
      },
      transitionTimingFunction: { out: "cubic-bezier(0.22, 1, 0.36, 1)" },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        "marquee-rev": { from: { transform: "translateX(-50%)" }, to: { transform: "translateX(0)" } },
        pulse: { "0%,100%": { opacity: "1", transform: "scale(1)" }, "50%": { opacity: "0.45", transform: "scale(1.3)" } },
        fuel: { from: { width: "0%" }, to: { width: "100%" } },
        blink: { "50%": { opacity: "0" } },
        "fade-up": { from: { opacity: "0", transform: "translateY(8px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        shimmer: {
          from: { backgroundPosition: "200% 0" },
          to: { backgroundPosition: "-200% 0" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        "marquee-rev": "marquee-rev 28s linear infinite",
        pulse: "pulse 2s infinite",
        fuel: "fuel 2.4s cubic-bezier(0.22,1,0.36,1) 0.4s both",
        blink: "blink 1s steps(1) infinite",
        "fade-up": "fade-up 0.4s cubic-bezier(0.22,1,0.36,1)",
        shimmer: "shimmer 1.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

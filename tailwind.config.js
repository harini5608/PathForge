/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Semantic tokens resolve to CSS variables (see src/index.css) so the
        // entire app re-themes automatically when the .dark class toggles —
        // no per-component dark: overrides needed for canvas/surface/ink/line.
        canvas: "rgb(var(--c-canvas) / <alpha-value>)",
        surface: "rgb(var(--c-surface) / <alpha-value>)",
        line: "rgb(var(--c-line) / <alpha-value>)",
        ink: {
          DEFAULT: "rgb(var(--c-ink) / <alpha-value>)",
          soft: "rgb(var(--c-ink-soft) / <alpha-value>)",
          muted: "rgb(var(--c-ink-muted) / <alpha-value>)",
          faint: "rgb(var(--c-ink-faint) / <alpha-value>)",
        },
        brand: {
          50: "#FDE9F3",
          100: "#FBCCE3",
          300: "#F16BAF",
          500: "#E1017A",
          600: "#B90163",
          700: "#8C014C",
        },
        amp: {
          50: "#EFEBFF",
          200: "#C6B8FF",
          400: "#8E75FA",
          500: "#5B3DF6",
          600: "#4527D6",
          700: "#331EA3",
        },
        xp: {
          400: "#F7B733",
          500: "#F59E0B",
        },
        good: "#0EA968",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(20,20,43,0.04), 0 8px 24px -12px rgba(20,20,43,0.10)",
        pop: "0 12px 32px -8px rgba(91,61,246,0.25)",
        brandGlow: "0 12px 32px -10px rgba(225,1,122,0.35)",
      },
      backgroundImage: {
        "amp-gradient": "linear-gradient(115deg, #E1017A 0%, #B4189E 32%, #5B3DF6 100%)",
        "amp-gradient-soft": "linear-gradient(115deg, #FDE9F3 0%, #EFEBFF 100%)",
        "grid-fade": "radial-gradient(circle at 1px 1px, #E7E7F2 1px, transparent 0)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        pulseGlow: {
          "0%,100%": { opacity: 1 },
          "50%": { opacity: 0.6 },
        },
        dash: {
          to: { strokeDashoffset: 0 },
        },
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        pulseGlow: "pulseGlow 2.4s ease-in-out infinite",
        dash: "dash 1.6s ease-out forwards",
      },
    },
  },
  plugins: [],
};

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#070809",
          900: "#0a0c0d",
          800: "#101314",
          700: "#161a1c",
          600: "#1f2326",
        },
        emerald: {
          glow: "#34f5a8",
          soft: "#7df5c0",
          deep: "#0d8f5b",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      animation: {
        "float-slow": "floatSlow 14s ease-in-out infinite",
        "float-slower": "floatSlow 22s ease-in-out infinite",
        "pulse-soft": "pulseSoft 4s ease-in-out infinite",
        "shine": "shine 3s linear infinite",
        "wave": "wave 1.4s ease-in-out infinite",
        "dash": "dash 3s linear infinite",
        "scroll-x": "scrollX 30s linear infinite",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(40px,-30px,0) scale(1.08)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.45" },
          "50%": { opacity: "0.85" },
        },
        shine: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        wave: {
          "0%, 100%": { transform: "scaleY(0.3)" },
          "50%": { transform: "scaleY(1)" },
        },
        dash: {
          to: { strokeDashoffset: "-40" },
        },
        scrollX: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, transparent, rgba(0,0,0,1) 80%)",
        "radial-glow":
          "radial-gradient(circle at center, rgba(52,245,168,0.18), transparent 60%)",
      },
      boxShadow: {
        glass:
          "inset 0 1px 0 0 rgba(255,255,255,0.06), 0 30px 60px -20px rgba(0,0,0,0.6)",
        glow: "0 0 40px -10px rgba(52,245,168,0.45)",
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F6F2EB",
        ink: "#151515",
        violet: {
          DEFAULT: "#7C3AED",
          soft: "#EDE4FF",
        },
        coral: {
          DEFAULT: "#FF6B6B",
          soft: "#FFE3E3",
        },
        lime: {
          DEFAULT: "#C7F464",
          soft: "#F1FCD9",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        pixel: ["var(--font-pixel)", "monospace"],
      },
      boxShadow: {
        paper: "0 1px 1px rgba(21,21,21,0.04), 0 8px 16px -6px rgba(21,21,21,0.18), 0 24px 40px -20px rgba(21,21,21,0.22)",
        "paper-lg": "0 2px 2px rgba(21,21,21,0.05), 0 20px 40px -12px rgba(21,21,21,0.28), 0 40px 80px -30px rgba(21,21,21,0.3)",
        glass: "0 8px 32px rgba(21,21,21,0.12), inset 0 1px 0 rgba(255,255,255,0.4)",
      },
      backgroundImage: {
        "halftone": "radial-gradient(circle, rgba(21,21,21,0.14) 1px, transparent 1.4px)",
        "grain": "url('/textures/grain.svg')",
      },
      backgroundSize: {
        halftone: "6px 6px",
      },
      keyframes: {
        "pixel-dissolve": {
          "0%": { opacity: "0", filter: "blur(0px)" },
          "100%": { opacity: "1", filter: "blur(0px)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-14px) rotate(2deg)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px) translateX(0px)" },
          "50%": { transform: "translateY(-20px) translateX(10px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float-slow 10s ease-in-out infinite",
        marquee: "marquee 30s linear infinite",
        "spin-slow": "spin-slow 18s linear infinite",
      },
      borderRadius: {
        note: "2px 14px 2px 14px",
      },
    },
  },
  plugins: [],
};

export default config;

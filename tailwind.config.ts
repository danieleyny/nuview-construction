import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        graphite: {
          950: "#070809",
          900: "#0B0C0E",
          800: "#111316",
          700: "#17191D",
          600: "#1E2127",
          500: "#272A31",
          400: "#3A3E46",
        },
        bone: {
          50: "#FBF8F1",
          100: "#F2EEE3",
          200: "#E3DECF",
          300: "#BCB7A5",
          400: "#7E7C74",
          500: "#5A5954",
        },
        volt: {
          50: "#F1FFC7",
          100: "#E5FF8E",
          200: "#D9FF5C",
          300: "#D4FF3A",
          400: "#BCE824",
          500: "#9BC71A",
          600: "#7AA012",
        },
        signal: {
          red: "#FF4A3D",
          amber: "#FFB535",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.05em",
        tighter: "-0.035em",
      },
      animation: {
        "marquee": "marquee 50s linear infinite",
        "pulse-volt": "pulseVolt 2s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        pulseVolt: {
          "0%, 100%": { opacity: "1", boxShadow: "0 0 0 0 rgba(212,255,58,0.5)" },
          "50%": { opacity: "0.8", boxShadow: "0 0 0 12px rgba(212,255,58,0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-12px) rotate(2deg)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;

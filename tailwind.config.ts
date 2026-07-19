import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        short: { raw: "(min-width: 768px) and (max-height: 660px)" },
      },
      colors: {
        // Matchday programme — besan & flame on paper
        paper: "#FAF4E8",
        parchment: "#F3EAD5",
        besan: "#EDA612",
        turmeric: "#D98E0B",
        flame: "#E8501E",
        chilli: "#C23B14",
        ink: "#1C1710",
        cocoa: "#4A3F33",
        leaf: "#175943",
        cream: "#FFFDF7",
      },
      fontFamily: {
        anton: ["var(--font-anton)", "Impact", "sans-serif"],
        fraunces: ["var(--font-fraunces)", "Georgia", "serif"],
        archivo: ["var(--font-archivo)", "system-ui", "sans-serif"],
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "marquee-rev": {
          from: { transform: "translateX(-50%)" },
          to: { transform: "translateX(0)" },
        },
        wobble: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        "pop-in": {
          from: { transform: "scale(0.6) rotate(-12deg)", opacity: "0" },
          to: { transform: "scale(1) rotate(-6deg)", opacity: "1" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        "marquee-rev": "marquee-rev 32s linear infinite",
        wobble: "wobble 5s ease-in-out infinite",
        "pop-in": "pop-in 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) both",
      },
      boxShadow: {
        poster: "8px 8px 0 0 #1C1710",
        "poster-sm": "4px 4px 0 0 #1C1710",
        "poster-flame": "8px 8px 0 0 #E8501E",
        "poster-besan": "6px 6px 0 0 #EDA612",
      },
    },
  },
  plugins: [],
};

export default config;

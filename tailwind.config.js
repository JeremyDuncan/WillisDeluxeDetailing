/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#070b10",
        surface: "#0e151d",
        elevated: "#141d28",
        accent: {
          DEFAULT: "#38bdf8",
          deep: "#0284c7",
          glow: "#7dd3fc",
        },
        chrome: "#c3cedb",
      },
      fontFamily: {
        display: ['"Outfit Variable"', "system-ui", "sans-serif"],
        sans: ['"Inter Variable"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(56,189,248,0.45)",
        lift: "0 24px 60px -24px rgba(0,0,0,0.85)",
      },
      backgroundImage: {
        mesh: "radial-gradient(60% 50% at 15% 0%, rgba(56,189,248,0.16) 0%, transparent 60%), radial-gradient(50% 40% at 90% 10%, rgba(2,132,199,0.14) 0%, transparent 65%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        sheen: {
          "0%": { transform: "translateX(-130%)" },
          "100%": { transform: "translateX(130%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22,1,0.36,1) forwards",
        sheen: "sheen 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

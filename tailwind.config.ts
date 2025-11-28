import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "rich-black": "#050505",
        "navy-black": "#0B0C10",
        "gold-light": "#F3E5AB",
        "gold-main": "#C5A059",
        "gold-dark": "#8A6E2F",
      },
      fontFamily: {
        cinzel: ["var(--font-cinzel)"],
        mincho: ["var(--font-mincho)"],
        sans: ["var(--font-noto)"],
      },
      backgroundImage: {
        "gradient-gold":
          "linear-gradient(to right, #8A6E2F, #C5A059, #F3E5AB, #C5A059)",
      },
      animation: {
        shine: "shine 5s linear infinite",
      },
      keyframes: {
        shine: {
          "0%": { backgroundPosition: "200% center" },
          "100%": { backgroundPosition: "-200% center" },
        },
      },
    },
  },
  plugins: [],
};

export default config;

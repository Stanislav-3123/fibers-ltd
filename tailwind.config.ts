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
        secondary: "#c7c7c7",
        accent: "#ff4c7c",
      },
      animation: {
        bounce: "customBounce 1.7s infinite ease",
      },
      keyframes: {
        customBounce: {
          "0%": { transform: "none" },
          "50%": { transform: "translateY(-7px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;

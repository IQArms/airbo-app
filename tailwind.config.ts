import type { Config } from "tailwindcss";
import tailwindAnimate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#12252a",
        mist: "#f4f8f6",
        sage: "#d8ebe1",
        mint: "#9ad8b7",
        coral: "#ed826c",
        sun: "#f5c96b",
      },
      boxShadow: { soft: "0 18px 50px rgba(18, 37, 42, .08)" },
      borderRadius: { "4xl": "2rem" },
    },
  },
  plugins: [tailwindAnimate],
};

export default config;

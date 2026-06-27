import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // 'sans' is now your primary font stack (Lufga)
        sans: ["var(--font-lufga)", "ui-sans-serif", "system-ui", "sans-serif"],
        // 'geist' is available if you want to use it specifically
        geist: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      // Optional: Add specific letter spacing or weights to match tech-brutalist style
      letterSpacing: {
        tighter: "-0.05em",
        widest: "0.4em",
      },
    },
  },
  plugins: [],
};

export default config;
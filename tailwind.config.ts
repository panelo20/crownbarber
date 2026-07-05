import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        espresso: {
          DEFAULT: "#1A1512",
          light: "#2B2320",
          surface: "#3A302A",
        },
        rose: {
          dusty: "#C9A79C",
          deep: "#B08D82",
        },
        cream: {
          DEFAULT: "#F5EFEC",
        },
        neutral: {
          custom: "#8A7F78",
        },
        success: {
          custom: "#6FA37A",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;

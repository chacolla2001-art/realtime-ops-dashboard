import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: { extend: {
      colors: {
        brand: {
          50: "#fbf7ee",
          100: "#f6eddb",
          200: "#ecdcb7",
          300: "#e0c587",
          400: "#d3ad56",
          500: "#c8992d",
          600: "#C08A0E",
          700: "#a3760f",
          800: "#86620f",
          900: "#6a4f10",
          950: "#4c3911",
        },
      },
    } },
  plugins: [],
};

export default config;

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
        "primary-container": "#fbc02d",
        "primary-fixed-dim": "#f8bd2a",
        "on-primary-container": "#6c5000",
        "on-primary-fixed": "#261a00",
        primary: "#795900",
        secondary: "#5e5e5e",
        "on-surface": "#1a1c1c",
        "surface-container-low": "#f3f3f4",
        "surface-container": "#eeeeee",
        "outline-variant": "#d3c5ad",
        background: "#f9f9f9",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      spacing: {
        xs: "4px",
        sm: "12px",
        md: "24px",
        lg: "48px",
        xl: "80px",
        base: "8px",
      },
      maxWidth: {
        container: "1200px",
      },
    },
  },
  plugins: [],
};
export default config;

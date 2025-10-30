import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#7920df",
        "background-light": "#f7f6f8",
        "background-dark": "#181121",
        // WCAG AA compliant colors (4.5:1 contrast on dark bg)
        "success": "#1aff8f",  // Was #0bda73 (too low contrast)
        "warning": "#ff9062",  // Was #fa6c38 (too low contrast)
        "error": "#ff6b6b",
      },
      fontFamily: {
        display: ["Inter", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.5rem",
        lg: "1rem",
        xl: "1.5rem",
        full: "9999px",
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};

export default config;

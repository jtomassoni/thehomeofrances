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
        primary: {
          DEFAULT: "#8B4513", // Warm brown
          light: "#A0522D",
          dark: "#654321",
        },
        accent: {
          DEFAULT: "#D2691E", // Warm orange-brown
          light: "#F4A460",
        },
        background: {
          DEFAULT: "#FAF5F0", // Soft beige
          light: "#FFFEFB",
        },
        foreground: {
          DEFAULT: "#2C2416", // Dark brown text
          light: "#5C4A3A",
        },
      },
      fontSize: {
        base: "18px", // Larger base for readability
        lg: "20px",
        xl: "24px",
        "2xl": "28px",
        "3xl": "32px",
        "4xl": "40px",
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;


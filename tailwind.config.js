/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#1F7A4A", dark: "#14542F", light: "#9FD8B4" },
        ink: "#14241B",
        muted: "#46584D",
        mint: { DEFAULT: "#EAF5EE", deep: "#D5EDDE" },
        line: "#CFE2D6",
      },
      fontFamily: {
        sans: ["Manrope", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
}

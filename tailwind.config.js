/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: "#34d399",
          DEFAULT: "#10b981",
          dark: "#059669",
        },
        secondary: {
          light: "#fdba74",
          DEFAULT: "#fb923c",
          dark: "#f97316",
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

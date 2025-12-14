/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#ff8901",
        secondary: "#fb923c",
        dark: "#1a1a1a",
        // New Theme Colors
        cream: "#F9F7F2",
        brown: "#3A3430",
        beige: "#EADCC4"
      },
      fontFamily: {
        // This makes 'font-serif' use Playfair Display
        serif: ['"Playfair Display"', 'serif'],
        // This makes 'font-sans' use Lato
        sans: ['"Lato"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
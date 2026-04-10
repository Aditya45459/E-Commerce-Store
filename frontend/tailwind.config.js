/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#78350f", // Deep Espresso
          hover: "#92400e",
        },
        beige: "#fafaf9",      // Main Background
        cream: "#f5f5f4",      // Card/Navbar Backgrounds
        accent: "#d97706",     // Warm Amber
        darkBrown: "#451a03",  // For headings and text
      },
    },
  },
  plugins: [],
};
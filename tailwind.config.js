/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        theme: {
          green: '#04342a',       // Deep emerald background
          greenLight: '#07483b',  // Slightly lighter green for hover/borders
          gold: '#dfac1b',        // The banner/button yellow
          goldHover: '#c49615',   // Darker yellow for button hover
          text: '#ffffff',
          muted: '#a3b8b4'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      }
    },
  },
  plugins: [],
}
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#8B0000', // Dark Red
          light: '#A52A2A',
          dark: '#5F0000',
        },
        secondary: {
          DEFAULT: '#D4AF37', // Gold
          light: '#FFD700',
          dark: '#B8860B',
        },
        dark: {
          DEFAULT: '#121212',
          lighter: '#1E1E1E',
          card: '#242424',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

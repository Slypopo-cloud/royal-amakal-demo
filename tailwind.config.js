/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#075B35',
          dark: '#054729',
          light: '#0a7544',
          subtle: '#eaf4ee',
        },
        yellow: {
          brand: '#FFD500',
          hover: '#e6c000',
        }
      }
    },
  },
  plugins: [],
}
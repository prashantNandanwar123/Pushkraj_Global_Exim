/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: { 950: '#0a1928', 900: '#10243a', 800: '#173f63', 700: '#20547d' },
        gold: { 300: '#e6ce9d', 400: '#d8b875', 500: '#c9a45c', 600: '#ae8846' },
        mist: '#f4f6f8'
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Manrope', 'sans-serif']
      },
      boxShadow: {
        soft: '0 18px 55px rgba(16, 36, 58, 0.10)'
      }
    }
  },
  plugins: [],
}

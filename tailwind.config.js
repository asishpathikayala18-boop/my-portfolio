/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#f4ecd8',
        ivory: '#faf5eb',
        pearl: '#e8e0d5',
        forest: '#228B22',
        burgundy: '#800020',
        navy: '#000080',
        gold: '#FFD700',
        charcoal: '#36454F',
        elegantBrown: '#5C4033',
        premiumBlack: '#1C1C1C',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'book': '10px 10px 30px rgba(0, 0, 0, 0.3)',
        'page': '2px 0 5px rgba(0, 0, 0, 0.1)',
      }
    },
  },
  plugins: [],
}

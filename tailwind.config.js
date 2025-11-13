/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        blooket: {
          primary: '#5B8DEF',
          secondary: '#FFD700',
          accent: '#FF6B6B',
          dark: '#2C3E50',
          light: '#ECF0F1',
        },
        rarity: {
          common: '#9E9E9E',
          uncommon: '#4CAF50',
          rare: '#2196F3',
          epic: '#9C27B0',
          legendary: '#FF9800',
          chroma: '#00BCD4',
          mythic: '#F44336',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}


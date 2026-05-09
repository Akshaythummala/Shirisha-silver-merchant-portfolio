/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#C9A84C',
          light: '#E8C96A',
          dark: '#A07830',
          muted: 'rgba(201,168,76,0.15)',
        },
        'rose-gold': '#B76E79',
        cream: {
          DEFAULT: '#F5ECD7',
          muted: '#D4C4A8',
        },
        black: {
          deep: '#080605',
          mid: '#0F0D0A',
          card: '#130F0B',
        },
      },
      fontFamily: {
        heading: ['"Cormorant Garamond"', 'serif'],
        body: ['Jost', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #C9A84C 0%, #E8C96A 50%, #C9A84C 100%)',
        'gold-radial': 'radial-gradient(ellipse at center, rgba(201,168,76,0.15) 0%, transparent 70%)',
      },
    },
  },
  plugins: [],
};

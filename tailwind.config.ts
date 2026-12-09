import type { Config } from 'tailwindcss'

export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Paleta temática da jornada
        parchment: {
          50:  '#fdf8f0',
          100: '#faefd8',
          200: '#f4ddb0',
          300: '#ecc67f',
          400: '#e2a94d',
          500: '#d9902a',
          600: '#c27420',
          700: '#a15a1c',
          800: '#83481e',
          900: '#6b3c1b',
        },
        mystic: {
          50:  '#f0f4ff',
          100: '#dde6ff',
          200: '#c2d1ff',
          300: '#9ab2ff',
          400: '#7088fc',
          500: '#4f63f7',
          600: '#3a44ec',
          700: '#3035d1',
          800: '#2b2fa8',
          900: '#292e85',
        },
        forest: {
          50:  '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },
      },
      fontFamily: {
        display: ['"Cinzel"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      backgroundImage: {
        'map-texture': "url('/assets/map-bg.svg')",
      },
    },
  },
  plugins: [],
} satisfies Config

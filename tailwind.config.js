/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        amharic: ['Noto Sans Ethiopic', 'system-ui', 'sans-serif'],
      },
      colors: {
        bank: {
          50: '#f0f7f4',
          100: '#dceee5',
          200: '#bcddcf',
          300: '#8ec4ac',
          400: '#5aa683',
          500: '#388866',
          600: '#236d50',
          700: '#1a5640',
          800: '#164534',
          900: '#123a2c',
          950: '#082017',
        },
        gold: {
          50: '#fbf8f0',
          100: '#f5ebd0',
          200: '#ecd6a0',
          300: '#dcbb6a',
          400: '#c89a3a',
          500: '#b07d22',
          600: '#93631c',
          700: '#744c1c',
          800: '#5f3d1b',
          900: '#50331a',
          950: '#2e1b0c',
        },
        ink: {
          50: '#f6f7f9',
          100: '#eceef2',
          200: '#d5d9e2',
          300: '#b0b8c9',
          400: '#8691ab',
          500: '#677391',
          600: '#525d7a',
          700: '#434c64',
          800: '#3a4155',
          900: '#343949',
          950: '#22252f',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'slide-in': 'slideIn 0.4s ease-out forwards',
        'count-up': 'countUp 0.1s ease-out forwards',
        'marquee': 'marquee 30s linear infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        countUp: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};

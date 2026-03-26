/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#faf6f1',
          100: '#f3ebe0',
          200: '#e6d5bf',
          300: '#d4b990',
          400: '#c4a474',
          500: '#AB8A62',
          600: '#96764f',
          700: '#7d6142',
          800: '#674f38',
          900: '#554131',
          950: '#2e2118',
        },
        accent: {
          50:  '#fdf8f3',
          100: '#f9ede0',
          200: '#f2d9be',
          300: '#e9bf93',
          400: '#dfa566',
          500: '#d4884a',
          600: '#c5723b',
          700: '#a45932',
          800: '#84482d',
          900: '#6c3c27',
          950: '#3a1d12',
        },
        surface: {
          50:  '#faf9f7',
          100: '#f3f1ed',
          200: '#e6e2db',
          300: '#d4cec3',
          400: '#b3aa9b',
          500: '#9a8f7e',
          600: '#7d7163',
          700: '#5c5347',
          800: '#3d3730',
          900: '#1e1b17',
          950: '#110D09',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'Times New Roman', 'serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(17, 13, 9, 0.12)',
        'glass-sm': '0 4px 16px 0 rgba(17, 13, 9, 0.08)',
        'glow': '0 0 20px rgba(171, 138, 98, 0.25)',
        'glow-accent': '0 0 20px rgba(212, 136, 74, 0.25)',
        'luxury': '0 20px 60px rgba(17, 13, 9, 0.15)',
      },
      backdropBlur: {
        'glass': '16px',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}

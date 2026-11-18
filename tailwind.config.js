/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        romania: {
          blue: '#002B7F',
          yellow: '#FCD116',
          red: '#CE1126',
        },
        ink: {
          50: '#f7f8fa', 100: '#eef0f4', 200: '#d8dde6', 300: '#b6bfcd',
          400: '#8893a8', 500: '#647088', 600: '#4b556c', 700: '#3b4457',
          800: '#272d3c', 900: '#161b27', 950: '#0c1019',
        },
        gold: {
          50: '#fffbeb', 100: '#fef3c7', 200: '#fde68a', 300: '#fcd34d',
          400: '#fbbf24', 500: '#f59e0b', 600: '#d97706', 700: '#b45309',
          800: '#92400e', 900: '#78350f', 950: '#451a03',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { tightish: '-0.015em', tighter2: '-0.03em' },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.16,1,0.3,1) both',
        'fade-in': 'fade-in 0.6s ease-out both',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'pulse-slow': 'pulse-slow 4s ease-in-out infinite',
        'aurora': 'aurora 18s ease infinite',
        'draw': 'draw 1.2s ease-out forwards',
        'pop': 'pop 0.4s cubic-bezier(0.16,1,0.3,1) both',
      },
      keyframes: {
        'fade-up': { '0%': { opacity: '0', transform: 'translateY(24px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        'fade-in': { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        'pulse-slow': { '0%,100%': { opacity: '0.4' }, '50%': { opacity: '0.7' } },
        aurora: {
          '0%,100%': { transform: 'translate(0,0) scale(1)' },
          '33%': { transform: 'translate(3%, -3%) scale(1.05)' },
          '66%': { transform: 'translate(-2%, 2%) scale(0.97)' },
        },
        draw: { '0%': { strokeDashoffset: '1000' }, '100%': { strokeDashoffset: '0' } },
        pop: { '0%': { opacity: '0', transform: 'scale(0.85)' }, '100%': { opacity: '1', transform: 'scale(1)' } },
      },
      boxShadow: {
        'soft': '0 2px 8px -2px rgba(15,23,42,0.06), 0 8px 24px -8px rgba(15,23,42,0.10)',
        'lift': '0 12px 40px -12px rgba(15,23,42,0.18)',
        'glow': '0 0 40px -8px rgba(252,209,22,0.5)',
      },
    },
  },
  plugins: [],
};

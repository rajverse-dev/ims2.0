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
        brand: {
          deep: '#000428',
          indigo: '#004e92',
          neon: '#00f2fe',
          accent: '#4facfe',
          surface: '#0f172a',
        },
        background: {
          dark: '#020617', // Slate 950
          card: 'rgba(15, 23, 42, 0.7)',
        },
        primary: {
          50: '#f0f4ff',
          100: '#d9e2ff',
          200: '#b8c7ff',
          300: '#8ca1ff',
          400: '#5c72ff',
          500: '#3d4aff',
          600: '#2a31d9',
          700: '#2126b3',
          800: '#1a1f8c',
          900: '#141866',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '20px',
        '3xl': '24px',
        '4xl': '32px',
      },
      boxShadow: {
        'glow': '0 0 15px -3px rgba(0, 242, 254, 0.3)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'premium': '0 10px 40px -10px rgba(0, 0, 0, 0.5)',
      },
      animation: {
        'shimmer': 'shimmer 2s infinite',
        'pulse-glow': 'pulse-glow 2s infinite',
        'slide-up': 'slide-up 0.5s ease-out',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1', filter: 'drop-shadow(0 0 10px #00f2fe)' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}


/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1a1a4e',
          light: '#2d2d7a',
          dark: '#0f0f2e',
        },
        accent: {
          DEFAULT: '#f0c040',
          light: '#f5d060',
          dark: '#d4a020',
        },
        language: {
          en: '#4a9eff',
          ja: '#ff8fa3',
          ko: '#40e0b0',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        sans: ['Noto Sans SC', 'Noto Sans JP', 'Noto Sans KR', 'sans-serif'],
      },
      animation: {
        'gradient': 'gradient 8s ease infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(240, 192, 64, 0.5)' },
          '100%': { boxShadow: '0 0 20px rgba(240, 192, 64, 0.8)' },
        },
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        stayaway: {
          bg: '#07030f',
          purple: '#8b5cf6',
          glow: '#c4b5fd',
          card: 'rgba(15, 12, 30, 0.72)',
        },
      },
      boxShadow: {
        glow: '0 0 40px rgba(139, 92, 246, 0.25)',
      },
      fontFamily: {
        display: ['Sora', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

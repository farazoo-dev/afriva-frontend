/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        afriva: '#8bc541',
        ink: '#171717',
        muted: '#929292',
      },
      boxShadow: {
        card: '0 18px 50px rgba(0, 0, 0, 0.08)',
        button: '0 5px 12px rgba(139, 197, 65, 0.28)',
      },
    },
  },
  plugins: [],
}

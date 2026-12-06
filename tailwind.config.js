/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      colors: {
        royal: {
          950: '#091E5E',
          900: '#0D2980',
          800: '#1338A8',
          700: '#1B46C8',
        },
        tomato: {
          400: '#FF6352',
          500: '#FF4331',
          600: '#E22E1D',
        },
      },
    },
  },
  plugins: [],
};

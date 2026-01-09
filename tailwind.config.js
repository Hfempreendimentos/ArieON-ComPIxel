/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
      },
      colors: {
        'primary-purple': '#701fc6',
        'secondary-purple': '#5a1a9f',
      }
    },
  },
  plugins: [],
};

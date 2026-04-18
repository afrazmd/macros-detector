/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#f5f0e8',
        surface: '#ede8dc',
        border: '#d6ccb8',
        accent: '#c8692a',
        'accent-soft': '#e8a96a',
        'text-primary': '#1e1a14',
        'text-muted': '#8a7d6b',
        'tag-bg': '#e2dace',
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['DM Serif Display', 'serif'],
      },
    },
  },
  plugins: [],
};

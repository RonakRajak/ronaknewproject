module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0ea5e9', // sky-500
          dark: '#0284c7',    // sky-600
          light: '#bae6fd'    // sky-200
        },
        secondary: '#10b981' // emerald-500
      }
    }
  },
  plugins: []
};
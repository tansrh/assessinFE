module.exports = {
  darkMode: "class",
  theme: {
    extend: {},
  },
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
  ],
  plugins: [
    function ({ addComponents }) {
      addComponents({
        '.btn-primary': {
          '@apply bg-blue-600 text-white rounded px-4 py-2 font-semibold hover:bg-blue-700 transition': {},
        },
        '.input-primary': {
          '@apply border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500': {},
        },
      });
    },
  ],
};

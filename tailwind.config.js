/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./guides/*.html"],
  theme: {
    extend: {
      fontFamily: {
        satoshi: ["Satoshi Variable", "sans-serif"],
        nyghtserif: ["Nyghtserif", "serif"]
      }
    }
  },
  plugins: []
};

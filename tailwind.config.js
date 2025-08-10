/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
        colors: {
          "dr-mode": "#1F0806",
          "li-mode": "#ffffff",
        },
    },
  },

  plugins: [],
};

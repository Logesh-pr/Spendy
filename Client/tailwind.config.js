/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./App.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        /* common colors */

        accent: "#4A35F0",
        highlighter: "#D4F55A",

        /* light mode colors*/
        light_background: "#F5F2EC",
        light_text: "#17181C",

        /* light mode colors*/
        dark_background: "#0F0F13",
        dark_text: "#F3F1EC",
      },
    },
  },
  plugins: [],
};

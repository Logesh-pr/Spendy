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
      fontFamily: {
        // Bricolage Grotesque
        "bricolage-medium": ["Bricolage-Medium"],
        "bricolage-bold": ["Bricolage-Bold"],
        "bricolage-extrabold": ["Bricolage-ExtraBold"],

        // DM Sans
        "dm-regular": ["DMSans-Regular"],
        "dm-medium": ["DMSans-Medium"],
        "dm-semibold": ["DMSans-SemiBold"],
        "dm-bold": ["DMSans-Bold"],

        // Geist Mono
        "mono-regular": ["GeistMono-Regular"],
        "mono-medium": ["GeistMono-Medium"],
        "mono-semibold": ["GeistMono-SemiBold"],

        // Plus Jakarta Sans
        "jakarta-regular": ["Jakarta-Regular"],
        "jakarta-medium": ["Jakarta-Medium"],
        "jakarta-semibold": ["Jakarta-SemiBold"],
        "jakarta-bold": ["Jakarta-Bold"],
        "jakarta-extrabold": ["Jakarta-ExtraBold"],
      },

      colors: {
        /* common colors */

        accent: "#4A35F0",
        highlighter: "#D4F55A",

        /* light mode colors*/
        light_background: "#F5F2EC",
        light_text: "#17181C",
        light_muted_text: "#7B7D86",
        light_border: "#E6E1D6",

        /* light mode colors*/
        dark_background: "#0F0F13",
        dark_text: "#F3F1EC",
      },
    },
  },
  plugins: [],
};

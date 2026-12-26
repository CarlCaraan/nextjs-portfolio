/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        grayDark: "#101010",
        grayLight: "#333333",
        grayLighter: "#515151",
        grayLightest: "#cccccc",
        violet: "#805fc2",
        panel: "#f6eee3",
        dusk: "#221c33",
        // Violet for text and icons. Set per theme in globals.css for contrast.
        accent: "rgb(var(--accent) / <alpha-value>)",
      },
    },
    // All Fonts
    fontFamily: {
      sans: ["Graphik Regular", "sans-serif"],
      sansSB: ["Graphik Semibold", "sans-serif"],
      sansB: ["Graphik Bold", "sans-serif"],
      serif: ["Amiri", "serif"],
    },
  },
  plugins: [],
};

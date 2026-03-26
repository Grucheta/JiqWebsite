/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Summer floral palette — Thailand beach vibes
        gold: {
          50: "#fdf8ef",
          100: "#faefd9",
          200: "#f4ddb2",
          300: "#edc581",
          400: "#e5a84e",
          500: "#de9029",
          600: "#cf7820",
          700: "#ac5c1c",
          800: "#8a4a1e",
          900: "#713e1b",
        },
        rose: {
          50: "#fff1f2",
          100: "#ffe4e6",
          200: "#fecdd3",
          300: "#fda4af",
          400: "#fb7185",
          500: "#f43f5e",
          600: "#e11d48",
        },
        sage: {
          50: "#f6f7f4",
          100: "#e8ebe3",
          200: "#d4d9ca",
          300: "#b5bfa6",
          400: "#95a381",
          500: "#788a64",
          600: "#5e6e4e",
        },
        ocean: {
          50: "#f0fdfa",
          100: "#ccfbf1",
          200: "#99f6e4",
          300: "#5eead4",
          400: "#2dd4bf",
          500: "#14b8a6",
          600: "#0d9488",
        },
        sand: {
          50: "#fefce8",
          100: "#fef9c3",
          200: "#fef08a",
          300: "#fde047",
          400: "#facc15",
          500: "#eab308",
          600: "#ca8a04",
        },
        cream: "#faf7f2",
        charcoal: "#2d2d2d",
      },
      fontFamily: {
        serif: ["Poster Bodoni BT", "Georgia", "Cambria", "Times New Roman", "serif"],
        sans: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};

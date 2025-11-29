// tailwind.config.js
import flowbite from "flowbite-react/tailwind";

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./resources/views/**/*.blade.php",
    "./resources/js/**/*.{js,jsx,ts,tsx}",
    "./node_modules/flowbite-react/dist/esm/**/*.js",
    "./node_modules/flowbite/**/*.js",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2383F4",
        "semakmur-green": "#42D0A3",
        "semakmur-blue": "#2383F4",
      },
      container: {
        center: true,
        padding: "1.5rem",
      },
    },
  },
  plugins: [flowbite()],
};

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
        primary: "#2563EB",
      },
      container: {
        center: true,
        padding: "1.5rem",
      },
    },
  },
  plugins: [flowbite()],
};

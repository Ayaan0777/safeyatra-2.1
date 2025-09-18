// packages/web-dashboard/tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Scan all jsx/tsx files in src
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
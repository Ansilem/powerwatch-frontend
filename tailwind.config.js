/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Note the 'x' in jsx/tsx
  ],
  theme: {
    extend: {
      colors: {
        brand: "#f59e0b",
      },
    },
  },
  plugins: [],
}
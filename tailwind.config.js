/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      height: {
        '90': '90%',
        'home': '200vh'
      },
      colors: {
        'custom': '#f0eded'
      }
    },
  },
  plugins: [],
}

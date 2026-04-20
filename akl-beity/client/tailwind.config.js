/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#e67e22', // لون برتقالي للأكل
        secondary: '#2ecc71', // لون أخضر للسلطات
      }
    },
  },
  plugins: [],
}
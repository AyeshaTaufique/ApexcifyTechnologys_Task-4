/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Poppins', 'system-ui', 'sans-serif'],
      },
      colors: {
        'brand-blue': '#2563EB',
        'brand-purple': '#7C3AED',
        'brand-green': '#10B981',
        'brand-bg': '#F8FAFC',
        'brand-dark': '#1E293B',
      },
    },
  },
  plugins: [],
}
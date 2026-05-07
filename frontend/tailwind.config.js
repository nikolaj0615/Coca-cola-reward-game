/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#CC0000',
        'primary-hover': '#AA0000',
        background: '#FFFFFF',
        surface: '#F9F9F9',
        border: '#E5E7EB',
        text: '#111827',
        'text-muted': '#6B7280',
      },
    },
  },
  plugins: [],
}
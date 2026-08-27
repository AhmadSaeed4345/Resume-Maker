/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      boxShadow: {
        'purple-glow': '0 0 15px rgba(168, 85, 247, 0.4)',
        'purple-glow-strong': '0 0 25px rgba(168, 85, 247, 0.6)',
      }
    },
  },
  plugins: [],
}

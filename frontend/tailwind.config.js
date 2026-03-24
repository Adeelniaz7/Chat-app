/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#6C63FF",
        dark: "#0F0F1A",
        panel: "#1A1A2E",
        card: "#16213E",
        accent: "#E94560",
        muted: "#8892B0",
      },
      fontFamily: {
        sans: ["'Space Grotesk'", "sans-serif"],
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#000000",
        secondary: "#FFFFFF",
        accent: "#00D9FF",
        dark: "#0a0e27",
        "glass-dark": "rgba(10, 14, 39, 0.8)",
        "glass-light": "rgba(255, 255, 255, 0.1)",
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        sport: ['Bebas Neue', 'cursive'],
      },
      boxShadow: {
        glow: "0 0 20px rgba(0, 217, 255, 0.5)",
        "glow-lg": "0 0 40px rgba(0, 217, 255, 0.6)",
        glass: "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
      },
      backdropBlur: {
        glass: "10px",
      },
      animation: {
        shimmer: "shimmer 2s infinite",
        pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
      },
    },
  },
  plugins: [],
}

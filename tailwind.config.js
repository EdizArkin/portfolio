/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        night: "#0A0F1C",
        rule: "#263048",
        muted: "#A4AFC4",
        ink: "#E8ECF4",
        star: "#F2C879",
      },
      fontFamily: {
        sans: ['"Commissioner Variable"', "sans-serif"],
      },
      fontSize: {
        small: ["1rem", "1.5"],
        base: ["1.125rem", "1.6"],
        lead: ["clamp(1.25rem, 1.15rem + 0.45vw, 1.5rem)", "1.45"],
        title: ["clamp(2rem, 1.4rem + 2.2vw, 3.25rem)", "1.08"],
        name: ["clamp(3.125rem, 1.6rem + 5.6vw, 6.4rem)", "0.95"],
      },
    },
  },
  plugins: [],
}

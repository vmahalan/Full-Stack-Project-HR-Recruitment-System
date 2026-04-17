/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#10233f",
        mist: "#f5f7fb",
        accent: "#0f766e",
        gold: "#c58917"
      },
      fontFamily: {
        display: ["Segoe UI", "Tahoma", "sans-serif"],
        body: ["Segoe UI", "Tahoma", "sans-serif"]
      },
      boxShadow: {
        panel: "0 18px 40px rgba(16, 35, 63, 0.12)"
      }
    }
  },
  plugins: []
};

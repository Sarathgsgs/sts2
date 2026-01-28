/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#4F46E5",      // exact indigo tone
        secondary: "#F8FAFC",
        accent: "#22C55E",
        danger: "#EF4444",
        textDark: "#0F172A",
        textLight: "#64748B",
        border: "#E2E8F0"
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"]
      },
      borderRadius: {
        xl: "12px"
      }
    }
  },
  plugins: []
};

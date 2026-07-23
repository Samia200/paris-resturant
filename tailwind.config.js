export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["Manrope", "Inter", "system-ui", "sans-serif"],
      },
      colors: {
        ink: "#0f0d0b",
        espresso: "#241814",
        ivory: "#f6efe5",
        champagne: "#c6a15b",
        taupe: "#a98f7a",
        burgundy: "#5c1f2a",
      },
      boxShadow: {
        glow: "0 24px 80px rgba(198, 161, 91, 0.18)",
      },
    },
  },
  plugins: [],
};

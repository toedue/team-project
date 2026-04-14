// tailwind.config.cjs
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#1a1a1a", // Deep charcoal for text/buttons
          secondary: "#f3f4f6", // Light gray for backgrounds
          accent: "#fbbf24", // Amber/Gold for "Prime" style highlights
        },
      },
      boxShadow: {
        premium:
          "0 10px 25px -5px rgba(0, 0, 0, 0.04), 0 8px 10px -6px rgba(0, 0, 0, 0.04)",
      },
    },
  },
  plugins: [],
};

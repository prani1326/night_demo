export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        midnight: "#09101d",
        ink: "#0f172a",
        amber: "#fbbf24",
        gold: "#d97706",
        slate: "#94a3b8",
        glass: "rgba(255,255,255,0.08)"
      },
      boxShadow: {
        glow: "0 20px 60px rgba(251, 191, 36, 0.15)"
      }
    }
  },
  plugins: []
};

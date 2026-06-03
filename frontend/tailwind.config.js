export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        royal: {
          black: "#140811",
          coal: "#1f101c",
          gold: "#f3b7c8",
          goldSoft: "#ffd7e3",
          cream: "#fff7fa"
        }
      },
      boxShadow: {
        royal: "0 24px 80px rgba(243, 183, 200, 0.18)"
      }
    }
  },
  plugins: []
};

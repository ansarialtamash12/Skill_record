module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { navy: "#102D46", royal: "#176B87", teal: "#18B6A4", soft: "#F5F7FA", amber: "#F0A64A", ink: "#1E2B3A" },
    fontFamily: { sans: ["var(--font-sans)", "system-ui", "sans-serif"] },
  } },
  plugins: [],
};

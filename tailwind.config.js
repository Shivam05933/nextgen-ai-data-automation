export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        armory: {
          primary: "var(--color-primary-bg)",
          secondary: "var(--color-secondary-bg)",
          text: "var(--color-main-text)",
          muted: "var(--color-muted-text)",
          cta: "var(--color-cta)",
          accent: "var(--color-accent)",
          border: "var(--color-border)"
        }
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "ui-sans-serif", "system-ui"],
        display: ["var(--font-display)", "JetBrains Mono", "ui-monospace", "monospace"]
      },
      boxShadow: {
        premium: "0 24px 90px rgba(0, 0, 0, 0.38)",
        glow: "0 0 42px rgba(255, 153, 50, 0.18)"
      },
      backgroundImage: {
        "premium-grid":
          "linear-gradient(rgba(241, 246, 244, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(241, 246, 244, 0.06) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

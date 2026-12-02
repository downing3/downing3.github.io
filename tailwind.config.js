/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Site palette
        paper: "#0B0B0B",
        ink: "#FFFFFF",
        muted: "#9A9A9A",
        line: "#2A2A2A",
        accent: "#AA4646",
        // Legacy names, kept so older classes still resolve
        buttons: "#AA4646",
        main: "#4B3F36",
        sage: "#C6C8BD",
        red: "#FF0000",
        lightBlue: "#d1eaf0",
      },
      fontFamily: {
        display: ['"Inter Tight"', "Inter", "system-ui", '"Helvetica Neue"', "Arial", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        sans: ["Inter", "system-ui", "-apple-system", '"Helvetica Neue"', "Arial", "sans-serif"],
      },
      maxWidth: {
        page: "76rem",
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: false,
    base: false,
  },
};

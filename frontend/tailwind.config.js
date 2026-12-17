/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#0F5C4D",
          primaryDark: "#0B473B",
          water: "#1B6CA8",
          surface: "#F7F6F2",
          raised: "#F0EEE8",
          call: "#C85A17",
          callHover: "#A84A10",
          whatsapp: "#1A7F4B",
          whatsappHover: "#14663C",
          ink: "#1A2421",
          secondary: "#4F5B56",
          muted: "#6F7B76",
        },
        navy: {
          950: "#111917",
          900: "#0F5C4D",
          800: "#166E5D",
          700: "#1F826F",
        },
        water: {
          700: "#155585",
          600: "#1B6CA8",
          500: "#2882C4",
          100: "#E8F1F8",
          50: "#F3F8FC",
        },
        earth: {
          700: "#0F5C4D",
          600: "#1A7F4B",
          500: "#229A5C",
          100: "#F0EEE8",
          50: "#F7F6F2",
        },
      },
      fontFamily: {
        display: ['"Inter"', '"Noto Sans Telugu"', "system-ui", "sans-serif"],
        heading: ['"Inter"', '"Noto Sans Telugu"', "system-ui", "sans-serif"],
        sans: ['"Inter"', '"Noto Sans Telugu"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(26, 36, 33, 0.04), 0 4px 14px rgba(26, 36, 33, 0.04)",
        elevated: "0 8px 24px rgba(26, 36, 33, 0.08)",
      },
      transitionTimingFunction: {
        unslop: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

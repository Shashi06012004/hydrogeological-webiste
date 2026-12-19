/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          abyss: "#06181F",
          deep: "#0B2B36",
          stratum: "#0F3A47",
          ink: "#0A2128",
          primary: "#0B6E87",
          primaryDark: "#095569",
          aqua: "#28B8CC",
          aquaSoft: "#8AE6EE",
          leaf: "#0F766E",
          earth: "#7C5A3C",
          sand: "#EFECE6",
          surface: "#F2F7F6",
          mist: "#E4EEEE",
          beige: "#E9F0EE",
          call: "#C4511D",
          callHover: "#A13E12",
          whatsapp: "#15803D",
          whatsappHover: "#166534",
          secondary: "#38535B",
          muted: "#587179",
        },
        navy: {
          950: "#06181F",
          900: "#0B2B36",
          800: "#0F3A47",
        },
        water: {
          50: "#ECFEFF",
          100: "#D2F2F5",
          500: "#0B6E87",
          600: "#095569",
          700: "#074252",
        },
        aqua: {
          300: "#6FE0EC",
          400: "#28B8CC",
          500: "#0E9EB3",
        },
        earth: {
          50: "#ECFDF5",
          500: "#0F766E",
          600: "#0D665F",
          700: "#115E59",
        },
      },
      fontFamily: {
        display: ['"Inter"', '"Noto Sans Telugu"', "system-ui", "sans-serif"],
        heading: ['"Inter"', '"Noto Sans Telugu"', "system-ui", "sans-serif"],
        sans: ['"Inter"', '"Noto Sans Telugu"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(6, 24, 31, 0.04), 0 8px 24px -4px rgba(6, 24, 31, 0.07)",
        glass: "0 8px 32px rgba(6, 24, 31, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.72)",
        "glass-dark": "0 16px 40px rgba(4, 15, 20, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.14)",
        elevated: "0 20px 44px -8px rgba(6, 24, 31, 0.16)",
      },
      transitionTimingFunction: {
        unslop: "cubic-bezier(0.22, 1, 0.36, 1)",
        apple: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

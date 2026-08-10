/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#FFF9F6",
        plum: {
          DEFAULT: "#6F3D5A",
          light: "#8C5875",
          dark: "#4E2A3F",
        },
        rose: {
          DEFAULT: "#D98FA8",
          light: "#F4D6DE",
        },
        lavender: {
          DEFAULT: "#A78BCE",
          light: "#CDBBE6",
        },
        success: "#718F71",
        ink: "#33242D",
        muted: "#806F78",
      },
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        body: ["'Plus Jakarta Sans'", "sans-serif"],
      },
      boxShadow: {
        soft: "0 8px 30px -12px rgba(111, 61, 90, 0.18)",
        card: "0 4px 20px -8px rgba(111, 61, 90, 0.15)",
        lift: "0 20px 40px -16px rgba(111, 61, 90, 0.28)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      transitionTimingFunction: {
        elegant: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

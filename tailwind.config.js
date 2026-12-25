/** @type {import('tailwindcss').Config} */
const defaultTheme = require("tailwindcss/defaultTheme");

module.exports = {
  content: ["./src/**/*.{ts,tsx}", "./gatsby-ssr.ts"],
  theme: {
    extend: {
      screens: { tablet: "561px", desktop: "901px" },
      colors: {
        canvas: "#090b12",
        surface: "#11131e",
        ink: "#f4f5fb",
        muted: "#9da3b5",
        line: "#292d3c",
        accent: "#806cff",
        mint: "#5cf2b7",
      },
      fontFamily: {
        sans: ["Roboto", ...defaultTheme.fontFamily.sans],
      },
      maxWidth: { site: "1240px" },
      keyframes: {
        rise: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        rise: "rise 0.8s cubic-bezier(.2,.8,.2,1) both",
      },
    },
  },
};

import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          50: "#f3f7f3",
          100: "#e3ede3",
          200: "#c8dac8",
          300: "#9ebe9f",
          400: "#6f9b72",
          500: "#4d7e51",
          600: "#3a653e",
          700: "#305134",
          800: "#28412c",
          900: "#223625",
        },
        lake: {
          50: "#f0f7fa",
          100: "#daecf2",
          200: "#b8d9e6",
          300: "#88bdd3",
          400: "#549bbb",
          500: "#3680a3",
          600: "#2d6788",
          700: "#28546e",
          800: "#26475c",
          900: "#233c4d",
        },
        sand: {
          50: "#faf7f2",
          100: "#f3ecdf",
          200: "#e6d8be",
          300: "#d5bd95",
          400: "#c19f6c",
          500: "#b18851",
          600: "#a37545",
          700: "#875d3b",
          800: "#6e4d36",
          900: "#5b402f",
        },
        cream: {
          50: "#fbf8f2",
          100: "#f5efe4",
          200: "#ede4d0",
        },
        charcoal: {
          50: "#f6f6f6",
          100: "#e7e7e7",
          200: "#d1d1d1",
          300: "#b0b0b0",
          400: "#888888",
          500: "#6d6d6d",
          600: "#5d5d5d",
          700: "#4f4f4f",
          800: "#3d3d3d",
          900: "#2a2a2a",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 4px 20px -4px rgba(0, 0, 0, 0.08)",
        card: "0 10px 30px -10px rgba(34, 54, 37, 0.18)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out",
        "slide-up": "slideUp 0.8s ease-out",
        // Hero copy rises without fading: the heading is the LCP candidate and
        // Chrome holds LCP until an opacity animation ends.
        rise: "rise 0.8s cubic-bezier(0.2, 0, 0, 1) both",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        rise: {
          "0%": { transform: "translateY(24px)" },
          "100%": { transform: "translateY(0)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;

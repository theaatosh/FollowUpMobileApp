/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./App.tsx", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#E76E50",
        success: "#2BAB60",
        accent: "#39AC8F",
        destructive: "#D74242",
        background: "#FBFAF8",
        foreground: "#2E241F",
        card: "#FFFFFF",
      },
      borderRadius: {
        'xl': '20px',
        '2xl': '24px',
        '3xl': '30px',
      },
    },
  },
  plugins: [],
}
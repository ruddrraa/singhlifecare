import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        helix: {
          white: "#FFFFFF",
          canvas: "#F5F7F4",
          forest: "#0D4A3A",
          forestDark: "#09382B",
          emerald: "#126E55",
          sage: "#EAF3EE",
          sageStrip: "#EFF5F0",
          cream: "#FAF6EC",
          creamIcon: "#FBF4E9",
          slateWash: "#EFF4F7",
          ink: "#111C18",
          muted: "#4F5D57",
        },
      },
      fontFamily: {
        sans: ["var(--font-roboto)", "sans-serif"],
        serif: ["var(--font-instrument-serif)", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;

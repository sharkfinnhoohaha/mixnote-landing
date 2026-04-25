import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        mix: {
          dark: "#0a0a0f",
          panel: "#14141f",
          accent: "#6366f1",
          accent2: "#8b5cf6",
        },
      },
    },
  },
  plugins: [],
};
export default config;

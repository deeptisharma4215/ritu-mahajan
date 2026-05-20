import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#9F1239",
        accent: "#F472B6",
        gold: "#FACC15",
      },
    },
  },
  plugins: [],
};

export default config;
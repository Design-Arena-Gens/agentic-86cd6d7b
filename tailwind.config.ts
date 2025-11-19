import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./utils/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#154360",
        secondary: "#2E86C1",
        accent: "#F39C12",
        neutral: "#F4F6F7"
      }
    }
  },
  plugins: []
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#16201d",
        field: "#f6f4ef",
        moss: "#4f6358",
        copper: "#a8653c"
      },
      boxShadow: {
        soft: "0 18px 45px rgba(22, 32, 29, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;

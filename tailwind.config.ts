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
        brand: {
          green: "#1f5c34",
          leaf: "#4d8c42",
          cream: "#f8f7f2",
          citrus: "#f08c28",
          dark: "#19130f",
        },
      },
    },
  },
  plugins: [],
};
export default config;

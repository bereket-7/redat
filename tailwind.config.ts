import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: { colors: { forest: "#14532d", leaf: "#16a34a", sun: "#facc15" }, boxShadow: { soft: "0 12px 35px rgba(15, 23, 42, .07)" } } },
  plugins: []
};
export default config;

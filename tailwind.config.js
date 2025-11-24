/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      spacing: {
        3: "0.75rem", // 确保这个值存在
      },
    },
  },
  plugins: [],
};

// /** @type {import('tailwindcss').Config} */
// export const content = [
//   "./index.html",
//   "./src/**/*.{js,ts,jsx,tsx}",
// ];
// export const theme = {
//   extend: {
//    colors: {
//         'app-yellow': '#FFC107',
//         'app-dark-gray': '#333333',
//         'app-light-gray': '#E0E0E0',
//         'app-white': '#fff'
//       },
//   },
// };
// export const plugins = [];



/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'app-yellow': '#FFC107',
        'app-dark-gray': '#333333',
        'app-light-gray': '#E0E0E0',
        'app-white': '#fff'
      },
    },
  },
  plugins: [],
};
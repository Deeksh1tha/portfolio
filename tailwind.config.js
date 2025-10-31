/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f8f9fa',
          100: '#e9ecef',
          200: '#d2d4dc',
          300: '#afafaf',
          400: '#8f8f8f',
          500: '#6c6c6c',
          600: '#545454',
          700: '#3d3d3d',
          800: '#2a2a2a',
          900: '#1a1a1a',
        },
        accent: {
          50: '#f5f6f8',
          100: '#e5e6eb',
          200: '#c0c2ce',
          300: '#9b9db0',
          400: '#7d7f95',
          500: '#5e5e6b',
          600: '#4a4a56',
          700: '#363641',
          800: '#24242d',
          900: '#15151a',
        },
        pastel: {
          lightGray: '#d2d4dc',
          warmGray: '#afafaf',
          coolGray: '#f8f8fa',
          lavender: '#e5e6eb',
          mist: '#f5f6f8',
          cream: '#f9f4f4',
          silver: '#c0c2ce',
          rose: '#dec3c3',
          blush: '#e7d3d3',
          peach: '#f0e4e4',
          mauve: '#f0e4e4',
          white: '#ffffff',
          // New palette colors
          dustyRose: '#dec3c3',
          lightRose: '#e7d3d3',
          paleRose: '#f0e4e4',
          offWhite: '#f9f4f4',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

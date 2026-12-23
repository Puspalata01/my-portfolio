/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Anton"', '"Oswald"', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        hand: ['"Caveat"', 'cursive'],
      },
      colors: {
        ink: '#0d0d0d',
        paper: '#fdfcfa',
        ribbon: '#f472b6',
        ribbonDeep: '#ec4899',
        ribbonLight: '#fbcfe8',
        cobalt: '#2543f5',
        limeNote: '#c8f04a',
        stickyYellow: '#fff37a',
      },
    },
  },
  plugins: [],
}

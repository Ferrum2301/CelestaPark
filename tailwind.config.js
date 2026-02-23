/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          accent:  '#2F5C4F',
          light:   '#F6F7F6',
          dark:    '#111C18',
          muted:   '#6E7872',
          accentHover: '#264d42',
          accentLight: '#e8f0ee',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans:  ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display': ['clamp(2.5rem, 5vw, 4rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'h2':      ['clamp(1.75rem, 3vw, 2.5rem)', { lineHeight: '1.15' }],
      },
    },
  },
  plugins: [],
}

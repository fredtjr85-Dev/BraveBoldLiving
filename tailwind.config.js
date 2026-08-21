/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brave: {
          50: '#f0fdfa',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
          700: '#008b94', // Signature Butterfly Teal
          800: '#1e565f', // Deep "BRAVE BOLD" Slate Teal
          900: '#134e4a', // Petrol Night Teal
          950: '#042f2e', // Deepest Oceanic Emerald
        },
        sunshine: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f5b700', // Signature "LIVING" Sunshine Gold
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },
        cream: {
          50: '#fcfdfd',
          100: '#f4f9f9',
          200: '#eaf4f4',
          300: '#d8ebeb',
          400: '#b7dcdc',
          500: '#8ec3c3',
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-teal': '0 0 25px -5px rgba(0, 156, 166, 0.35)',
        'glow-gold': '0 0 25px -5px rgba(245, 183, 0, 0.4)',
        'soft-card': '0 10px 30px -10px rgba(19, 78, 74, 0.08)',
      }
    },
  },
  plugins: [],
}

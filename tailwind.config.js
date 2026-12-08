/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Nunito"', '"Segoe UI"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Fredoka"', '"Nunito"', '"Segoe UI"', 'system-ui', 'sans-serif'],
      },
      colors: {
        canvas: '#FAF7F2',
        ink: '#1E293B',
        subject: {
          light: '#E0F2FE',
          DEFAULT: '#0284C7',
          dark: '#0369A1',
        },
        verb: {
          light: '#FEF3C7',
          DEFAULT: '#D97706',
          dark: '#B45309',
        },
        object: {
          light: '#DCFCE7',
          DEFAULT: '#16A34A',
          dark: '#15803D',
        },
      },
      boxShadow: {
        'tactile': '0 6px 0 0 rgba(15, 23, 42, 0.12)',
        'tactile-blue': '0 6px 0 0 #0369A1',
        'tactile-amber': '0 6px 0 0 #B45309',
        'tactile-green': '0 6px 0 0 #15803D',
        'tactile-rose': '0 6px 0 0 #BE123C',
        'card': '0 10px 30px -8px rgba(15, 23, 42, 0.08)',
      }
    },
  },
  plugins: [],
}

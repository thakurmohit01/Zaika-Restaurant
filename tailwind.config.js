/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        maroon: {
          DEFAULT: 'var(--color-maroon)',
          dark: '#5B151F',
          light: '#962B39',
        },
        turmeric: {
          DEFAULT: 'var(--color-turmeric)',
          light: '#F4BC43',
          dark: '#C98A0E',
        },
        cream: {
          DEFAULT: 'var(--color-cream)',
          warm: '#F8EAD0',
          card: '#FFFDF9',
        },
        charcoal: {
          DEFAULT: 'var(--color-charcoal)',
          muted: '#5C534D',
        },
        wood: {
          DEFAULT: '#6B4226',
          light: '#D9C2A3',
          dark: '#4A2C18',
        },
      },
      fontFamily: {
        heading: [
          '"Playfair Display"',
          'Georgia',
          'Cambria',
          '"Times New Roman"',
          'serif',
        ],
        body: [
          '"Poppins"',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'sans-serif',
        ],
      },
      boxShadow: {
        dhaba:
          '0 10px 30px -8px rgba(74, 44, 24, 0.12), 0 4px 12px -4px rgba(122, 31, 43, 0.06)',
        dhabaHover:
          '0 18px 38px -10px rgba(74, 44, 24, 0.2), 0 6px 16px -4px rgba(122, 31, 43, 0.1)',
      },
    },
  },
  plugins: [],
};

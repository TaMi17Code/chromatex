/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  safelist: [
    'scroll-reveal','scroll-reveal--fade-up','scroll-reveal--fade-in',
    'scroll-reveal--fade-left','scroll-reveal--fade-right',
    'scroll-reveal--scale-up','scroll-reveal--stagger','is-visible',
  ],
  theme: {
    extend: {
      colors: {
        blue: {
          DEFAULT: '#1A3E8A',
          dark:    '#0F2860',
          light:   '#2550B5',
          pale:    '#EEF2FF',
          hero:    '#1035A0',
        },
        gold: {
          DEFAULT: '#F0A818',
          dark:    '#D4920A',
          light:   '#FEF3C7',
          pale:    '#FFFBEB',
        },
        navy:  '#1B2030',
        'off-white': '#F7F8FA',
        'gray-line': '#E5E7EB',
        'gray-text': '#6B7280',
      },
      fontFamily: {
        head: ['Poppins', 'sans-serif'],
        body: ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 16px rgba(0,0,0,0.07)',
        'card-hover': '0 8px 32px rgba(0,0,0,0.12)',
      },
    },
  },
  plugins: [],
}

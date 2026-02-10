/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  safelist: [
    { pattern: /^(bg|text|border|focus:ring|focus:border|hover:bg|hover:text|ring)-red-dark(-hover)?$/ },
    { pattern: /^(bg|text|border|focus:ring|focus:border|hover:bg|hover:text|ring)-gold(-light|-dark)?$/ },
    'text-white',
    'text-white/80',
    'text-white/90',
    'hover:text-gold-light',
    'border-gold/20',
    'border-gold/30',
  ],
  theme: {
    extend: {
      colors: {
        'red-dark': '#5c1010',
        'red-dark-hover': '#450a0a',
        gold: '#c9a227',
        'gold-light': '#e8d5a3',
        'gold-dark': '#9a7b1a',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};

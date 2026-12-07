/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      // Owner's manual: white pages, black ink, one cobalt spot colour.
      // `signal` yellow is for callouts and cautions, nothing else.
      colors: {
        paper: '#FFFFFF',
        shade: '#EDF0F4',
        ink: '#101216',
        muted: '#4A5263',
        rule: '#C3CAD6',
        cobalt: '#1B3FD6',
        signal: '#FFD500',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        arabic: ['var(--font-arabic)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

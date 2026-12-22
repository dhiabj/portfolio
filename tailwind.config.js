/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/app/**/*.{js,ts,jsx,tsx,mdx}'],
  // Hover styles only where there is a pointer to hover with, so none stick after a tap.
  future: { hoverOnlyWhenSupported: true },
  theme: {
    // In rem, so a reader with large text gets the narrow layout, as with zoom.
    screens: {
      sm: '40rem',
      md: '48rem',
      lg: '64rem',
      xl: '80rem',
      '2xl': '96rem',
    },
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

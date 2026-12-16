/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        accent: '#ff4500',
        ink: '#0b0b0a',
        charcoal: '#161716',
        dim: '#817f79',
        line: '#d9d7d0',
        mist: '#eae9e5',
        paper: '#fefcf6',
      },
      fontFamily: {
        sans: ['Geist', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        // fluid scale, modelled on clamp() type ramps
        'display-xl': ['clamp(4.25rem, 14vw, 13.5rem)', { lineHeight: '0.86', letterSpacing: '-0.055em' }],
        display: ['clamp(3.25rem, 9vw, 8.5rem)', { lineHeight: '0.9', letterSpacing: '-0.05em' }],
        h1: ['clamp(2.75rem, 6vw, 5.65rem)', { lineHeight: '0.95', letterSpacing: '-0.045em' }],
        h2: ['clamp(2.1rem, 4.2vw, 4rem)', { lineHeight: '1', letterSpacing: '-0.04em' }],
        h3: ['clamp(1.6rem, 2.6vw, 2.5rem)', { lineHeight: '1.08', letterSpacing: '-0.03em' }],
        h4: ['clamp(1.35rem, 2vw, 2rem)', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
      },
      borderRadius: {
        xs: '0.25rem',
      },
      transitionTimingFunction: {
        expo: 'cubic-bezier(.16,1,.3,1)',
      },
      screens: {
        xs: '420px',
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/app/**/*.{js,jsx}',
    './src/components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: '#c084fc',
          dim: '#a855f7',
          glow: '#e9d5ff',
        },
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'ui-monospace', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      backgroundImage: {
        'grid-fade':
          'linear-gradient(to right, rgba(192,132,252,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(192,132,252,0.08) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0C0C0D',
        coal: '#161618',
        paper: '#F5F4F0',
        line: '#E3E1DA',
        accent: '#E8622C',
        muted: '#85858A',
      },
      fontFamily: {
        display: ['"Archivo Variable"', 'system-ui', 'sans-serif'],
        sans: ['"Instrument Sans Variable"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        pulseDot: { '0%,100%': { opacity: 1, transform: 'scale(1)' }, '50%': { opacity: .4, transform: 'scale(1.6)' } },
      },
      animation: { marquee: 'marquee 40s linear infinite', pulseDot: 'pulseDot 1.8s ease-in-out infinite' },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        pixel: ['"Press Start 2P"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      colors: {
        // CRT P31 Green Phosphor surface & text scale.
        // Remapping zinc lets every existing project page, dashboard, and chart
        // inherit the retro phosphor terminal palette automatically.
        zinc: {
          50: '#f2fff5',
          100: '#e4fce9',
          200: '#c7f4d0',
          300: '#a3e6b0',
          400: '#74cc86',
          500: '#499c5b',
          600: '#2c6e3b',
          700: '#1a4824',
          800: '#0f2a15',
          900: '#07140a',
          950: '#030904',
        },
        // Primary CRT phosphor accent (keeps the `brass` token name so existing
        // project pages automatically light up in phosphor green)
        brass: {
          light: '#8effa8',
          DEFAULT: '#39ff6a',
          dark: '#1cc94a',
        },
        phosphor: {
          light: '#8effa8',
          DEFAULT: '#39ff6a',
          dark: '#1cc94a',
        },
      },
      boxShadow: {
        pixel: '4px 4px 0px #0d2b14',
        'pixel-sm': '2px 2px 0px #0d2b14',
        'pixel-glow': '0 0 18px rgba(57, 255, 106, 0.22), 4px 4px 0px #0d2b14',
        'pixel-alert': '0 0 18px rgba(244, 63, 94, 0.25), 4px 4px 0px #3b0d19',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}

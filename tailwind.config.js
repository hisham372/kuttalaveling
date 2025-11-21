/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './styles/**/*.{css,scss}'
  ],
  theme: {
    extend: {
      colors: {
        cyberpunk: {
          100: '#faff00',
          200: '#00f0ff',
          300: '#ff00ea',
          400: '#0fffa3',
          500: '#ff005c'
        }
      },
      fontFamily: {
        cyber: ['Orbitron', 'monospace']
      },
      animation: {
        flicker: 'flicker 2s infinite linear',
        scan: 'scan 3s infinite linear'
      },
      keyframes: {
        flicker: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.8 }
        },
        scan: {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(100%)' }
        }
      }
    }
  },
  plugins: []
};

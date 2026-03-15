/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        nexus: {
          dark: '#050d1a',
          darker: '#030a14',
          panel: 'rgba(8, 24, 48, 0.8)',
          border: 'rgba(0, 212, 255, 0.15)',
          cyan: '#00d4ff',
          cyanDim: 'rgba(0, 212, 255, 0.6)',
          amber: '#ffb800',
          emerald: '#00ff9d',
          red: '#ff4757',
        }
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Space Grotesk', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(0, 212, 255, 0.5)' },
          '100%': { boxShadow: '0 0 20px rgba(0, 212, 255, 0.8)' },
        }
      }
    },
  },
  plugins: [],
}

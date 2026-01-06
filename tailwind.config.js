/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          dark: '#0a0a0a',
          darker: '#050505',
          blue: '#0f0f23',
          purple: '#1a1a2e',
          navy: '#16213e',
          teal: '#0f3460',
          violet: '#533483',
        },
        neon: {
          cyan: '#00ffff',
          pink: '#ff00ff',
          green: '#00ff00',
          yellow: '#ffff00',
          orange: '#ff8800',
          purple: '#8800ff',
        }
      },
      fontFamily: {
        'cyber': ['Orbitron', 'monospace'],
        'body': ['Rajdhani', 'sans-serif'],
      },
      animation: {
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite',
        'glitch': 'glitch 2s infinite',
        'flicker': 'flicker 2s infinite alternate',
        'typing': 'typing 3s steps(40, end), blink-caret 0.75s step-end infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      boxShadow: {
        'neon-cyan': '0 0 20px rgba(0, 255, 255, 0.5)',
        'neon-pink': '0 0 20px rgba(255, 0, 255, 0.5)',
        'neon-glow': '0 0 40px rgba(0, 255, 255, 0.8), 0 0 60px rgba(255, 0, 255, 0.3)',
      }
    },
  },
  plugins: [],
}
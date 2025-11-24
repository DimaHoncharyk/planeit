/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cyber-pink': '#FF00FF',
        'cyber-purple': '#9D00FF',
        'cyber-cyan': '#00FFFF',
        'cyber-green': '#00FF41',
        'cyber-blue': '#0066FF',
        'dark-bg': '#0A0A0A',
        'card-bg': '#0F0F1A',
        'neon-pink': '#FF10F0',
        'neon-cyan': '#10FFFF',
      },
      fontFamily: {
        sans: ['system-ui', 'Avenir', 'Helvetica', 'Arial', 'sans-serif'],
        cyber: ['Orbitron', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-cyber': 'linear-gradient(135deg, #0A0A0A 0%, #1A0033 50%, #000033 100%)',
      },
      boxShadow: {
        'neon-pink': '0 0 20px #FF00FF, 0 0 40px #FF00FF, 0 0 60px #FF00FF',
        'neon-cyan': '0 0 20px #00FFFF, 0 0 40px #00FFFF, 0 0 60px #00FFFF',
        'neon-purple': '0 0 20px #9D00FF, 0 0 40px #9D00FF, 0 0 60px #9D00FF',
        'neon-green': '0 0 20px #00FF41, 0 0 40px #00FF41, 0 0 60px #00FF41',
        'glow-pink': '0 0 10px #FF00FF, 0 0 20px #FF00FF, inset 0 0 10px #FF00FF',
        'glow-cyan': '0 0 10px #00FFFF, 0 0 20px #00FFFF, inset 0 0 10px #00FFFF',
      },
      animation: {
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite alternate',
        'glitch': 'glitch 0.3s infinite',
        'scan': 'scan 3s linear infinite',
      },
      keyframes: {
        'glow-pulse': {
          '0%': { opacity: '0.8', filter: 'brightness(1)' },
          '100%': { opacity: '1', filter: 'brightness(1.2)' },
        },
        'glitch': {
          '0%, 100%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
        },
        'scan': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      },
    },
  },
  plugins: [],
}


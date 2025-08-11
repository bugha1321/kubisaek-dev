module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'bg-deep': '#1a0b2e',
        'neon-pink': '#ff3cff',
        'neon-purple': '#bb86fc'
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 0px rgba(187,134,252,0.6)' },
          '50%': { boxShadow: '0 0 30px rgba(187,134,252,0.25)' },
        }
      },
      animation: {
        'pulse-glow': 'pulse-glow 2.5s infinite ease-in-out'
      }
    },
  },
  plugins: [],
}

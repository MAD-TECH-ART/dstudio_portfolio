module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './src/**/*.{js,jsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#020617',
        surface: '#0f172a',
        accent: '#4f46e5',
        muted: '#64748b',
        neon: {
          300: '#0df7b0',
          400: '#08f7a7',
          500: '#00d99f'
        }
      },
      boxShadow: {
        soft: '0 20px 60px rgba(15, 23, 42, 0.12)',
        glow: '0 0 32px rgba(8, 247, 167, 0.24)',
        'glow-lg': '0 0 64px rgba(8, 247, 167, 0.32)',
        card: '0 8px 32px rgba(0, 0, 0, 0.32)'
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-16px)' }
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 32px rgba(8, 247, 167, 0.24)' },
          '50%': { boxShadow: '0 0 64px rgba(8, 247, 167, 0.48)' }
        }
      }
    }
  },
  plugins: []
};

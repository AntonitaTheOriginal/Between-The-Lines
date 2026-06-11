/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        void: '#070710',
        ink: '#0d0d1a',
        card: '#12121f',
        border: '#1e1e33',
        purple: {
          soft: '#a78bfa',
          mid: '#7c3aed',
          deep: '#4c1d95',
        },
        pink: {
          soft: '#f472b6',
          mid: '#db2777',
        },
        cyan: {
          glow: '#22d3ee',
        },
        risk: {
          safe: '#4ade80',
          caution: '#fbbf24',
          danger: '#ef4444',
        },
      },
      animation: {
        'blob': 'blob 7s infinite',
        'scanline': 'scanline 4s linear infinite',
        'glitch': 'glitch 0.3s ease-in-out',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        glitch: {
          '0%': { transform: 'translate(0)', clipPath: 'inset(0 0 100% 0)' },
          '25%': { transform: 'translate(-2px, 1px)', clipPath: 'inset(30% 0 50% 0)' },
          '50%': { transform: 'translate(2px, -1px)', clipPath: 'inset(60% 0 20% 0)' },
          '75%': { transform: 'translate(-1px, 2px)', clipPath: 'inset(10% 0 70% 0)' },
          '100%': { transform: 'translate(0)', clipPath: 'inset(0 0 0% 0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}

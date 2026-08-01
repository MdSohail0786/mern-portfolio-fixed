/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        orbitron: ['Orbitron', 'monospace'],
        mono:     ['JetBrains Mono', 'monospace'],
        inter:    ['Inter', 'sans-serif'],
      },
      colors: {
        'sp-black':  '#020408',
        'sp-deep':   '#050d1a',
        'sp-blue':   '#0a1628',
        'sp-cyan':   '#00d4ff',
        'sp-cyan2':  '#00a8cc',
        'sp-purple': '#7c3aed',
        'sp-purple2':'#a855f7',
        'sp-white':  '#f0f4ff',
        'sp-muted':  '#8892a4',
      },
      animation: {
        'float':       'float 4s ease-in-out infinite',
        'spin-slow':   'spin-slow 10s linear infinite',
        'spin-reverse':'spin-slow 14s linear infinite reverse',
        'pulse-glow':  'pulse-glow 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%':     { transform: 'translateY(-12px)' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to:   { transform: 'rotate(360deg)' },
        },
        'pulse-glow': {
          '0%,100%': { opacity: '1' },
          '50%':     { opacity: '0.4' },
        },
      },
    },
  },
  plugins: [],
}

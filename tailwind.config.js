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
          bg: '#030712',
          panel: 'rgba(6, 11, 25, 0.88)',
          panelBorder: 'rgba(0, 240, 255, 0.28)',
          cyan: '#00f0ff',
          cyanGlow: '#00f0ff66',
          blue: '#0088ff',
          purple: '#9d4edd',
          magenta: '#ff007f',
          red: '#ff0044',
          redGlow: '#ff004466',
          amber: '#ffaa00',
          green: '#00ff88',
          textMuted: '#6b829d',
          textBright: '#d8f0ff',
        }
      },
      fontFamily: {
        mono: ['"Share Tech Mono"', '"JetBrains Mono"', 'monospace'],
        display: ['"Orbitron"', '"Chakra Petch"', 'sans-serif'],
        tech: ['"Rajdhani"', 'sans-serif'],
      },
      boxShadow: {
        'cyan-glow': '0 0 15px rgba(0, 240, 255, 0.35)',
        'cyan-glow-lg': '0 0 30px rgba(0, 240, 255, 0.55)',
        'red-glow': '0 0 15px rgba(255, 0, 68, 0.45)',
        'red-glow-lg': '0 0 35px rgba(255, 0, 68, 0.7)',
        'purple-glow': '0 0 20px rgba(157, 78, 221, 0.45)',
        'hologram': 'inset 0 0 20px rgba(0, 240, 255, 0.15), 0 0 15px rgba(0, 240, 255, 0.25)',
      },
      animation: {
        'scanline': 'scanline 8s linear infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'flicker': 'flicker 0.15s infinite',
        'float-slow': 'floatSlow 4s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'spin-reverse': 'spinReverse 15s linear infinite',
      },
      keyframes: {
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', filter: 'drop-shadow(0 0 8px rgba(0,240,255,0.4))' },
          '50%': { opacity: '1', filter: 'drop-shadow(0 0 18px rgba(0,240,255,0.8))' },
        },
        flicker: {
          '0%, 100%': { opacity: '0.98' },
          '50%': { opacity: '0.85' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        spinReverse: {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' },
        }
      }
    },
  },
  plugins: [],
}

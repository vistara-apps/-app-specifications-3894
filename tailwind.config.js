/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 15%, 8%)',
        text: 'hsl(0, 0%, 98%)',
        accent: 'hsl(190, 90%, 50%)',
        danger: 'hsl(0, 84%, 60%)',
        primary: 'hsl(270, 85%, 60%)',
        success: 'hsl(142, 76%, 45%)',
        surface: 'hsl(240, 12%, 12%)',
        warning: 'hsl(38, 92%, 50%)',
        'text-muted': 'hsl(0, 0%, 65%)',
        'surface-hover': 'hsl(240, 12%, 16%)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 20px hsla(270, 85%, 60%, 0.3)' },
          '100%': { boxShadow: '0 0 40px hsla(270, 85%, 60%, 0.6)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      },
      backgroundImage: {
        'gradient-vault': 'linear-gradient(135deg, hsl(270, 85%, 60%), hsl(190, 90%, 50%))',
        'gradient-nft': 'linear-gradient(135deg, hsl(350, 100%, 70%), hsl(310, 100%, 80%))',
      }
    },
  },
  plugins: [],
}
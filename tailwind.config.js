/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        lavender: {
          light: '#C4B5FD',
          DEFAULT: '#8B5CF6',
          dark: '#6D28D9',
        },
        darkAccent: '#4C1D95',
        bgDark: '#0F0F1A',
        bgLight: '#FAF9FF',
        surfaceDark: '#1A1A2E',
        surfaceLight: '#FFFFFF',
        textPrimaryLight: '#1F1F2E',
        textSecondaryLight: '#6B7280',
        textPrimaryDark: '#F3F4F6',
        textSecondaryDark: '#9CA3AF',
        borderLight: '#E9E5FF',
        borderDark: '#2D2D44',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'waveform': 'waveform 1.2s ease-in-out infinite',
        'waveform-delayed-1': 'waveform 1.2s ease-in-out 0.2s infinite',
        'waveform-delayed-2': 'waveform 1.2s ease-in-out 0.4s infinite',
        'waveform-delayed-3': 'waveform 1.2s ease-in-out 0.6s infinite',
      },
      keyframes: {
        waveform: {
          '0%, 100%': { transform: 'scaleY(0.3)', opacity: '0.5' },
          '50%': { transform: 'scaleY(1)', opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}

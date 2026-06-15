/** @type {import('tailwindcss').Config} */
import forms from '@tailwindcss/forms'
import typography from '@tailwindcss/typography'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1.5rem',
        lg: '2rem',
      },
      screens: {
        '2xl': '1280px',
      },
    },
    extend: {
      colors: {
        heritage: {
          50: '#FAF0F1',
          100: '#F0E0E3',
          200: '#DDB8BE',
          300: '#C48A94',
          400: '#A85C6A',
          500: '#8B3A4A',
          600: '#6B1F2E',
          700: '#541824',
          800: '#3D1219',
          900: '#2A0C11',
          950: '#1A070A',
        },
        parchment: {
          50: '#FAF7F2',
          100: '#F0EBE3',
          200: '#E4DDD2',
          300: '#D4C9BA',
          400: '#B8A896',
        },
        clinical: {
          50: '#F4F7FA',
          100: '#E8EEF4',
          200: '#D1DCE8',
          300: '#A8BBC9',
          400: '#7A94A8',
          500: '#5A7388',
          600: '#455A6B',
          700: '#3D4A57',
          800: '#2A333D',
          900: '#1A2028',
          950: '#0F1419',
        },
        signal: {
          amber: '#C4841D',
          red: '#9B2C2C',
        },
        ink: {
          50: '#F6F7F9',
          100: '#ECEEF2',
          200: '#D5DAE2',
          300: '#B0BAC9',
          400: '#8595AA',
          500: '#66768F',
          600: '#515E76',
          700: '#434D60',
          800: '#3A4252',
          900: '#343A47',
          950: '#11151C',
        },
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        soft: '0 2px 8px -2px rgba(61, 18, 25, 0.06), 0 8px 24px -8px rgba(61, 18, 25, 0.1)',
        inset: 'inset 0 0 0 1px rgba(61, 18, 25, 0.08)',
      },
      borderRadius: {
        editorial: '2px',
      },
      keyframes: {
        'line-draw': {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'line-draw': 'line-draw 0.8s ease-out both',
        'fade-in': 'fade-in 0.6s ease-out both',
      },
      spacing: {
        section: '5rem',
        'section-lg': '7.5rem',
        'stack-sm': '2rem',
        'stack-md': '2.5rem',
        'stack-lg': '3rem',
        'stack-xl': '3.5rem',
      },
      maxWidth: {
        content: '48rem',
        detail: '48rem',
        prose: '40rem',
        page: '80rem',
      },
    },
  },
  plugins: [forms, typography],
}

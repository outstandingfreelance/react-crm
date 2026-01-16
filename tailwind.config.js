/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Основные градиенты
        primary: {
          50: '#f0f4ff',
          100: '#e0e9ff',
          200: '#c7d9ff',
          300: '#a4c4ff',
          400: '#7aa8ff',
          500: '#667eea',
          600: '#5a67d8',
          700: '#4c51bf',
          800: '#434190',
          900: '#3c366b',
        },
        secondary: {
          50: '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#8e2de2',
          600: '#7c3aed',
          700: '#6b21a8',
          800: '#581c87',
          900: '#4a044e',
        },
        // Тёмные цвета
        dark: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
          950: '#030712',
        },
        // Фоновые цвета
        bg: {
          primary: '#0a0a0f',
          secondary: '#1a1a2e',
          tertiary: '#16213e',
          card: 'rgba(22, 33, 62, 0.8)',
          glass: 'rgba(255, 255, 255, 0.05)',
        },
        // Текстовые цвета
        text: {
          primary: '#ffffff',
          secondary: '#b8bcc8',
          muted: '#6b7280',
          accent: '#a78bfa',
        }
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'gradient-secondary': 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
        'gradient-accent': 'linear-gradient(135deg, #8e2de2 0%, #4a00e0 100%)',
        'gradient-dark': 'linear-gradient(135deg, #000000 0%, #1a1a2e 50%, #16213e 100%)',
        'gradient-glass': 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(102, 126, 234, 0.5)',
        'purple': '0 0 30px rgba(142, 45, 226, 0.3)',
        'glow-primary': '0 0 40px rgba(102, 126, 234, 0.6)',
        'glow-secondary': '0 0 40px rgba(142, 45, 226, 0.6)',
        'glow-accent': '0 0 40px rgba(168, 85, 247, 0.6)',
      },
      backdropBlur: {
        xs: '2px',
      },
      transitionProperty: {
        'height': 'height',
        'spacing': 'margin, padding',
      }
    },
  },
  plugins: [],
}
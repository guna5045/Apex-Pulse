/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        brand: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb', // Primary Blue
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
          950: '#172554',
        },
        secondary: {
          50: '#eef2ff',
          500: '#6366f1',
          600: '#4f46e5', // Secondary Indigo
          700: '#4338ca',
        },
        accent: {
          50: '#ecfeff',
          400: '#22d3ee',
          500: '#06b6d4', // Accent Cyan
          600: '#0891b2',
        },
        success: {
          50: '#ecfdf5',
          500: '#10b981', // Success Green
          600: '#059669',
        },
        warning: {
          50: '#fffbeb',
          500: '#f59e0b', // Warning Amber
          600: '#d97706',
        },
        critical: {
          50: '#fef2f2',
          500: '#ef4444', // Critical Red
          600: '#dc2626',
        },
        dark: {
          bg: '#090d16',
          card: '#0f172a',
          cardHover: '#1e293b',
          border: '#1e293b',
          muted: '#64748b',
        },
        light: {
          bg: '#f8fafc',
          card: '#ffffff',
          cardHover: '#f1f5f9',
          border: '#e2e8f0',
          muted: '#64748b',
        }
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { opacity: '0.4' },
          '100%': { opacity: '0.8' },
        }
      },
      boxShadow: {
        'glow-primary': '0 0 25px -5px rgba(37, 99, 235, 0.3)',
        'glow-accent': '0 0 25px -5px rgba(6, 182, 212, 0.3)',
        'soft': '0 10px 30px -10px rgba(0, 0, 0, 0.05)',
        'soft-dark': '0 10px 30px -10px rgba(0, 0, 0, 0.5)',
      }
    },
  },
  plugins: [],
};

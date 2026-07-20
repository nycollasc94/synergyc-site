import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#effaf7',
          100: '#d7f2eb',
          200: '#b2e4d9',
          300: '#7fd0c1',
          400: '#4bb8a6',
          500: '#2ba695',
          600: '#1e8578',
          700: '#1b6b62',
          800: '#1a5650',
          900: '#194843',
        },
        ink: '#111827',
        smoke: '#f7f8f9',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      maxWidth: { content: '72rem' },
    },
  },
  plugins: [],
};
export default config;

import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        inter: ['Inter', 'sans-serif']
      },
      colors: {
        brand: {
          50: '#e8faff',
          100: '#c9f4ff',
          500: '#00d4ff',
          600: '#00a3cc'
        }
      },
      backgroundImage: {
        grid: "radial-gradient(circle, rgba(255,255,255,0.12) 1px, transparent 1px)"
      },
      boxShadow: {
        glass: '0 8px 32px rgba(31, 38, 135, 0.2)'
      }
    }
  },
  plugins: []
};

export default config;

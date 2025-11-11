import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        midnight: '#0f172a',
        moss: '#3f6212',
        rust: '#7c2d12',
        mist: '#d1d5db'
      },
      fontFamily: {
        display: ['var(--font-cinzel)', 'serif'],
        body: ['var(--font-inter)', 'sans-serif']
      },
      boxShadow: {
        glow: '0 0 40px rgba(148, 163, 184, 0.3)'
      }
    }
  },
  plugins: []
};

export default config;

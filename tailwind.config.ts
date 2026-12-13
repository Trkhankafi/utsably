import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#29232A',
        plum: '#40263B',
        rosewood: '#743D4C',
        blush: '#E9C9C5',
        paper: '#FBF7F1',
        champagne: '#D7B779',
      },
      fontFamily: {
        sans: ['Arial', 'Noto Sans Bengali', 'sans-serif'],
        display: ['Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};

export default config;

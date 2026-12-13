import type { Config } from 'tailwindcss';

/** UTSABLY design tokens. Source of truth: src/app/globals.css (:root). */
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        plum: { DEFAULT: '#35213D', 950: '#160C1A', 900: '#1F1225', 800: '#2A1931', 700: '#4A2E52', 500: '#6E4F78', 200: '#D9CBDC' },
        blush: { DEFAULT: '#E47761', 600: '#C95F4A', 200: '#F6CFC5', 100: '#FBE8E2' },
        gold: { DEFAULT: '#D6AD65', 700: '#9C7634', 300: '#EBD3A2', 100: '#F7EEDC' },
        cream: { DEFAULT: '#FCF8F2', 200: '#F4EBDD', 300: '#EADFCD' },
        ink: { DEFAULT: '#28232B', muted: '#77717A', soft: '#A39EA6' },
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        display: ['var(--font-display)'],
        serif: ['var(--font-serif)'],
        script: ['var(--font-script)'],
      },
      maxWidth: { shell: '1240px' },
      boxShadow: {
        card: '0 1px 2px rgba(40,35,43,.05), 0 12px 32px -12px rgba(53,33,61,.22)',
        float: '0 30px 80px -30px rgba(22,12,26,.55)',
      },
      transitionTimingFunction: { silk: 'cubic-bezier(.22,.8,.2,1)' },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#05070D',          // основной фон
        navy: { 900: '#0A1020', 800: '#0F182E', 700: '#16223F', 600: '#22315A' },
        volt: { DEFAULT: '#2F6BFF', soft: '#5C8CFF', deep: '#1B4FD6' }, // электрик-синий
        mist: '#9AA7C4',         // вторичный текст
        snow: '#EEF3FF',         // основной текст
        ok: '#35D49A', warn: '#FFB547', bad: '#FF5C7A',
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      borderRadius: { card: '1.25rem', pill: '999px' },
      boxShadow: { glow: '0 0 0 1px rgba(47,107,255,.35), 0 8px 32px -8px rgba(47,107,255,.45)' },
    },
  },
  plugins: [],
};
export default config;

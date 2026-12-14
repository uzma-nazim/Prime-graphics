import type { Config } from 'tailwindcss';

// Brand palette: black, white and Prime Graphics yellow (same as the current site).
// Yellow is only used on black or as a background behind black text (WCAG AA contrast).
const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}', './content/**/*.mdx'],
  // Button variants are built from a variable (btn-${variant}), so keep them in the CSS.
  safelist: ['btn-gold', 'btn-dark', 'btn-ghost-light', 'btn-ghost-dark'],
  theme: {
    container: { center: true, padding: { DEFAULT: '1.25rem', md: '2rem' }, screens: { '2xl': '1280px' } },
    extend: {
      colors: {
        ink: { DEFAULT: '#0B0B0B', 900: '#0B0B0B', 800: '#141414', 700: '#1E1E1E', 600: '#2B2B2B', 500: '#4A4A4A', 400: '#6B6B6B' },
        paper: { DEFAULT: '#FFFFFF', 50: '#FAFAF7', 100: '#F3F2EC', 200: '#E7E5DC' },
        gold: { DEFAULT: '#FFC700', 300: '#FFDB5D', 400: '#FFD233', 500: '#FFC700', 600: '#E0AE00', 700: '#8A6A00' },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        patch: '0 1px 0 rgba(255,255,255,.06) inset, 0 18px 40px -18px rgba(0,0,0,.55)',
        card: '0 10px 30px -12px rgba(11,11,11,.25)',
      },
      borderRadius: { xl2: '1.25rem' },
      keyframes: {
        progress: { from: { width: '0%' }, to: { width: '100%' } },
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        'marquee-rev': { from: { transform: 'translateX(-50%)' }, to: { transform: 'translateX(0)' } },
      },
      animation: {
        progress: 'progress 7s linear forwards',
        marquee: 'marquee 40s linear infinite',
        'marquee-rev': 'marquee-rev 46s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;

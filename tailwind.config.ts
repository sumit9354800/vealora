import type { Config } from 'tailwindcss';

/**
 * Vaelora design tokens.
 * Brand colours are defined once as CSS variables in app/globals.css
 * and referenced here, so changing a hex value there re-themes the whole site.
 */
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1.25rem', md: '2rem', xl: '3rem' },
      screens: { '2xl': '1440px' },
    },
    extend: {
      colors: {
        emerald: {
          DEFAULT: 'rgb(var(--emerald) / <alpha-value>)',
          90: 'rgb(var(--emerald-90) / <alpha-value>)',
          80: 'rgb(var(--emerald-80) / <alpha-value>)',
        },
        gold: {
          DEFAULT: 'rgb(var(--gold) / <alpha-value>)',
          dark: 'rgb(var(--gold-dark) / <alpha-value>)',
          20: 'rgb(var(--gold-20) / <alpha-value>)',
        },
        ivory: {
          DEFAULT: 'rgb(var(--ivory) / <alpha-value>)',
          dark: 'rgb(var(--ivory-dark) / <alpha-value>)',
        },
        charcoal: {
          DEFAULT: 'rgb(var(--charcoal) / <alpha-value>)',
          soft: 'rgb(var(--charcoal-soft) / <alpha-value>)',
        },
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        label: '0.2em',
        wide2: '0.3em',
      },
      borderRadius: {
        DEFAULT: '2px',
        sm: '2px',
      },
      transitionTimingFunction: {
        lux: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      transitionDuration: {
        400: '400ms',
        600: '600ms',
        900: '900ms',
      },
      keyframes: {
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
      },
      animation: {
        'fade-in': 'fade-in 500ms cubic-bezier(0.22,1,0.36,1) both',
      },
    },
  },
  plugins: [],
};

export default config;

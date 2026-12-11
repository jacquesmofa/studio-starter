import type { Config } from 'tailwindcss';

/**
 * Colours and fonts are CSS variables set in src/index.css (the design tokens).
 * A new client's look starts there: change the tokens, then the page layouts.
 */
const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { ink: v('ink'), paper: v('paper'), soft: v('soft'), line: v('line'), muted: v('muted'), brand: v('brand'), 'brand-ink': v('brand-ink'), accent: v('accent') },
      fontFamily: { display: 'var(--font-display)', sans: 'var(--font-body)' },
      borderRadius: { card: 'var(--radius)' },
    },
  },
  plugins: [],
} satisfies Config;

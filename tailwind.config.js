import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        page: 'var(--color-bg)',
        'page-alt': 'var(--color-bg-alt)',
        surface: 'var(--color-surface)',
        ink: 'var(--color-text)',
        muted: 'var(--color-text-muted)',
        accent: 'var(--color-accent)',
        'accent-soft': 'var(--color-accent-soft)',
        link: 'var(--color-link)',
        'link-hover': 'var(--color-link-hover)',
        line: 'var(--color-border)',
        'line-strong': 'var(--color-border-strong)',
        button: 'var(--color-button-bg)',
        'button-ink': 'var(--color-button-text)',
        'button-hover': 'var(--color-button-hover)',
        focus: 'var(--color-focus)',
      },
    },
  },
  plugins: [typography],
};

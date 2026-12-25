import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import type { AstroUserConfig } from 'astro';
import { defineConfig, fontProviders } from 'astro/config';
import searchIndex from './src/lib/search-index.ts';

type Font = NonNullable<AstroUserConfig['fonts']>[number];
const font = (name: string, cssVariable: `--${string}`, weights: [number, ...number[]], fallbacks: string[]): Font => ({
  provider: fontProviders.fontsource(),
  name,
  cssVariable,
  weights,
  styles: ['normal'],
  subsets: ['latin'],
  fallbacks,
});

export default defineConfig({
  site: 'https://teodev.cl',
  trailingSlash: 'always',
  integrations: [mdx(), sitemap({ filter: (url) => !url.endsWith('/search/') }), searchIndex()],
  vite: { plugins: [tailwindcss()] },
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' }, defaultColor: false },
  },
  fonts: [
    font('Outfit', '--typeface-outfit', [500], ['system-ui', 'sans-serif']),
    font('Figtree', '--typeface-figtree', [400, 600], ['system-ui', 'sans-serif']),
    font('IBM Plex Mono', '--typeface-mono', [400], ['ui-monospace', 'Consolas', 'monospace']),
  ],
});

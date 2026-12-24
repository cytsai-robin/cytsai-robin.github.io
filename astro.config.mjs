// @ts-check
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://cytsai-robin.github.io',
  devToolbar: { enabled: false },
  prefetch: { prefetchAll: true },
  vite: { plugins: [tailwindcss()] },
});

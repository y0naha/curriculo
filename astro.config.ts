import tailwind from '@astrojs/tailwind';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://y0naha.github.io',
  base: process.env.GITHUB_ACTIONS === 'true' ? '/curriculo' : '/',
  output: 'static',
  integrations: [tailwind()],
});

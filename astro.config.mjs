// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// BASE_PATH is set only for the GitHub Pages preview build (served under /<repo>/).
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  vite: {
    plugins: [tailwindcss()]
  }
});

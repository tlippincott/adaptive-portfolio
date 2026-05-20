// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://personal-website-eta-five-23.vercel.app',
  vite: {
    plugins: [tailwindcss()]
  }
});
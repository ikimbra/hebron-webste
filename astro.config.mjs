// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.hebron.ug',

  image: {
    // Hero and gallery photos are large; let Astro produce sensible widths.
    responsiveStyles: true,
  },

  integrations: [sitemap()],
});
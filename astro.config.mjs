import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

const siteUrl = process.env.PUBLIC_SITE_URL || 'https://alkanarakonsultan.com';

export default defineConfig({
  site: siteUrl,
  trailingSlash: 'always',
  output: 'server',
  adapter: cloudflare({
    imageService: 'compile',
    platformProxy: {
      enabled: true,
    },
  }),
});

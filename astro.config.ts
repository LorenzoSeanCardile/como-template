import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { business } from './src/settings.ts';

const [mainLang] = business.languages;

export default defineConfig({
  site: business.url,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: mainLang,
        locales: Object.fromEntries(business.languages.map((l) => [l, l])),
      },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});

import { business } from '../settings.ts';
// Drafts are kept out of Google by the noindex tag in Layout.astro, so crawling stays allowed.
export const GET = () => new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', business.url).href}\n`);

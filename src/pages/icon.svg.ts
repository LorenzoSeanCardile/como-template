import { business } from '../settings.ts';
// The browser tab icon: the first letter of the business on its main colour.
const { look, name } = business;
const letter = name[0].toUpperCase().replace(/[<&]/g, '');
const font = look.fonts === 'elegant' ? 'Didot, Georgia, serif' : 'Arial, sans-serif';
export const GET = () => new Response(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="${look.brand}"/><text x="32" y="46" font-family="${font}" font-size="42" font-weight="600" text-anchor="middle" fill="${look.accent}">${letter}</text></svg>`,
  { headers: { 'Content-Type': 'image/svg+xml' } },
);

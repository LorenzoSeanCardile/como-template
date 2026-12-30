import type { Business } from './types.ts';
import { findPhoto } from './photos.ts';

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Stops the build with a plain list of what is wrong. */
export function validate(b: Business) {
  const problems: string[] = [];
  const { brand, accent, paper, ink } = b.look;

  const badColour = Object.entries({ brand, accent, paper, ink }).filter(([, c]) => !/^#[\da-f]{6}$/i.test(c));
  for (const [name, c] of badColour) problems.push(`look.${name} must be a 6-digit colour like #1f3f3a (now "${c}")`);
  if (!badColour.length) {
    if (contrast(ink, paper) < 7) problems.push('Text is hard to read: make look.ink darker or look.paper lighter');
    if (contrast(brand, paper) < 4.5) problems.push('Buttons and links are hard to read: make look.brand darker');
    if (contrast(accent, brand) < 3) problems.push('look.accent is too close to look.brand');
  }
  if (b.form.on && (!b.form.action.startsWith('https://') || !b.form.privacyUrl))
    problems.push('The form is on, but form.action or form.privacyUrl is empty');

  if (b.live) {
    if (!/^\d{11}$/.test(b.vatNumber) || /^0+$/.test(b.vatNumber)) problems.push('vatNumber is missing or still the demo one (11 digits)');
    if (/000 ?0000/.test(b.phone)) problems.push('phone is still the demo number');
    if (/0{7}/.test(b.whatsapp)) problems.push('whatsapp is still the demo number');
    if (/example\.(com|org)/.test(JSON.stringify([b.url, b.email, b.booking, b.form]))) problems.push('An example.com address is still in url, email, booking or form');
    if (/esempio/i.test(b.address.street)) problems.push('address is still the demo one');
    if (b.show.reviews && b.reviews.some((r) => r.example)) problems.push('A sample review is still there: use real ones or set show.reviews to false');
    const needed = ['hero', 'about', ...(b.show.gallery ? b.gallery : []),
      ...(b.offer.layout === 'cards' ? b.offer.groups.flatMap((g) => g.items.map((i) => i.photo ?? '')) : [])];
    for (const name of new Set(needed)) {
      if (!name) problems.push('An item in offer has no photo name');
      else if (!findPhoto(name)) problems.push(`Photo missing: src/assets/photos/${name}.jpg`);
    }
  }

  if (problems.length) throw new Error(`\n\nThe site is not ready:\n${problems.map((p) => `  - ${p}`).join('\n')}\n`);
}

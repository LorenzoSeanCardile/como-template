import type { Business, Day, Item, Lang } from './types.ts';
import { t, ui } from './i18n.ts';

export function price(item: Item, lang: Lang): string {
  if (item.price === undefined) return '';
  const amount = new Intl.NumberFormat({ it: 'it-IT', en: 'en-IE', de: 'de-DE' }[lang], {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: Number.isInteger(item.price) ? 0 : 2,
  }).format(item.price);
  return item.priceFrom ? `${ui[lang].from} ${amount}` : amount;
}

const week: Day[] = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

/** One row per run of days with the same hours, for example "lunedì-venerdì 12:00-14:30". */
export function hoursRows(business: Business, lang: Lang) {
  const { days, closed } = ui[lang];
  const rows: { from: Day; to: Day; times: string[] }[] = [];
  for (const day of week) {
    const times = business.hours
      .filter((h) => h.days.includes(day))
      .map((h) => `${h.open}\u2013${h.close}`);
    if (!times.length) times.push(closed);
    const last = rows.at(-1);
    if (last && last.times.join() === times.join()) last.to = day;
    else rows.push({ from: day, to: day, times });
  }
  return rows.map((r) => ({ label: r.from === r.to ? days[r.from] : `${days[r.from]}\u2013${days[r.to]}`, times: r.times }));
}

export const telLink = (phone: string) => `tel:${phone.replace(/[^+\d]/g, '')}`;

export function mapLink({ name, address: a }: Business) {
  const query = `${name}, ${a.street}, ${a.postcode} ${a.town} ${a.province}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/** Contact buttons in order of importance. The first one is the main button. */
export function actions(business: Business, lang: Lang) {
  const list: { label: string; href: string }[] = [];
  if (business.booking) list.push({ label: t(business.booking.label, lang), href: business.booking.url });
  if (business.whatsapp) list.push({ label: ui[lang].whatsapp, href: `https://wa.me/${business.whatsapp}` });
  list.push({ label: ui[lang].call, href: telLink(business.phone) });
  return list;
}

/** The business details Google reads. */
export function structuredData(business: Business, lang: Lang) {
  const a = business.address;
  return {
    '@context': 'https://schema.org',
    '@type': business.schemaType,
    name: business.name,
    description: t(business.home.description, lang),
    url: business.url,
    telephone: business.phone,
    email: business.email,
    vatID: `IT${business.vatNumber}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: a.street,
      postalCode: a.postcode,
      addressLocality: a.town,
      addressRegion: a.province,
      addressCountry: 'IT',
    },
    openingHoursSpecification: business.hours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days.map((d) => ui.en.days[d]),
      opens: h.open,
      closes: h.close,
    })),
  };
}

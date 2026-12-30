import type { Business, Lang, Text } from './types.ts';

/** Returns the text in one language, and stops the build if a translation is missing. */
export function t(text: Text, lang: Lang): string {
  if (typeof text === 'string') return text;
  const value = text[lang];
  if (!value) {
    const hint = text.it ?? text.en ?? text.de ?? '(empty)';
    throw new Error(`Missing "${lang}" translation for: "${hint}". Add it, or remove "${lang}" from languages.`);
  }
  return value;
}

export type PageKey = 'home' | 'offer' | 'about' | 'contact';
export const pageKeys: PageKey[] = ['home', 'offer', 'about', 'contact'];

const offerSlugs: Record<Business['type'], Record<Lang, string>> = {
  bnb: { it: 'camere', en: 'rooms', de: 'zimmer' },
  restaurant: { it: 'menu', en: 'menu', de: 'speisekarte' },
  trade: { it: 'servizi', en: 'services', de: 'leistungen' },
  shop: { it: 'prodotti', en: 'products', de: 'produkte' },
};
const slugs: Record<'about' | 'contact', Record<Lang, string>> = {
  about: { it: 'chi-siamo', en: 'about', de: 'ueber-uns' },
  contact: { it: 'contatti', en: 'contact', de: 'kontakt' },
};

export function pageUrl(business: Business, page: PageKey, lang: Lang): string {
  const base = lang === business.languages[0] ? '/' : `/${lang}/`;
  if (page === 'home') return base;
  const slug = page === 'offer' ? offerSlugs[business.type][lang] : slugs[page][lang];
  return `${base}${slug}/`;
}

export const ui = {
  it: {
    home: 'Home', about: 'Chi siamo', contact: 'Contatti', menu: 'Menu', closeMenu: 'Chiudi', language: 'Lingua',
    offer: { bnb: 'Camere', restaurant: 'Menu', trade: 'Servizi', shop: 'Prodotti' },
    seeOffer: { bnb: 'Vedi tutte le camere', restaurant: 'Vedi il menu', trade: 'Vedi servizi e prezzi', shop: 'Vedi i prodotti' },
    whatsapp: 'Scrivici su WhatsApp', call: 'Chiama', email: 'Manda una email', map: 'Apri in Google Maps', where: 'Dove siamo',
    from: 'da', closed: 'chiuso', reviews: 'Cosa dicono di noi', example: 'Recensione di esempio', photos: 'Fotografie',
    photo: 'Foto', skip: 'Vai al contenuto', formTitle: 'Scrivici da qui', name: 'Nome', message: 'Messaggio', send: 'Invia il messaggio',
    privacy: 'Inviando accetti che usiamo questi dati per risponderti.', privacyLink: 'Informativa privacy', vat: 'P.IVA',
    notFound: 'Questa pagina non c’è', notFoundText: 'Forse il link è vecchio. Dalla home trovi tutto.', backHome: 'Torna alla home',
    days: { Mo: 'lunedì', Tu: 'martedì', We: 'mercoledì', Th: 'giovedì', Fr: 'venerdì', Sa: 'sabato', Su: 'domenica' },
  },
  en: {
    home: 'Home', about: 'About', contact: 'Contact', menu: 'Menu', closeMenu: 'Close', language: 'Language',
    offer: { bnb: 'Rooms', restaurant: 'Menu', trade: 'Services', shop: 'Products' },
    seeOffer: { bnb: 'See all the rooms', restaurant: 'See the menu', trade: 'See services and prices', shop: 'See the products' },
    whatsapp: 'Message us on WhatsApp', call: 'Call', email: 'Send an email', map: 'Open in Google Maps', where: 'Where we are',
    from: 'from', closed: 'closed', reviews: 'What people say about us', example: 'Sample review', photos: 'Photographs',
    photo: 'Photo', skip: 'Skip to content', formTitle: 'Write to us here', name: 'Name', message: 'Message', send: 'Send the message',
    privacy: 'By sending this you agree that we use these details to reply to you.', privacyLink: 'Privacy policy', vat: 'VAT no.',
    notFound: 'This page isn’t here', notFoundText: 'The link may be old. Everything is on the home page.', backHome: 'Back to the home page',
    days: { Mo: 'Monday', Tu: 'Tuesday', We: 'Wednesday', Th: 'Thursday', Fr: 'Friday', Sa: 'Saturday', Su: 'Sunday' },
  },
  de: {
    home: 'Start', about: 'Über uns', contact: 'Kontakt', menu: 'Menü', closeMenu: 'Schließen', language: 'Sprache',
    offer: { bnb: 'Zimmer', restaurant: 'Speisekarte', trade: 'Leistungen', shop: 'Produkte' },
    seeOffer: { bnb: 'Alle Zimmer ansehen', restaurant: 'Zur Speisekarte', trade: 'Leistungen und Preise', shop: 'Zu den Produkten' },
    whatsapp: 'Per WhatsApp schreiben', call: 'Anrufen', email: 'E-Mail senden', map: 'In Google Maps öffnen', where: 'So finden Sie uns',
    from: 'ab', closed: 'geschlossen', reviews: 'Das sagt man über uns', example: 'Beispielbewertung', photos: 'Fotos',
    photo: 'Foto', skip: 'Zum Inhalt', formTitle: 'Schreiben Sie uns hier', name: 'Name', message: 'Nachricht', send: 'Nachricht senden',
    privacy: 'Mit dem Absenden stimmen Sie zu, dass wir diese Angaben für unsere Antwort verwenden.', privacyLink: 'Datenschutz', vat: 'USt-IdNr.',
    notFound: 'Diese Seite gibt es nicht', notFoundText: 'Vielleicht ist der Link veraltet. Auf der Startseite finden Sie alles.', backHome: 'Zur Startseite',
    days: { Mo: 'Montag', Tu: 'Dienstag', We: 'Mittwoch', Th: 'Donnerstag', Fr: 'Freitag', Sa: 'Samstag', Su: 'Sonntag' },
  },
} as const;

import type { Business } from '../lib/types.ts';

// SAMPLE: an invented silk shop. Name, address, numbers and prices are not real.
const business: Business = {
  live: false,
  draftNotice: {
    it: 'Sito dimostrativo: questa attività è inventata.',
    en: 'Demo site: this business is invented.',
    de: 'Demo-Website: Dieser Betrieb ist erfunden.',
  },
  type: 'shop',
  schemaType: 'ClothingStore',
  url: 'https://example.com',
  languages: ['it', 'en'], // add 'de' to switch German on
  name: 'Bottega della Filanda',
  vatNumber: '00000000000',
  address: { street: 'Via dell’Esempio 1', postcode: '22100', town: 'Como', province: 'CO' },
  phone: '+39 031 000 0000',
  email: 'ciao@example.com',
  whatsapp: '390000000000',
  booking: null,
  form: { on: false, action: '', privacyUrl: '' },
  look: { fonts: 'elegant', brand: '#7a2136', accent: '#f2c9b8', paper: '#f7f7f5', ink: '#24171a' },
  hoursTitle: { it: 'Orari', en: 'Opening hours', de: 'Öffnungszeiten' },
  hours: [
    { days: ['Tu', 'We', 'Th', 'Fr', 'Sa'], open: '10:00', close: '13:00' },
    { days: ['Tu', 'We', 'Th', 'Fr', 'Sa'], open: '15:00', close: '19:00' },
  ],
  home: {
    title: {
      it: 'Bottega della Filanda | Seta a Como',
      en: 'Bottega della Filanda | Silk in Como',
      de: 'Bottega della Filanda | Seide in Como',
    },
    description: {
      it: 'Negozio di foulard e cravatte in seta a Como. Aperto da martedì a sabato.',
      en: 'A silk scarf and tie shop in Como. Open Tuesday to Saturday.',
      de: 'Geschäft für Seidentücher und Krawatten in Como. Dienstag bis Samstag geöffnet.',
    },
    tagline: {
      it: 'Foulard e cravatte in seta, stampati a pochi chilometri dal negozio.',
      en: 'Silk scarves and ties, printed a few kilometres from the shop.',
      de: 'Seidentücher und Krawatten, wenige Kilometer vom Geschäft bedruckt.',
    },
    introTitle: {
      it: 'Prima si tocca, poi si sceglie',
      en: 'Touch first, then choose',
      de: 'Erst fühlen, dann wählen',
    },
    intro: {
      it: 'Il twill tiene il nodo, il crêpe scivola. In negozio li mettiamo uno accanto all’altro.',
      en: 'Twill holds a knot, crêpe slips. In the shop we lay them side by side.',
      de: 'Twill hält den Knoten, Crêpe gleitet. Im Geschäft legen wir beide nebeneinander.',
    },
    facts: [
      {
        label: { it: 'Orlo', en: 'Hem', de: 'Saum' },
        text: {
          it: 'Arrotolato a mano. Lo riconosci perché non è mai perfettamente dritto.',
          en: 'Rolled by hand. You can tell because it is never perfectly straight.',
          de: 'Von Hand gerollt. Man erkennt es daran, dass er nie ganz gerade ist.',
        },
      },
      {
        label: { it: 'Lavaggio', en: 'Washing', de: 'Pflege' },
        text: {
          it: 'In acqua fredda, da solo. Ti diamo le istruzioni scritte.',
          en: 'In cold water, on its own. We give you written instructions.',
          de: 'Einzeln in kaltem Wasser. Sie bekommen eine schriftliche Anleitung.',
        },
      },
    ],
  },
  offer: {
    layout: 'cards',
    title: { it: 'Cosa trovi in negozio', en: 'What’s in the shop', de: 'Das finden Sie im Geschäft' },
    intro: {
      it: 'I disegni cambiano spesso. Scrivici se cerchi un colore preciso e ti mandiamo le foto.',
      en: 'The patterns change often. Message us if you want a particular colour and we’ll send photos.',
      de: 'Die Muster wechseln oft. Schreiben Sie uns, wenn Sie eine bestimmte Farbe suchen, dann schicken wir Fotos.',
    },
    groups: [
      {
        items: [
          {
            name: { it: 'Foulard da 90 cm', en: '90 cm scarf', de: 'Seidentuch, 90 cm' },
            text: {
              it: 'Twill di seta con orlo a mano.',
              en: 'Silk twill with a hand-rolled hem.',
              de: 'Seidentwill mit handgerolltem Saum.',
            },
            price: 120,
            priceFrom: true,
            photo: 'product-scarf',
          },
          {
            name: { it: 'Cravatta', en: 'Tie', de: 'Krawatte' },
            text: {
              it: 'Seta stampata, larga 8 cm.',
              en: 'Printed silk, 8 cm wide.',
              de: 'Bedruckte Seide, 8 cm breit.',
            },
            price: 75,
            photo: 'product-tie',
          },
        ],
      },
    ],
  },
  about: {
    title: { it: 'Dietro il banco', en: 'Behind the counter', de: 'Hinter der Theke' },
    paragraphs: [
      {
        it: 'Il negozio è una stanza sola con un tavolo lungo, dove apriamo i foulard per intero.',
        en: 'The shop is a single room with a long table, where we open the scarves out in full.',
        de: 'Das Geschäft ist ein einziger Raum mit einem langen Tisch, auf dem wir die Tücher ganz ausbreiten.',
      },
      {
        it: 'Questo testo è un esempio. Qui il cliente racconta chi è, da quando lavora e un dettaglio che lo distingue.',
        en: 'This text is a sample. Here the client says who they are, how long they have worked and one detail that sets them apart.',
        de: 'Dieser Text ist ein Beispiel. Hier erzählt der Kunde, wer er ist, seit wann er arbeitet und was ihn auszeichnet.',
      },
    ],
  },
  photos: {
    hero: {
      it: 'foulard aperti sul tavolo',
      en: 'scarves open on the table',
      de: 'ausgebreitete Tücher auf dem Tisch',
    },
    about: {
      it: 'la proprietaria al banco',
      en: 'the owner at the counter',
      de: 'die Inhaberin an der Theke',
    },
    'product-scarf': { it: 'un foulard annodato', en: 'a knotted scarf', de: 'ein geknotetes Tuch' },
    'product-tie': { it: 'una cravatta stampata', en: 'a printed tie', de: 'eine bedruckte Krawatte' },
    'gallery-1': { it: 'la vetrina', en: 'the shop window', de: 'das Schaufenster' },
    'gallery-2': { it: 'un orlo fatto a mano', en: 'a hand-rolled hem', de: 'ein handgerollter Saum' },
  },
  gallery: ['gallery-1', 'gallery-2'],
  reviews: [
    {
      example: true,
      author: '',
      source: '',
      text: {
        it: 'Qui va una recensione vera, copiata parola per parola e con il permesso di chi l’ha scritta.',
        en: 'A real review goes here, copied word for word with the writer’s permission.',
        de: 'Hier steht eine echte Bewertung, wörtlich übernommen und mit Erlaubnis.',
      },
    },
  ],
  contact: {
    title: {
      it: 'Passa o scrivi',
      en: 'Drop in or message us',
      de: 'Kommen Sie vorbei oder schreiben Sie',
    },
    intro: {
      it: 'Spediamo in Italia. Per l’estero scrivici prima.',
      en: 'We ship within Italy. For other countries, message us first.',
      de: 'Wir versenden innerhalb Italiens. Für andere Länder schreiben Sie uns bitte vorher.',
    },
  },
  show: { facts: true, gallery: true, reviews: false },
};

export default business;

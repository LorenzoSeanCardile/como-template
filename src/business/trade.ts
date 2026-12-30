import type { Business } from '../lib/types.ts';

// SAMPLE: an invented plumber. Name, address, numbers and prices are not real.
const business: Business = {
  live: false,
  draftNotice: {
    it: 'Sito dimostrativo: questa attività è inventata.',
    en: 'Demo site: this business is invented.',
    de: 'Demo-Website: Dieser Betrieb ist erfunden.',
  },
  type: 'trade',
  schemaType: 'Plumber',
  url: 'https://example.com',
  languages: ['it', 'en'], // add 'de' to switch German on
  name: 'Idraulica Goccia Ferma',
  vatNumber: '00000000000',
  address: { street: 'Via dell’Esempio 1', postcode: '22100', town: 'Como', province: 'CO' },
  phone: '+39 031 000 0000',
  email: 'ciao@example.com',
  whatsapp: '390000000000',
  booking: null,
  form: { on: false, action: '', privacyUrl: '' },
  look: { fonts: 'plain', brand: '#12406b', accent: '#ffb454', paper: '#f4f6f8', ink: '#101b26' },
  hoursTitle: { it: 'Orari', en: 'Opening hours', de: 'Öffnungszeiten' },
  hours: [
    { days: ['Mo', 'Tu', 'We', 'Th', 'Fr'], open: '8:00', close: '18:00' },
    { days: ['Sa'], open: '8:00', close: '12:00' },
  ],
  hoursNote: {
    it: 'Per una perdita in corso chiama, anche fuori orario.',
    en: 'If something is leaking right now, call us, even outside these hours.',
    de: 'Bei einem akuten Wasserschaden rufen Sie an, auch außerhalb der Zeiten.',
  },
  home: {
    title: {
      it: 'Idraulica Goccia Ferma | Idraulico a Como',
      en: 'Idraulica Goccia Ferma | Plumber in Como',
      de: 'Idraulica Goccia Ferma | Klempner in Como',
    },
    description: {
      it: 'Idraulico a Como: riparazioni, caldaie e bagni. Prezzi di partenza scritti sul sito.',
      en: 'Plumber in Como for repairs, boilers and bathrooms. Starting prices are on the site.',
      de: 'Klempner in Como für Reparaturen, Heizkessel und Bäder. Startpreise stehen auf der Website.',
    },
    tagline: {
      it: 'Riparazioni, caldaie e bagni a Como e dintorni. I prezzi di partenza li trovi qui.',
      en: 'Repairs, boilers and bathrooms in and around Como. Starting prices are right here.',
      de: 'Reparaturen, Heizkessel und Bäder in und um Como. Die Startpreise finden Sie hier.',
    },
    introTitle: { it: 'Come lavoriamo', en: 'How we work', de: 'So arbeiten wir' },
    intro: {
      it: 'Mandaci una foto del problema su WhatsApp. Spesso basta per dirti cosa serve e quanto può costare.',
      en: 'Send us a photo of the problem on WhatsApp. It is often enough to tell you what’s needed and roughly what it costs.',
      de: 'Schicken Sie uns per WhatsApp ein Foto vom Problem. Oft reicht das für eine erste Einschätzung samt Preis.',
    },
    facts: [
      {
        label: { it: 'Prima', en: 'First', de: 'Zuerst' },
        text: {
          it: 'Foto o telefonata, e fissiamo il giorno.',
          en: 'A photo or a call, and we set a day.',
          de: 'Foto oder Anruf, dann vereinbaren wir einen Termin.',
        },
      },
      {
        label: { it: 'Poi', en: 'Then', de: 'Dann' },
        text: {
          it: 'Sopralluogo e preventivo scritto.',
          en: 'A visit and a written quote.',
          de: 'Besichtigung und schriftlicher Kostenvoranschlag.',
        },
      },
      {
        label: { it: 'Alla fine', en: 'At the end', de: 'Am Ende' },
        text: {
          it: 'Proviamo tutto con te prima di andare via.',
          en: 'We test everything with you before we leave.',
          de: 'Wir prüfen alles gemeinsam mit Ihnen, bevor wir gehen.',
        },
      },
    ],
  },
  offer: {
    layout: 'list',
    title: { it: 'Servizi e prezzi', en: 'Services and prices', de: 'Leistungen und Preise' },
    intro: {
      it: 'Sono prezzi di partenza. Il totale lo scriviamo nel preventivo, prima di cominciare.',
      en: 'These are starting prices. We write the total in the quote before we begin.',
      de: 'Das sind Startpreise. Die Gesamtsumme steht im Kostenvoranschlag, bevor wir beginnen.',
    },
    groups: [
      {
        name: { it: 'Riparazioni', en: 'Repairs', de: 'Reparaturen' },
        items: [
          {
            name: { it: 'Uscita e prima ora', en: 'Call-out and first hour', de: 'Anfahrt und erste Stunde' },
            price: 60,
            priceFrom: true,
          },
          {
            name: { it: 'Ore successive', en: 'Further hours', de: 'Weitere Stunden' },
            price: 40,
            unit: { it: 'all’ora', en: 'an hour', de: 'pro Stunde' },
          },
          {
            name: { it: 'Scarico intasato', en: 'Blocked drain', de: 'Verstopfter Abfluss' },
            text: { it: 'Lavello, doccia o wc.', en: 'Sink, shower or toilet.', de: 'Spüle, Dusche oder WC.' },
            price: 80,
            priceFrom: true,
          },
        ],
      },
      {
        name: { it: 'Impianti', en: 'Installations', de: 'Installationen' },
        items: [
          {
            name: {
              it: 'Controllo annuale della caldaia',
              en: 'Yearly boiler service',
              de: 'Jährliche Kesselwartung',
            },
            price: 90,
            priceFrom: true,
          },
          {
            name: { it: 'Rifacimento del bagno', en: 'New bathroom', de: 'Neues Bad' },
            text: {
              it: 'Prezzo dopo il sopralluogo.',
              en: 'Priced after a visit.',
              de: 'Preis nach Besichtigung.',
            },
          },
        ],
      },
    ],
  },
  about: {
    title: {
      it: 'Chi ti suona al campanello',
      en: 'Who will be at your door',
      de: 'Wer bei Ihnen klingelt',
    },
    paragraphs: [
      {
        it: 'Siamo due fratelli con un furgone. Chi risponde al telefono è chi poi viene a casa.',
        en: 'We are two brothers with one van. Whoever answers the phone is the one who comes round.',
        de: 'Wir sind zwei Brüder mit einem Lieferwagen. Wer ans Telefon geht, kommt auch vorbei.',
      },
      {
        it: 'Questo testo è un esempio. Qui il cliente racconta chi è, da quando lavora e un dettaglio che lo distingue.',
        en: 'This text is a sample. Here the client says who they are, how long they have worked and one detail that sets them apart.',
        de: 'Dieser Text ist ein Beispiel. Hier erzählt der Kunde, wer er ist, seit wann er arbeitet und was ihn auszeichnet.',
      },
    ],
  },
  photos: {
    hero: { it: 'un bagno finito', en: 'a finished bathroom', de: 'ein fertiges Bad' },
    about: {
      it: 'i due fratelli e il furgone',
      en: 'the two brothers and the van',
      de: 'die zwei Brüder mit dem Lieferwagen',
    },
    'gallery-1': {
      it: 'una caldaia installata',
      en: 'an installed boiler',
      de: 'ein installierter Heizkessel',
    },
    'gallery-2': { it: 'un lavoro in corso', en: 'a job under way', de: 'eine laufende Arbeit' },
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
    title: { it: 'Cosa si è rotto?', en: 'What’s broken?', de: 'Was ist kaputt?' },
    intro: {
      it: 'Una foto su WhatsApp ci aiuta a portare subito i pezzi giusti.',
      en: 'A photo on WhatsApp helps us bring the right parts first time.',
      de: 'Ein Foto per WhatsApp hilft uns, gleich die richtigen Teile mitzubringen.',
    },
  },
  show: { facts: true, gallery: true, reviews: false },
};

export default business;

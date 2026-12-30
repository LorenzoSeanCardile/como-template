import type { Business } from '../lib/types.ts';

// SAMPLE: an invented restaurant. Name, address, numbers and prices are not real.
const business: Business = {
  live: false,
  draftNotice: {
    it: 'Sito dimostrativo: questa attività è inventata.',
    en: 'Demo site: this business is invented.',
    de: 'Demo-Website: Dieser Betrieb ist erfunden.',
  },
  type: 'restaurant',
  schemaType: 'Restaurant',
  url: 'https://example.com',
  languages: ['it', 'en'], // add 'de' to switch German on
  name: 'Osteria del Lavello',
  vatNumber: '00000000000',
  address: { street: 'Via dell’Esempio 1', postcode: '22100', town: 'Como', province: 'CO' },
  phone: '+39 031 000 0000',
  email: 'ciao@example.com',
  whatsapp: '390000000000',
  booking: {
    url: 'https://example.com/',
    label: { it: 'Prenota un tavolo', en: 'Book a table', de: 'Tisch reservieren' },
  },
  form: { on: false, action: '', privacyUrl: '' },
  look: { fonts: 'elegant', brand: '#3a2a4d', accent: '#f0b85c', paper: '#f6f5f8', ink: '#1d1626' },
  hoursTitle: { it: 'Orari', en: 'Opening hours', de: 'Öffnungszeiten' },
  hours: [
    { days: ['We', 'Th', 'Fr', 'Sa', 'Su'], open: '12:00', close: '14:30' },
    { days: ['We', 'Th', 'Fr', 'Sa'], open: '19:00', close: '22:30' },
  ],
  hoursNote: {
    it: 'La cucina chiude mezz’ora prima.',
    en: 'The kitchen closes half an hour earlier.',
    de: 'Die Küche schließt eine halbe Stunde früher.',
  },
  home: {
    title: {
      it: 'Osteria del Lavello | Cucina di lago a Como',
      en: 'Osteria del Lavello | Lake cooking in Como',
      de: 'Osteria del Lavello | Seeküche in Como',
    },
    description: {
      it: 'Osteria a Como con pesce di lago, polenta e un menu corto. Aperta da mercoledì a domenica.',
      en: 'An osteria in Como serving lake fish and polenta from a short menu. Open Wednesday to Sunday.',
      de: 'Osteria in Como mit Seefisch, Polenta und kleiner Karte. Mittwoch bis Sonntag geöffnet.',
    },
    tagline: {
      it: 'Pesce di lago, polenta e un menu che sta in una pagina.',
      en: 'Lake fish, polenta and a menu that fits on one page.',
      de: 'Seefisch, Polenta und eine Karte, die auf eine Seite passt.',
    },
    introTitle: {
      it: 'Cuciniamo quello che c’è',
      en: 'We cook what there is',
      de: 'Wir kochen, was es gibt',
    },
    intro: {
      it: 'Se il lavarello non è arrivato, non è in menu. Al telefono ti diciamo cosa c’è stasera.',
      en: 'If the whitefish didn’t come in, it isn’t on the menu. Call and we’ll tell you what’s on tonight.',
      de: 'Wenn keine Felchen gekommen sind, stehen sie nicht auf der Karte. Am Telefon sagen wir Ihnen, was es heute gibt.',
    },
    facts: [
      {
        label: { it: 'Mercoledì', en: 'Wednesday', de: 'Mittwoch' },
        text: {
          it: 'Polenta uncia, solo a cena.',
          en: 'Polenta uncia, dinner only.',
          de: 'Polenta uncia, nur abends.',
        },
      },
      {
        label: { it: 'Venerdì', en: 'Friday', de: 'Freitag' },
        text: {
          it: 'Lavarello alla griglia, finché c’è.',
          en: 'Grilled lake whitefish, until it runs out.',
          de: 'Gegrillte Felchen, solange der Vorrat reicht.',
        },
      },
      {
        label: { it: 'Domenica', en: 'Sunday', de: 'Sonntag' },
        text: {
          it: 'Solo pranzo. Conviene prenotare entro il venerdì.',
          en: 'Lunch only. Best to book by Friday.',
          de: 'Nur mittags. Am besten bis Freitag reservieren.',
        },
      },
    ],
  },
  offer: {
    layout: 'list',
    title: { it: 'Il menu di questa settimana', en: 'This week’s menu', de: 'Die Karte dieser Woche' },
    intro: {
      it: 'Il menu cambia il mercoledì. Per allergie e intolleranze chiedi a noi prima di ordinare.',
      en: 'The menu changes on Wednesdays. For allergies and intolerances, ask us before ordering.',
      de: 'Die Karte wechselt mittwochs. Bei Allergien und Unverträglichkeiten fragen Sie uns bitte vor der Bestellung.',
    },
    groups: [
      {
        name: { it: 'Antipasti', en: 'Starters', de: 'Vorspeisen' },
        items: [
          {
            name: { it: 'Missoltini con polenta', en: 'Missoltini with polenta', de: 'Missoltini mit Polenta' },
            text: {
              it: 'Agoni essiccati, aceto e olio del lago.',
              en: 'Sun-dried shad, vinegar and lake olive oil.',
              de: 'Getrocknete Finte, Essig und Olivenöl vom See.',
            },
            price: 13,
          },
          {
            name: { it: 'Lavarello in carpione', en: 'Lake whitefish in carpione', de: 'Felchen in Carpione' },
            text: {
              it: 'Fritto e marinato con cipolla e aceto.',
              en: 'Fried, then marinated with onion and vinegar.',
              de: 'Gebraten und in Zwiebeln und Essig mariniert.',
            },
            price: 12,
          },
        ],
      },
      {
        name: { it: 'Primi e secondi', en: 'Mains', de: 'Hauptgerichte' },
        items: [
          {
            name: {
              it: 'Riso e filetti di pesce persico',
              en: 'Rice with perch fillets',
              de: 'Reis mit Barschfilets',
            },
            text: {
              it: 'Burro, salvia e filetti dorati.',
              en: 'Butter, sage and golden fillets.',
              de: 'Butter, Salbei und goldbraune Filets.',
            },
            price: 19,
          },
          {
            name: 'Pizzoccheri',
            text: {
              it: 'Grano saraceno, verze, patate e formaggio.',
              en: 'Buckwheat pasta, cabbage, potatoes and cheese.',
              de: 'Buchweizennudeln, Wirsing, Kartoffeln und Käse.',
            },
            price: 15,
          },
        ],
      },
      {
        name: { it: 'Dolci', en: 'Desserts', de: 'Desserts' },
        items: [
          {
            name: 'Miascia',
            text: {
              it: 'Torta di pane con mele e uvetta.',
              en: 'Bread cake with apples and raisins.',
              de: 'Brotkuchen mit Äpfeln und Rosinen.',
            },
            price: 6.5,
          },
        ],
      },
    ],
    note: { it: 'Coperto 2,50 €.', en: 'Cover charge €2.50.', de: 'Gedeck 2,50 €.' },
  },
  about: {
    title: {
      it: 'In cucina e in sala',
      en: 'In the kitchen and out front',
      de: 'In Küche und Gastraum',
    },
    paragraphs: [
      {
        it: 'Siamo in tre, la sala ha ventotto posti e chi cucina viene a chiederti com’era.',
        en: 'There are three of us and twenty-eight seats, and the cook comes out to ask how it was.',
        de: 'Wir sind zu dritt, haben achtundzwanzig Plätze, und wer kocht, fragt selbst, wie es war.',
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
      it: 'la sala apparecchiata',
      en: 'the dining room, tables set',
      de: 'der gedeckte Gastraum',
    },
    about: {
      it: 'chi cucina, davanti ai fornelli',
      en: 'the cook at the stove',
      de: 'die Köchin am Herd',
    },
    'gallery-1': { it: 'riso e pesce persico', en: 'rice with perch', de: 'Reis mit Barsch' },
    'gallery-2': { it: 'il banco dei vini', en: 'the wine counter', de: 'die Weintheke' },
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
    title: { it: 'Prenota o chiedi', en: 'Book or ask', de: 'Reservieren oder fragen' },
    intro: {
      it: 'Per gruppi sopra le otto persone chiamaci, così teniamo i tavoli vicini.',
      en: 'For groups of more than eight, call us so we can keep the tables together.',
      de: 'Bei Gruppen ab neun Personen rufen Sie bitte an, dann stellen wir die Tische zusammen.',
    },
  },
  show: { facts: true, gallery: true, reviews: false },
};

export default business;

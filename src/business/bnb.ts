import type { Business } from '../lib/types.ts';

// SAMPLE: an invented B&B. Name, address, numbers and reviews are not real.
const business: Business = {
  live: false,
  draftNotice: {
    it: 'Sito dimostrativo: questa attività è inventata.',
    en: 'Demo site: this business is invented.',
    de: 'Demo-Website: Dieser Betrieb ist erfunden.',
  },

  type: 'bnb',
  schemaType: 'BedAndBreakfast',
  url: 'https://example.com',
  languages: ['it', 'en'], // add 'de' to switch German on

  name: 'Casa dei Due Venti',
  vatNumber: '00000000000',
  address: { street: 'Via dell’Esempio 1', postcode: '22100', town: 'Como', province: 'CO' },
  phone: '+39 031 000 0000',
  email: 'ciao@example.com',

  whatsapp: '390000000000',
  booking: { url: 'https://example.com/', label: { it: 'Controlla le date', en: 'Check dates', de: 'Verfügbarkeit prüfen' } },
  form: { on: false, action: '', privacyUrl: '' },

  look: { fonts: 'elegant', brand: '#1f4a43', accent: '#e8c65a', paper: '#f3f6f4', ink: '#15211f' },

  hoursTitle: { it: 'Orario di arrivo', en: 'Arrival times', de: 'Anreise' },
  hours: [{ days: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'], open: '15:00', close: '20:00' }],
  hoursNote: {
    it: 'Arrivi più tardi? Scrivici prima e ti aspettiamo.',
    en: 'Arriving later? Message us first and we will wait up.',
    de: 'Sie kommen später an? Schreiben Sie uns vorher, dann warten wir auf Sie.',
  },

  home: {
    title: { it: 'Casa dei Due Venti | B&B sul lago a Como', en: 'Casa dei Due Venti | Lakeside B&B in Como', de: 'Casa dei Due Venti | B&B am See in Como' },
    description: {
      it: 'B&B con tre camere a Como, colazione in terrazza e approdo del battello a cinque minuti a piedi.',
      en: 'A three-room B&B in Como with breakfast on the terrace and the ferry landing five minutes away on foot.',
      de: 'B&B mit drei Zimmern in Como, Frühstück auf der Terrasse und Schiffsanleger in fünf Gehminuten.',
    },
    tagline: {
      it: 'Tre camere affacciate sul lago di Como, con la colazione in terrazza.',
      en: 'Three rooms facing Lake Como, with breakfast on the terrace.',
      de: 'Drei Zimmer mit Blick auf den Comer See und Frühstück auf der Terrasse.',
    },
    introTitle: { it: 'Qui la giornata la decide il vento', en: 'Here the wind sets the day', de: 'Hier bestimmt der Wind den Tag' },
    intro: {
      it: 'Il Tivano scende da nord al mattino, la Breva risale da sud nel pomeriggio. I pescatori ci regolavano le uscite. Noi ci regoliamo le persiane e l’ora della colazione.',
      en: 'The Tivano comes down from the north in the morning, the Breva climbs from the south in the afternoon. Fishermen planned their trips by them. We use them for the shutters and for breakfast.',
      de: 'Morgens weht der Tivano von Norden, nachmittags die Breva von Süden. Die Fischer richteten ihre Ausfahrten danach. Wir richten die Fensterläden und das Frühstück danach.',
    },
    facts: [
      { label: '8:00', text: { it: 'Colazione in terrazza, riparata dal Tivano. In inverno accanto alla stufa.', en: 'Breakfast on the terrace, sheltered from the Tivano. In winter, by the stove.', de: 'Frühstück auf der Terrasse, geschützt vor dem Tivano. Im Winter am Ofen.' } },
      { label: '10:30', text: { it: 'Check-out. I bagagli possono restare da noi fino a sera.', en: 'Check-out. Your bags can stay with us until the evening.', de: 'Check-out. Ihr Gepäck kann bis zum Abend bei uns bleiben.' } },
      { label: '15:00', text: { it: 'Check-in, quando la Breva rinfresca le camere a sud.', en: 'Check-in, when the Breva cools the rooms on the south side.', de: 'Check-in, wenn die Breva die Südzimmer kühlt.' } },
    ],
  },

  offer: {
    layout: 'cards',
    title: { it: 'Tre camere, ognuna con il suo vento', en: 'Three rooms, each with its own wind', de: 'Drei Zimmer, jedes mit seinem Wind' },
    intro: {
      it: 'La colazione è compresa. Il prezzo cambia con la stagione, la tassa di soggiorno si paga a parte.',
      en: 'Breakfast is included. Prices change with the season and the city tax is paid separately.',
      de: 'Das Frühstück ist inbegriffen. Der Preis hängt von der Saison ab, die Kurtaxe kommt hinzu.',
    },
    groups: [
      {
        items: [
          {
            name: 'Tivano', price: 110, priceFrom: true, unit: { it: 'a notte', en: 'a night', de: 'pro Nacht' }, photo: 'room-tivano',
            text: { it: 'La più luminosa al mattino. Due finestre a nord sulle montagne e un tavolo per scrivere.', en: 'The brightest in the morning. Two north windows onto the mountains and a table to write at.', de: 'Morgens das hellste Zimmer. Zwei Nordfenster mit Bergblick und ein Schreibtisch.' },
            details: [{ it: '2 persone', en: 'Sleeps 2', de: '2 Personen' }, { it: 'letto matrimoniale', en: 'double bed', de: 'Doppelbett' }],
          },
          {
            name: 'Breva', price: 140, priceFrom: true, unit: { it: 'a notte', en: 'a night', de: 'pro Nacht' }, photo: 'room-breva',
            text: { it: 'Balcone a sud sull’acqua. Nel pomeriggio basta aprire la porta e l’aria fa il resto.', en: 'A south balcony over the water. In the afternoon, open the door and the breeze does the rest.', de: 'Südbalkon über dem Wasser. Nachmittags genügt eine offene Tür.' },
            details: [{ it: '2 persone', en: 'Sleeps 2', de: '2 Personen' }, { it: 'balcone', en: 'balcony', de: 'Balkon' }],
          },
          {
            name: 'Menaggino', price: 165, priceFrom: true, unit: { it: 'a notte', en: 'a night', de: 'pro Nacht' }, photo: 'room-menaggino',
            text: { it: 'Prende il nome dal vento dei temporali. È al secondo piano, sotto il tetto, con posto per la famiglia.', en: 'Named after the storm wind. It is on the second floor under the roof, with space for a family.', de: 'Benannt nach dem Gewitterwind. Im zweiten Stock unter dem Dach, mit Platz für die Familie.' },
            details: [{ it: '4 persone', en: 'Sleeps 4', de: '4 Personen' }, { it: 'senza ascensore', en: 'no lift', de: 'kein Aufzug' }],
          },
        ],
      },
    ],
    note: { it: 'Cancellazione gratuita fino a 7 giorni prima dell’arrivo.', en: 'Free cancellation up to 7 days before arrival.', de: 'Kostenlose Stornierung bis 7 Tage vor der Anreise.' },
  },

  about: {
    title: { it: 'La casa e chi la abita', en: 'The house and who lives in it', de: 'Das Haus und seine Bewohner' },
    paragraphs: [
      { it: 'Al piano terra abitiamo noi, sopra ci sono le tre camere degli ospiti.', en: 'We live on the ground floor, and the three guest rooms are above us.', de: 'Wir wohnen im Erdgeschoss, darüber liegen die drei Gästezimmer.' },
      { it: 'Questo testo è un esempio. Qui il cliente racconta chi è, da quando è aperto e una cosa della casa che si nota appena entrati.', en: 'This text is a sample. Here the client says who they are, when they opened and one thing you notice about the house as you walk in.', de: 'Dieser Text ist ein Beispiel. Hier erzählt der Kunde, wer er ist, seit wann es den Betrieb gibt und was im Haus sofort auffällt.' },
    ],
  },

  photos: {
    hero: { it: 'la terrazza sul lago', en: 'the terrace on the lake', de: 'die Terrasse am See' },
    about: { it: 'i proprietari davanti a casa', en: 'the owners outside the house', de: 'die Besitzer vor dem Haus' },
    'room-tivano': { it: 'la camera Tivano al mattino', en: 'the Tivano room in the morning', de: 'das Zimmer Tivano am Morgen' },
    'room-breva': { it: 'il balcone della camera Breva', en: 'the balcony of the Breva room', de: 'der Balkon des Zimmers Breva' },
    'room-menaggino': { it: 'la camera Menaggino sotto il tetto', en: 'the Menaggino room under the roof', de: 'das Zimmer Menaggino unter dem Dach' },
    'gallery-1': { it: 'la vista dal balcone', en: 'the view from the balcony', de: 'der Blick vom Balkon' },
    'gallery-2': { it: 'il tavolo della colazione', en: 'the breakfast table', de: 'der Frühstückstisch' },
    'gallery-3': { it: 'le scale e l’ingresso', en: 'the stairs and entrance', de: 'Treppe und Eingang' },
    'gallery-4': { it: 'il lago dalla strada', en: 'the lake from the street', de: 'der See von der Straße aus' },
  },
  gallery: ['gallery-1', 'gallery-2', 'gallery-3', 'gallery-4'],

  reviews: [
    { example: true, author: '', source: '', text: { it: 'Qui va una recensione vera, copiata parola per parola e con il permesso di chi l’ha scritta.', en: 'A real review goes here, copied word for word with the writer’s permission.', de: 'Hier steht eine echte Bewertung, wörtlich übernommen und mit Erlaubnis.' } },
    { example: true, author: '', source: '', text: { it: 'Meglio breve e precisa: cosa è piaciuto e quando sono venuti.', en: 'Short and specific works best: what they liked and when they came.', de: 'Am besten kurz und konkret: was gefallen hat und wann sie da waren.' } },
  ],

  contact: {
    title: { it: 'Scrivici o chiamaci', en: 'Message or call us', de: 'Schreiben Sie oder rufen Sie an' },
    intro: { it: 'Per date, bambini, cani o parcheggio, su WhatsApp facciamo prima.', en: 'For dates, children, dogs or parking, WhatsApp is quickest.', de: 'Fragen zu Terminen, Kindern, Hunden oder Parkplätzen klären wir am schnellsten per WhatsApp.' },
  },

  show: { facts: true, gallery: true, reviews: true },
};

export default business;

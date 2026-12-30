export type Lang = 'it' | 'en' | 'de';

/** Text shown to visitors. Either one string for every language, or one per language. */
export type Text = string | Partial<Record<Lang, string>>;

export type Day = 'Mo' | 'Tu' | 'We' | 'Th' | 'Fr' | 'Sa' | 'Su';

export interface Item {
  name: Text;
  text?: Text;
  /** In euros. Leave out if there is no fixed price. */
  price?: number;
  /** Shows "da" / "from" / "ab" before the price. */
  priceFrom?: boolean;
  /** For example "a notte" or "all'ora". */
  unit?: Text;
  /** Photo name without extension, for example "room-breva". Used by the "cards" layout. */
  photo?: string;
  /** Short facts, for example "2 persone". */
  details?: Text[];
}

export interface Business {
  /** false: hidden from Google, shows the draft notice. true: the build refuses to finish if demo data or photos are missing. */
  live: boolean;
  draftNotice?: Text;

  type: 'bnb' | 'restaurant' | 'trade' | 'shop';
  /** Google's name for the kind of business. See schema.org, for example "Plumber" or "Bakery". */
  schemaType: string;
  /** Final address of the site, starting with https:// */
  url: string;
  /** The first language is the main one and lives at the root of the site. */
  languages: Lang[];

  name: string;
  vatNumber: string;
  address: { street: string; postcode: string; town: string; province: string };
  phone: string;
  email: string;

  /** Digits only, with country code. Leave empty to hide the button. */
  whatsapp: string;
  booking: { url: string; label: Text } | null;
  /** Off by default: it needs a form service (action) and a privacy policy (privacyUrl). */
  form: { on: boolean; action: string; privacyUrl: string; hiddenFields?: Record<string, string> };

  look: {
    fonts: 'elegant' | 'plain';
    /** Dark main colour: header band, buttons, links. */
    brand: string;
    /** Second colour, used sparingly. */
    accent: string;
    /** Page background. */
    paper: string;
    /** Text. */
    ink: string;
  };

  hoursTitle: Text;
  /** Days that are not listed are shown as closed. */
  hours: { days: Day[]; open: string; close: string }[];
  hoursNote?: Text;

  home: {
    title: Text;
    /** Used by Google and in link previews. About 150 characters. */
    description: Text;
    tagline: Text;
    introTitle: Text;
    intro: Text;
    facts?: { label: Text; text: Text }[];
  };

  offer: {
    layout: 'cards' | 'list';
    title: Text;
    intro: Text;
    groups: { name?: Text; items: Item[] }[];
    note?: Text;
  };

  about: { title: Text; paragraphs: Text[] };
  /** Photo names with the description read out to blind visitors. */
  photos: Record<string, Text>;
  gallery: string[];
  /** Only real reviews, with the author's permission. example: true marks a sample. */
  reviews: { text: Text; author: string; source: string; example?: boolean }[];
  contact: { title: Text; intro: Text };

  show: { facts: boolean; gallery: boolean; reviews: boolean };
}

import type { Language } from '../i18n/translations'
import type { ContainerId, LabelText } from './scene'

export interface CardButton {
  label: string
  href?: string
  kind: 'primary' | 'ghost'
  external?: boolean
  calendly?: boolean
}

// "Chi sono & contatti" card (the projects use the slides in slides.ts)
export interface AboutCard {
  eyebrow: string
  titleStart: string
  titleAccent: string
  body: string
  chapters: { title: string; text: string }[]
  contactTitle: string
  buttons: CardButton[]
}

export interface DepotText {
  word: string
  tagline: [string, string, string] // start, accent, end
  pill: string
  eyebrow: string
  talk: string
  links: { label: string; open: ContainerId }[]
  openPrefix: string
  close: string
  labels: Record<ContainerId, LabelText>
  mobile: { points: string[]; scroll: string; tap: string }
  eyebrows: Record<Exclude<ContainerId, 'about'>, string>
  about: AboutCard
}

const EMAIL = 'mailto:hello@matteodangelo.eu'

// Order of the containers in the keyboard menu
export const CONTAINER_ORDER: ContainerId[] = ['about', 'klienta', 'sciaram33', 'wth', 'semmi', 'nicole', 'ponte']

// Address of each container, e.g. matteodangelo.eu/#klienta
export const SLUGS: Record<ContainerId, string> = {
  about: 'chi-sono', klienta: 'klienta', sciaram33: 'sciaram33', wth: 'wooden-tree-house',
  semmi: 'da-semmi', nicole: 'nicole-belentani', ponte: 'il-ponte',
}
export function containerFromHash(hash: string): ContainerId | null {
  return CONTAINER_ORDER.find(id => `#${SLUGS[id]}` === hash) ?? null
}

export const depotText: Record<Language, DepotText> = {
  it: {
    word: 'PORTFOLIO',
    tagline: ['Costruisco siti e ', 'web app', ' per piccole attività.'],
    pill: 'Scegli un container ↓',
    eyebrow: "Matteo D'Angelo · Web designer",
    talk: 'Parliamo ↗',
    links: [
      { label: 'progetti', open: 'klienta' },
      { label: 'chi sono e contatti', open: 'about' },
    ],
    openPrefix: 'Apri',
    close: 'Chiudi',
    labels: {
      klienta: { title: ['APP PER', 'PRENOTARE'], sub: 'Klienta' },
      sciaram33: { title: ['PILATES', '& YOGA'], sub: 'Sciaram33' },
      wth: { title: ['CASA', "SULL'ALBERO"], sub: 'Wooden Tree House' },
      semmi: { title: ['MACELLERIA'], sub: 'Da Semmi' },
      nicole: { title: ['NUTRIZIONISTA'], sub: 'Nicole Belentani' },
      ponte: { title: ['PIZZERIA'], sub: 'Il Ponte' },
      about: { title: ['CHI SONO', '& CONTATTI'], sub: "Matteo D'Angelo" },
    },
    mobile: {
      points: ['Siti, landing page e web app per attività locali', 'Ti seguo io, dall’idea al lancio e anche dopo', 'In italiano, spagnolo e inglese'],
      scroll: 'Scorri: i progetti salgono ↓',
      tap: 'Tocca un container per aprirlo',
    },
    eyebrows: {
      klienta: 'App prenotazioni · Klienta',
      sciaram33: 'Pilates & yoga · Sciaram33',
      wth: "Casa sull'albero · Wooden Tree House",
      semmi: 'Macelleria · Da Semmi',
      nicole: 'Nutrizionista · Nicole Belentani',
      ponte: 'Pizzeria · Il Ponte, Barcellona',
    },
    about: {
      eyebrow: 'Chi sono & contatti',
      titleStart: 'Ciao, sono ', titleAccent: 'Matte.',
      body: 'Italiano, vivo a Barcellona. Costruisco siti e web app per attività locali: più di 13 progetti tra Italia e Spagna.',
      chapters: [
        { title: 'Oggi, nelle vendite.', text: 'Lavoro come Business Developer per una big tech. Parlo ogni giorno con titolari di piccole attività: capisco cosa gli serve e propongo la soluzione adatta. Con i siti funziona allo stesso modo.' },
        { title: 'Eventi e marketing.', text: 'Organizzo eventi da più di dieci anni e ne curo la comunicazione: serate, una casetta sull’albero diventata community, un progetto di arte e musica in quattro città europee.' },
        { title: 'Il mio percorso.', text: 'Economia, consulenza alle piccole imprese, vendite e infine siti e web app.' },
        { title: 'Cosa faccio.', text: 'Siti pensati per portare clienti e far risparmiare tempo, spiegati in parole semplici. Rispondo anche dopo il lancio.' },
      ],
      contactTitle: 'Lavoro da Barcellona con attività in Italia e Spagna, in italiano, spagnolo e inglese.',
      buttons: [
        { label: 'hello@matteodangelo.eu', href: EMAIL, kind: 'primary' },
        { label: 'Prenota una call', kind: 'ghost', calendly: true },
      ],
    },
  },
  en: {
    word: 'PORTFOLIO',
    tagline: ['I build websites and ', 'web apps', ' for small businesses.'],
    pill: 'Pick a container ↓',
    eyebrow: "Matteo D'Angelo · Web designer",
    talk: "Let's talk ↗",
    links: [
      { label: 'projects', open: 'klienta' },
      { label: 'about & contact', open: 'about' },
    ],
    openPrefix: 'Open',
    close: 'Close',
    labels: {
      klienta: { title: ['BOOKING', 'APP'], sub: 'Klienta' },
      sciaram33: { title: ['PILATES', '& YOGA'], sub: 'Sciaram33' },
      wth: { title: ['TREE', 'HOUSE'], sub: 'Wooden Tree House' },
      semmi: { title: ['BUTCHER'], sub: 'Da Semmi' },
      nicole: { title: ['NUTRITIONIST'], sub: 'Nicole Belentani' },
      ponte: { title: ['PIZZERIA'], sub: 'Il Ponte' },
      about: { title: ['ABOUT', '& CONTACT'], sub: "Matteo D'Angelo" },
    },
    mobile: {
      points: ['Websites, landing pages and web apps for local businesses', 'I follow you myself, from idea to launch and beyond', 'In Italian, Spanish and English'],
      scroll: 'Scroll: the projects rise ↓',
      tap: 'Tap a container to open it',
    },
    eyebrows: {
      klienta: 'Booking app · Klienta',
      sciaram33: 'Pilates & yoga · Sciaram33',
      wth: 'Tree house · Wooden Tree House',
      semmi: 'Butcher · Da Semmi',
      nicole: 'Nutritionist · Nicole Belentani',
      ponte: 'Pizzeria · Il Ponte, Barcelona',
    },
    about: {
      eyebrow: 'About & contact',
      titleStart: "Hi, I'm ", titleAccent: 'Matte.',
      body: 'Italian, living in Barcelona. I build websites and web apps for local businesses: 13+ projects across Italy and Spain.',
      chapters: [
        { title: 'Today, in sales.', text: 'I work as a Business Developer for a big tech company. Every day I talk to small business owners: I find out what they need and suggest the right solution. Websites work the same way.' },
        { title: 'Events and marketing.', text: 'I’ve organised events and handled their communication for more than ten years: nights out, a treehouse that became a community, an art and music project in four European cities.' },
        { title: 'My path.', text: 'Economics, consulting for small businesses, sales and finally websites and web apps.' },
        { title: 'What I do.', text: 'Websites built to bring customers and save time, explained in plain words. I still answer after launch.' },
      ],
      contactTitle: 'I work from Barcelona with businesses in Italy and Spain, in Italian, Spanish and English.',
      buttons: [
        { label: 'hello@matteodangelo.eu', href: EMAIL, kind: 'primary' },
        { label: 'Book a call', kind: 'ghost', calendly: true },
      ],
    },
  },
  es: {
    word: 'PORTFOLIO',
    tagline: ['Creo webs y ', 'web apps', ' para pequeños negocios.'],
    pill: 'Elige un contenedor ↓',
    eyebrow: "Matteo D'Angelo · Diseñador web",
    talk: 'Hablemos ↗',
    links: [
      { label: 'proyectos', open: 'klienta' },
      { label: 'sobre mí y contacto', open: 'about' },
    ],
    openPrefix: 'Abrir',
    close: 'Cerrar',
    labels: {
      klienta: { title: ['APP DE', 'RESERVAS'], sub: 'Klienta' },
      sciaram33: { title: ['PILATES', 'Y YOGA'], sub: 'Sciaram33' },
      wth: { title: ['CASA DEL', 'ÁRBOL'], sub: 'Wooden Tree House' },
      semmi: { title: ['CARNICERÍA'], sub: 'Da Semmi' },
      nicole: { title: ['NUTRICIONISTA'], sub: 'Nicole Belentani' },
      ponte: { title: ['PIZZERÍA'], sub: 'Il Ponte' },
      about: { title: ['SOBRE MÍ', '& CONTACTO'], sub: "Matteo D'Angelo" },
    },
    mobile: {
      points: ['Webs, landing pages y web apps para negocios locales', 'Te acompaño yo, de la idea al lanzamiento y después', 'En italiano, español e inglés'],
      scroll: 'Desliza: los proyectos suben ↓',
      tap: 'Toca un contenedor para abrirlo',
    },
    eyebrows: {
      klienta: 'App de reservas · Klienta',
      sciaram33: 'Pilates y yoga · Sciaram33',
      wth: 'Casa del árbol · Wooden Tree House',
      semmi: 'Carnicería · Da Semmi',
      nicole: 'Nutricionista · Nicole Belentani',
      ponte: 'Pizzería · Il Ponte, Barcelona',
    },
    about: {
      eyebrow: 'Sobre mí y contacto',
      titleStart: 'Hola, soy ', titleAccent: 'Matte.',
      body: 'Italiano, vivo en Barcelona. Creo webs y web apps para negocios locales: más de 13 proyectos entre Italia y España.',
      chapters: [
        { title: 'Hoy, en ventas.', text: 'Trabajo como Business Developer para una big tech. Hablo cada día con dueños de pequeños negocios: entiendo qué necesitan y propongo la solución adecuada. Con las webs funciona igual.' },
        { title: 'Eventos y marketing.', text: 'Organizo eventos y llevo su comunicación desde hace más de diez años: noches, una casa del árbol convertida en comunidad, un proyecto de arte y música en cuatro ciudades europeas.' },
        { title: 'Mi recorrido.', text: 'Economía, consultoría para pequeños negocios, ventas y por último webs y web apps.' },
        { title: 'Qué hago.', text: 'Webs pensadas para traer clientes y ahorrar tiempo, explicadas con palabras sencillas. Sigo respondiendo después del lanzamiento.' },
      ],
      contactTitle: 'Trabajo desde Barcelona con negocios en Italia y España, en italiano, español e inglés.',
      buttons: [
        { label: 'hello@matteodangelo.eu', href: EMAIL, kind: 'primary' },
        { label: 'Reservar llamada', kind: 'ghost', calendly: true },
      ],
    },
  },
}

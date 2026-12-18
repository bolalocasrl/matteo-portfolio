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
  chips: string[]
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

export const depotText: Record<Language, DepotText> = {
  it: {
    word: 'PORTFOLIO',
    tagline: ['Costruisco siti e ', 'web app', ' per piccole attività.'],
    pill: 'Scegli un container ↓',
    eyebrow: "Matteo D'Angelo · Web designer · Barcellona",
    talk: 'Parliamo ↗',
    links: [
      { label: 'progetti', open: 'klienta' },
      { label: 'chi sono e contatti', open: 'about' },
    ],
    openPrefix: 'Apri',
    close: 'Chiudi',
    labels: {
      klienta: { title: ['APP', 'PRENOTAZIONI'], sub: 'Klienta' },
      sciaram33: { title: ['PILATES', '& YOGA'], sub: 'Sciaram33 · Sicilia' },
      wth: { title: ['CASA', "SULL'ALBERO"], sub: 'Wooden Tree House · Bologna' },
      semmi: { title: ['MACELLERIA'], sub: 'Da Semmi · Bologna' },
      nicole: { title: ['NUTRIZIONISTA'], sub: 'Nicole Belentani · Bologna' },
      ponte: { title: ['PIZZERIA'], sub: 'Il Ponte · Barcellona' },
      about: { title: ['CHI SONO', '& CONTATTI'], sub: "Matteo D'Angelo" },
    },
    mobile: {
      points: ['Siti, landing page e web app per attività locali', 'Ti seguo io, dall’idea al lancio e anche dopo', 'Rispondo entro 24 ore'],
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
      body: 'Vivo a Barcellona. Vengo dalla vendita: ascolto, spiego semplice e resto al tuo fianco anche dopo il lancio.',
      chips: ['Siti', 'Landing page', 'Web app', 'CMS', 'Newsletter'],
      contactTitle: 'Hai un’idea? La prima chiamata è gratuita, rispondo entro 24 ore.',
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
    eyebrow: "Matteo D'Angelo · Web designer · Barcelona",
    talk: "Let's talk ↗",
    links: [
      { label: 'projects', open: 'klienta' },
      { label: 'about & contact', open: 'about' },
    ],
    openPrefix: 'Open',
    close: 'Close',
    labels: {
      klienta: { title: ['BOOKING', 'APP'], sub: 'Klienta' },
      sciaram33: { title: ['PILATES', '& YOGA'], sub: 'Sciaram33 · Sicilia' },
      wth: { title: ['TREE', 'HOUSE'], sub: 'Wooden Tree House · Bologna' },
      semmi: { title: ['BUTCHER'], sub: 'Da Semmi · Bologna' },
      nicole: { title: ['NUTRITIONIST'], sub: 'Nicole Belentani · Bologna' },
      ponte: { title: ['PIZZERIA'], sub: 'Il Ponte · Barcellona' },
      about: { title: ['ABOUT', '& CONTACT'], sub: "Matteo D'Angelo" },
    },
    mobile: {
      points: ['Websites, landing pages and web apps for local businesses', 'I follow you myself, from idea to launch and beyond', 'I reply within 24 hours'],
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
      body: 'I live in Barcelona. I come from sales: I listen, explain things simply and stay by your side after launch.',
      chips: ['Websites', 'Landing pages', 'Web apps', 'CMS', 'Newsletters'],
      contactTitle: "Got an idea? The first call is free, I reply within 24 hours.",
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
    eyebrow: "Matteo D'Angelo · Diseñador web · Barcelona",
    talk: 'Hablemos ↗',
    links: [
      { label: 'proyectos', open: 'klienta' },
      { label: 'sobre mí y contacto', open: 'about' },
    ],
    openPrefix: 'Abrir',
    close: 'Cerrar',
    labels: {
      klienta: { title: ['APP DE', 'RESERVAS'], sub: 'Klienta' },
      sciaram33: { title: ['PILATES', 'Y YOGA'], sub: 'Sciaram33 · Sicilia' },
      wth: { title: ['CASA DEL', 'ÁRBOL'], sub: 'Wooden Tree House · Bologna' },
      semmi: { title: ['CARNICERÍA'], sub: 'Da Semmi · Bologna' },
      nicole: { title: ['NUTRICIONISTA'], sub: 'Nicole Belentani · Bologna' },
      ponte: { title: ['PIZZERÍA'], sub: 'Il Ponte · Barcellona' },
      about: { title: ['SOBRE MÍ', '& CONTACTO'], sub: "Matteo D'Angelo" },
    },
    mobile: {
      points: ['Webs, landing pages y web apps para negocios locales', 'Te acompaño yo, de la idea al lanzamiento y después', 'Respondo en 24 horas'],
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
      body: 'Vivo en Barcelona. Vengo de las ventas: escucho, explico las cosas fácil y sigo a tu lado después del lanzamiento.',
      chips: ['Webs', 'Landing pages', 'Web apps', 'CMS', 'Newsletter'],
      contactTitle: '¿Tienes una idea? La primera llamada es gratis, respondo en 24 horas.',
      buttons: [
        { label: 'hello@matteodangelo.eu', href: EMAIL, kind: 'primary' },
        { label: 'Reservar llamada', kind: 'ghost', calendly: true },
      ],
    },
  },
}

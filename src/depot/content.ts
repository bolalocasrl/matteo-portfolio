import type { Language } from '../i18n/translations'
import type { ContainerId, LabelLogo } from './scene'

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
  labels: Record<ContainerId, string[]>
  eyebrows: Record<Exclude<ContainerId, 'about'>, string>
  about: AboutCard
}

const WHATSAPP = 'https://wa.me/34632854055'
const EMAIL = 'mailto:hello@matteodangelo.eu'

// Order of the containers in the keyboard menu
export const CONTAINER_ORDER: ContainerId[] = ['about', 'klienta', 'sciaram33', 'wth', 'semmi', 'nicole', 'ponte']

// Client logos on the containers
export const LOGOS: Partial<Record<ContainerId, LabelLogo>> = {
  klienta: { src: '/logos/klienta.png' },
  sciaram33: { src: '/logos/sciaram33.png', bg: '#5A1F1F' },
  wth: { src: '/logos/wth.png', bg: '#3B2717' },
  semmi: { src: '/logos/semmi.png', bg: '#FFFFFF', wide: true },
  nicole: { text: 'NB', bg: '#FFFFFF', fg: '#2E6B5E' },
  ponte: { src: '/logos/ponte.png', bg: '#000000', wide: true },
  about: { src: '/matte.webp' },
}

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
      klienta: ['APP', 'PRENOTAZIONI'],
      sciaram33: ['PILATES', '& YOGA'],
      wth: ['CASA', "SULL'ALBERO"],
      semmi: ['MACELLERIA'],
      nicole: ['NUTRIZIONISTA'],
      ponte: ['PIZZERIA'],
      about: ['CHI SONO', '& CONTATTI'],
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
        { label: 'WhatsApp', href: WHATSAPP, kind: 'primary', external: true },
        { label: 'Prenota una call', kind: 'ghost', calendly: true },
        { label: 'Email', href: EMAIL, kind: 'ghost' },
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
      klienta: ['BOOKING', 'APP'],
      sciaram33: ['PILATES', '& YOGA'],
      wth: ['TREE', 'HOUSE'],
      semmi: ['BUTCHER'],
      nicole: ['NUTRITIONIST'],
      ponte: ['PIZZERIA'],
      about: ['ABOUT', '& CONTACT'],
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
        { label: 'WhatsApp', href: WHATSAPP, kind: 'primary', external: true },
        { label: 'Book a call', kind: 'ghost', calendly: true },
        { label: 'Email', href: EMAIL, kind: 'ghost' },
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
      klienta: ['APP DE', 'RESERVAS'],
      sciaram33: ['PILATES', 'Y YOGA'],
      wth: ['CASA DEL', 'ÁRBOL'],
      semmi: ['CARNICERÍA'],
      nicole: ['NUTRICIONISTA'],
      ponte: ['PIZZERÍA'],
      about: ['SOBRE MÍ', '& CONTACTO'],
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
        { label: 'WhatsApp', href: WHATSAPP, kind: 'primary', external: true },
        { label: 'Reservar llamada', kind: 'ghost', calendly: true },
        { label: 'Email', href: EMAIL, kind: 'ghost' },
      ],
    },
  },
}

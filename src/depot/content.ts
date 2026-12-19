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
      body: 'Italiano, vivo a Barcellona. Costruisco siti e web app per attività locali: più di 13 progetti tra Italia e Spagna.',
      chapters: [
        { title: 'Primo del team, nelle vendite.', text: 'Oggi sono Business Developer per una big tech a Barcellona: nel primo trimestre ho superato gli obiettivi di oltre il 200% e sono arrivato primo di tutto il team. Ascoltare un titolare e trovargli la soluzione giusta è lo stesso lavoro che faccio con i siti.' },
        { title: 'Eventi e marketing, da sempre.', text: 'Da più di dieci anni organizzo eventi e curo il marketing: feste da oltre 500 persone, una casetta sull’albero diventata community, un brand di arte e musica in 4 città europee. So cosa serve per farsi notare e riempire una sala.' },
        { title: 'Economia e consulenza.', text: 'Laurea in Economia, master in Green Economy, poi consulente aziendale a Bologna: ho visto da vicino come lavorano le piccole imprese e cosa gli serve davvero.' },
        { title: 'Cosa ci guadagni tu.', text: 'Un sito pensato per portarti clienti e farti risparmiare tempo, scritto in parole semplici. E una persona che ti risponde, anche dopo il lancio.' },
      ],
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
      body: 'Italian, living in Barcelona. I build websites and web apps for local businesses: 13+ projects across Italy and Spain.',
      chapters: [
        { title: 'Number one in sales.', text: 'Today I’m a Business Developer for a big tech company in Barcelona: in my first quarter I beat my targets by more than 200% and ranked first in the whole team. Listening to an owner and finding the right fit is the same job I do with websites.' },
        { title: 'Events and marketing, always.', text: 'For more than ten years I’ve organised events and run marketing: parties of 500+ people, a treehouse that became a community, an art and music brand in 4 European cities. I know what it takes to get noticed and fill a room.' },
        { title: 'Economics and consulting.', text: 'A degree in Economics, a master’s in Green Economy, then business consulting in Bologna: I saw up close how small businesses work and what they really need.' },
        { title: 'What you get.', text: 'A website built to bring you customers and save you time, written in plain words. And a person who answers, even after launch.' },
      ],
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
      body: 'Italiano, vivo en Barcelona. Creo webs y web apps para negocios locales: más de 13 proyectos entre Italia y España.',
      chapters: [
        { title: 'Número uno en ventas.', text: 'Hoy soy Business Developer para una big tech en Barcelona: en mi primer trimestre superé los objetivos en más de un 200% y quedé primero de todo el equipo. Escuchar a un dueño de negocio y darle la solución adecuada es lo mismo que hago con las webs.' },
        { title: 'Eventos y marketing, desde siempre.', text: 'Desde hace más de diez años organizo eventos y llevo el marketing: fiestas de más de 500 personas, una casa del árbol convertida en comunidad, una marca de arte y música en 4 ciudades europeas. Sé lo que hace falta para hacerse notar y llenar una sala.' },
        { title: 'Economía y consultoría.', text: 'Grado en Economía, máster en Green Economy y luego consultor de empresas en Bolonia: vi de cerca cómo trabajan los pequeños negocios y qué necesitan de verdad.' },
        { title: 'Lo que ganas tú.', text: 'Una web pensada para traerte clientes y ahorrarte tiempo, escrita con palabras sencillas. Y una persona que responde, también después del lanzamiento.' },
      ],
      contactTitle: '¿Tienes una idea? La primera llamada es gratis, respondo en 24 horas.',
      buttons: [
        { label: 'hello@matteodangelo.eu', href: EMAIL, kind: 'primary' },
        { label: 'Reservar llamada', kind: 'ghost', calendly: true },
      ],
    },
  },
}

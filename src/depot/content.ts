import type { Language } from '../i18n/translations'
import type { ContainerId } from './scene'

export interface CardButton {
  label: string
  href?: string
  kind: 'primary' | 'ghost'
  external?: boolean
  calendly?: boolean
}

export interface CardContent {
  eyebrow: string
  titleStart: string
  titleAccent: string
  body?: string
  chips?: string[]
  buttons: CardButton[]
}

export interface DepotText {
  word: string
  tagline: [string, string, string] // start, accent, end
  pill: string
  eyebrow: string
  talk: string
  links: { label: string; href: string }[]
  openPrefix: string
  close: string
  labels: Record<ContainerId, string[]>
  cards: Record<ContainerId, CardContent>
}

const WHATSAPP = 'https://wa.me/34632854055'
const EMAIL = 'mailto:hello@matteodangelo.eu'

// Order of the containers in the keyboard menu
export const CONTAINER_ORDER: ContainerId[] = ['about', 'klienta', 'sciaram33', 'wth', 'semmi', 'nicole', 'ponte', 'hello']

const projectLabels = {
  klienta: ['KLIENTA'],
  sciaram33: ['SCIARAM', '33'],
  wth: ['WOODEN', 'TREE HOUSE'],
  semmi: ['DA', 'SEMMI'],
  nicole: ['NICOLE', 'BELENTANI'],
  ponte: ['IL', 'PONTE'],
}

export const depotText: Record<Language, DepotText> = {
  it: {
    word: 'PROGETTI',
    tagline: ['Costruisco siti e ', 'web app', ' per piccole attività.'],
    pill: 'Scegli un container ↓',
    eyebrow: "Matteo D'Angelo · Web designer · Barcellona",
    talk: 'Parliamo ↗',
    links: [
      { label: 'tutti i progetti', href: '#progetti' },
      { label: 'come lavoro', href: '#come-lavoro' },
      { label: 'contatti', href: '#contatti' },
    ],
    openPrefix: 'Apri',
    close: 'Chiudi',
    labels: { ...projectLabels, about: ['CHI', 'SONO'], hello: ['SCRIVIMI'] },
    cards: {
      about: {
        eyebrow: '01 / Chi sono',
        titleStart: 'Ciao, sono ', titleAccent: 'Matte.',
        body: 'Vivo a Barcellona. Vengo dalla vendita: ascolto, spiego semplice e resto al tuo fianco anche dopo il lancio.',
        chips: ['Landing page', 'Siti', 'Web app', 'CMS', 'Newsletter'],
        buttons: [{ label: 'Come lavoro', href: '#come-lavoro', kind: 'ghost' }],
      },
      klienta: {
        eyebrow: '02 / Klienta · Prodotto SaaS',
        titleStart: "L'app con il nome del tuo ", titleAccent: 'studio.',
        body: "Prenotazioni, appello, pacchetti e pagamenti per studi di yoga e Pilates. Nata dall'app di Sciaram33, la costruisco con il mio socio Ale.",
        buttons: [
          { label: 'Leggi il caso', href: '#work/klienta', kind: 'primary' },
          { label: 'klienta.app ↗', href: 'https://klienta.app', kind: 'ghost', external: true },
        ],
      },
      sciaram33: {
        eyebrow: '03 / Sciaram33 · Pilates e yoga',
        titleStart: "Dal sito all'", titleAccent: 'app.',
        body: 'Uno studio a Mazara del Vallo: prima il sito, poi l\'app con cui lavora ogni giorno.',
        chips: ['Sito pubblico', 'App clienti con PIN', 'Area admin'],
        buttons: [
          { label: 'Leggi il caso', href: '#work/sciaram33', kind: 'primary' },
          { label: 'Il sito ↗', href: 'https://www.sciaram33.it', kind: 'ghost', external: true },
        ],
      },
      wth: {
        eyebrow: '04 / Wooden Tree House',
        titleStart: 'Una casetta, una ', titleAccent: 'community.',
        body: 'Il mio progetto dal 2015, vicino a Bologna. Il sito tiene insieme tutto:',
        chips: ['La casetta', 'Bar su ruote', 'Allestimenti', 'Feste', 'Shop'],
        buttons: [
          { label: 'Leggi il caso', href: '#work/wooden-tree-house', kind: 'primary' },
          { label: 'Il sito ↗', href: 'https://www.woodentreehousesgp.com', kind: 'ghost', external: true },
        ],
      },
      semmi: {
        eyebrow: '05 / Macelleria Da Semmi',
        titleStart: 'Ordini su ', titleAccent: 'WhatsApp.',
        body: "Una bottega con oltre cinquant'anni di storia a Pieve di Cento. Una pagina sola che porta ordini al bancone.",
        buttons: [
          { label: 'Leggi il caso', href: '#work/macelleria-da-semmi', kind: 'primary' },
          { label: 'Il sito ↗', href: 'https://macelleria-da-semmi.vercel.app/', kind: 'ghost', external: true },
        ],
      },
      nicole: {
        eyebrow: '06 / Nutrizionista',
        titleStart: 'Fiducia al ', titleAccent: 'primo sguardo.',
        body: 'Il sito di Nicole Belentani, biologa nutrizionista: chi è, come lavora, come prenotare.',
        buttons: [
          { label: 'Leggi il caso', href: '#work/nicole-belentani', kind: 'primary' },
          { label: 'Il sito ↗', href: 'https://nicolebelentani.vercel.app/', kind: 'ghost', external: true },
        ],
      },
      ponte: {
        eyebrow: '07 / Il Ponte · Barcellona',
        titleStart: 'Il menù del giorno, ', titleAccent: 'da solo.',
        body: 'Un pizza bar italiano a Mercabarna: il titolare cambia il PDF del menù ed è subito online.',
        buttons: [
          { label: 'Leggi il caso', href: '#work/il-ponte', kind: 'primary' },
          { label: 'Il sito ↗', href: 'https://ilponte.vercel.app/', kind: 'ghost', external: true },
        ],
      },
      hello: {
        eyebrow: '08 / Scrivimi',
        titleStart: "Hai un'", titleAccent: 'idea?',
        body: 'Raccontamela. La prima chiamata è gratuita e ti rispondo entro 24 ore.',
        buttons: [
          { label: 'WhatsApp', href: WHATSAPP, kind: 'primary', external: true },
          { label: 'Prenota una call', kind: 'ghost', calendly: true },
          { label: 'Email', href: EMAIL, kind: 'ghost' },
        ],
      },
    },
  },
  en: {
    word: 'PROJECTS',
    tagline: ['I build websites and ', 'web apps', ' for small businesses.'],
    pill: 'Pick a container ↓',
    eyebrow: "Matteo D'Angelo · Web designer · Barcelona",
    talk: "Let's talk ↗",
    links: [
      { label: 'all projects', href: '#progetti' },
      { label: 'how I work', href: '#come-lavoro' },
      { label: 'contact', href: '#contatti' },
    ],
    openPrefix: 'Open',
    close: 'Close',
    labels: { ...projectLabels, about: ['ABOUT', 'ME'], hello: ['SAY', 'HELLO'] },
    cards: {
      about: {
        eyebrow: '01 / About me',
        titleStart: "Hi, I'm ", titleAccent: 'Matte.',
        body: "I live in Barcelona. I come from sales: I listen, explain things simply and stay by your side after launch.",
        chips: ['Landing pages', 'Websites', 'Web apps', 'CMS', 'Newsletters'],
        buttons: [{ label: 'How I work', href: '#come-lavoro', kind: 'ghost' }],
      },
      klienta: {
        eyebrow: '02 / Klienta · SaaS product',
        titleStart: "The app with your studio's ", titleAccent: 'name.',
        body: 'Bookings, attendance, packages and payments for yoga and Pilates studios. Born from the Sciaram33 app, built with my co-founder Ale.',
        buttons: [
          { label: 'Read the case', href: '#work/klienta', kind: 'primary' },
          { label: 'klienta.app ↗', href: 'https://klienta.app', kind: 'ghost', external: true },
        ],
      },
      sciaram33: {
        eyebrow: '03 / Sciaram33 · Pilates and yoga',
        titleStart: 'From website to ', titleAccent: 'app.',
        body: 'A studio in Sicily: first the website, then the app it runs on every day.',
        chips: ['Public website', 'Client app with PIN', 'Admin area'],
        buttons: [
          { label: 'Read the case', href: '#work/sciaram33', kind: 'primary' },
          { label: 'The site ↗', href: 'https://www.sciaram33.it', kind: 'ghost', external: true },
        ],
      },
      wth: {
        eyebrow: '04 / Wooden Tree House',
        titleStart: 'A treehouse, a ', titleAccent: 'community.',
        body: 'My own project since 2015, near Bologna. The site brings it all together:',
        chips: ['The treehouse', 'Bar on wheels', 'Custom builds', 'Parties', 'Shop'],
        buttons: [
          { label: 'Read the case', href: '#work/wooden-tree-house', kind: 'primary' },
          { label: 'The site ↗', href: 'https://www.woodentreehousesgp.com', kind: 'ghost', external: true },
        ],
      },
      semmi: {
        eyebrow: '05 / Macelleria Da Semmi',
        titleStart: 'Orders on ', titleAccent: 'WhatsApp.',
        body: 'A butcher with over fifty years of history near Bologna. One page that brings orders to the counter.',
        buttons: [
          { label: 'Read the case', href: '#work/macelleria-da-semmi', kind: 'primary' },
          { label: 'The site ↗', href: 'https://macelleria-da-semmi.vercel.app/', kind: 'ghost', external: true },
        ],
      },
      nicole: {
        eyebrow: '06 / Nutritionist',
        titleStart: 'Trust at ', titleAccent: 'first sight.',
        body: "Nicole Belentani's site, nutritionist biologist: who she is, how she works, how to book.",
        buttons: [
          { label: 'Read the case', href: '#work/nicole-belentani', kind: 'primary' },
          { label: 'The site ↗', href: 'https://nicolebelentani.vercel.app/', kind: 'ghost', external: true },
        ],
      },
      ponte: {
        eyebrow: '07 / Il Ponte · Barcelona',
        titleStart: 'Menu of the day, ', titleAccent: 'by itself.',
        body: 'An Italian pizza bar at Mercabarna: the owner swaps the menu PDF and it is online.',
        buttons: [
          { label: 'Read the case', href: '#work/il-ponte', kind: 'primary' },
          { label: 'The site ↗', href: 'https://ilponte.vercel.app/', kind: 'ghost', external: true },
        ],
      },
      hello: {
        eyebrow: '08 / Say hello',
        titleStart: 'Got an ', titleAccent: 'idea?',
        body: "Tell me about it. The first call is free and I'll reply within 24 hours.",
        buttons: [
          { label: 'WhatsApp', href: WHATSAPP, kind: 'primary', external: true },
          { label: 'Book a call', kind: 'ghost', calendly: true },
          { label: 'Email', href: EMAIL, kind: 'ghost' },
        ],
      },
    },
  },
  es: {
    word: 'PROYECTOS',
    tagline: ['Construyo webs y ', 'web apps', ' para pequeños negocios.'],
    pill: 'Elige un contenedor ↓',
    eyebrow: "Matteo D'Angelo · Diseñador web · Barcelona",
    talk: 'Hablemos ↗',
    links: [
      { label: 'todos los proyectos', href: '#progetti' },
      { label: 'cómo trabajo', href: '#come-lavoro' },
      { label: 'contacto', href: '#contatti' },
    ],
    openPrefix: 'Abrir',
    close: 'Cerrar',
    labels: { ...projectLabels, about: ['SOBRE', 'MÍ'], hello: ['HABLEMOS'] },
    cards: {
      about: {
        eyebrow: '01 / Sobre mí',
        titleStart: 'Hola, soy ', titleAccent: 'Matte.',
        body: 'Vivo en Barcelona. Vengo de las ventas: escucho, explico las cosas fácil y sigo a tu lado después del lanzamiento.',
        chips: ['Landing pages', 'Webs', 'Web apps', 'CMS', 'Newsletter'],
        buttons: [{ label: 'Cómo trabajo', href: '#come-lavoro', kind: 'ghost' }],
      },
      klienta: {
        eyebrow: '02 / Klienta · Producto SaaS',
        titleStart: 'La app con el nombre de tu ', titleAccent: 'estudio.',
        body: 'Reservas, asistencia, bonos y pagos para estudios de yoga y Pilates. Nació de la app de Sciaram33 y la construyo con mi socio Ale.',
        buttons: [
          { label: 'Leer el caso', href: '#work/klienta', kind: 'primary' },
          { label: 'klienta.app ↗', href: 'https://klienta.app', kind: 'ghost', external: true },
        ],
      },
      sciaram33: {
        eyebrow: '03 / Sciaram33 · Pilates y yoga',
        titleStart: 'De la web a la ', titleAccent: 'app.',
        body: 'Un estudio en Sicilia: primero la web, luego la app con la que trabaja cada día.',
        chips: ['Web pública', 'App clientes con PIN', 'Área de admin'],
        buttons: [
          { label: 'Leer el caso', href: '#work/sciaram33', kind: 'primary' },
          { label: 'La web ↗', href: 'https://www.sciaram33.it', kind: 'ghost', external: true },
        ],
      },
      wth: {
        eyebrow: '04 / Wooden Tree House',
        titleStart: 'Una casa del árbol, una ', titleAccent: 'comunidad.',
        body: 'Mi proyecto desde 2015, cerca de Bolonia. La web lo reúne todo:',
        chips: ['La casa', 'Bar sobre ruedas', 'Construcciones', 'Fiestas', 'Tienda'],
        buttons: [
          { label: 'Leer el caso', href: '#work/wooden-tree-house', kind: 'primary' },
          { label: 'La web ↗', href: 'https://www.woodentreehousesgp.com', kind: 'ghost', external: true },
        ],
      },
      semmi: {
        eyebrow: '05 / Macelleria Da Semmi',
        titleStart: 'Pedidos por ', titleAccent: 'WhatsApp.',
        body: 'Una carnicería con más de cincuenta años de historia cerca de Bolonia. Una sola página que lleva pedidos al mostrador.',
        buttons: [
          { label: 'Leer el caso', href: '#work/macelleria-da-semmi', kind: 'primary' },
          { label: 'La web ↗', href: 'https://macelleria-da-semmi.vercel.app/', kind: 'ghost', external: true },
        ],
      },
      nicole: {
        eyebrow: '06 / Nutricionista',
        titleStart: 'Confianza a ', titleAccent: 'primera vista.',
        body: 'La web de Nicole Belentani, bióloga nutricionista: quién es, cómo trabaja, cómo reservar.',
        buttons: [
          { label: 'Leer el caso', href: '#work/nicole-belentani', kind: 'primary' },
          { label: 'La web ↗', href: 'https://nicolebelentani.vercel.app/', kind: 'ghost', external: true },
        ],
      },
      ponte: {
        eyebrow: '07 / Il Ponte · Barcelona',
        titleStart: 'El menú del día, ', titleAccent: 'solo.',
        body: 'Un pizza bar italiano en Mercabarna: el dueño cambia el PDF del menú y ya está online.',
        buttons: [
          { label: 'Leer el caso', href: '#work/il-ponte', kind: 'primary' },
          { label: 'La web ↗', href: 'https://ilponte.vercel.app/', kind: 'ghost', external: true },
        ],
      },
      hello: {
        eyebrow: '08 / Escríbeme',
        titleStart: '¿Tienes una ', titleAccent: 'idea?',
        body: 'Cuéntamela. La primera llamada es gratuita y te respondo en 24 horas.',
        buttons: [
          { label: 'WhatsApp', href: WHATSAPP, kind: 'primary', external: true },
          { label: 'Reserva una llamada', kind: 'ghost', calendly: true },
          { label: 'Email', href: EMAIL, kind: 'ghost' },
        ],
      },
    },
  },
}

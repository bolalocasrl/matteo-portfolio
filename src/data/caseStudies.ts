import type { Language } from '../i18n/translations'

// Text of one case study in one language
export interface CaseStudyText {
  category: string
  tagline: string
  client: string
  challenge: string
  built: string[]
  outcome: string
}

export interface CaseStudyImage {
  src: string
  // 'desktop' = wide browser screenshot, 'phone' = narrow phone screenshot
  kind: 'desktop' | 'phone'
  caption: Record<Language, string>
}

export interface CaseStudy {
  slug: string
  name: string
  year: string
  url?: string
  cover: string
  stack: string[]
  role: Record<Language, string>
  images: CaseStudyImage[]
  text: Record<Language, CaseStudyText>
}

// Order = order on the home page and of "Next project"
export const caseStudies: CaseStudy[] = [
  {
    slug: 'sciaram33',
    name: 'Sciaram33',
    year: '2026',
    url: 'https://www.sciaram33.it',
    cover: '/screenshots/sciaram33.webp',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Edge Functions', 'Sanity CMS', 'Brevo', 'Vercel'],
    role: {
      en: 'Design, development, client support',
      it: 'Design, sviluppo, supporto al cliente',
      es: 'Diseño, desarrollo, soporte al cliente',
    },
    images: [
      { src: '/screenshots/sciaram33.webp', kind: 'desktop', caption: { en: 'The public website', it: 'Il sito pubblico', es: 'La web pública' } },
      { src: '/work/sciaram33-oggi.webp', kind: 'desktop', caption: { en: 'The studio app: today at a glance (demo names)', it: "L'app dello studio: la giornata in un colpo d'occhio (nomi di prova)", es: 'La app del estudio: el día de un vistazo (nombres de prueba)' } },
      { src: '/work/sciaram33-backoffice.webp', kind: 'desktop', caption: { en: 'Back office of the add-on features', it: 'Back office delle funzioni aggiuntive', es: 'Back office de las funciones adicionales' } },
    ],
    text: {
      en: {
        category: 'Website + booking web app',
        tagline: 'From a website to the app the studio runs on every day.',
        client: 'A Pilates and yoga studio in Mazara del Vallo, Sicily, founded by Silvia Ciaramitaro.',
        challenge: 'Silvia needed a website that felt like her studio: calm, elegant, not salesy. Then a second problem showed up: bookings, cancellations and class packages were all handled by hand over WhatsApp.',
        built: [
          'A website with events Silvia publishes herself through a CMS, a newsletter and a contact form.',
          'A private booking app on the same domain: clients book and cancel from their phone with a personal PIN, no account needed.',
          'An admin area for Silvia: recurring classes, closures, attendance, class packages, late cancellations and notices to clients.',
          'Security handled on the server: PINs are never stored in clear text, each client sees only their own data, and the isolation was checked with automated tests.',
          'An in-app showcase of add-on features, so the studio can say "I\'m interested" and the app can grow with it.',
        ],
        outcome: 'The app is in daily use at the studio. It also became the starting point of Klienta, a product for every yoga and Pilates studio.',
      },
      it: {
        category: 'Sito + web app di prenotazione',
        tagline: "Da un sito web all'app con cui lo studio lavora ogni giorno.",
        client: 'Uno studio di Pilates e yoga a Mazara del Vallo, fondato da Silvia Ciaramitaro.',
        challenge: 'Silvia voleva un sito che somigliasse al suo studio: calmo, elegante, per niente commerciale. Poi è emerso un secondo problema: prenotazioni, disdette e pacchetti di lezioni si gestivano tutti a mano su WhatsApp.',
        built: [
          'Un sito con gli eventi che Silvia pubblica da sola tramite un CMS, una newsletter e un modulo di contatto.',
          "Un'app di prenotazione privata sullo stesso dominio: i clienti prenotano e disdicono dal telefono con un PIN personale, senza creare un account.",
          "Un'area admin per Silvia: lezioni ricorrenti, chiusure, appello, pacchetti di lezioni, disdette fuori tempo e avvisi ai clienti.",
          'Sicurezza gestita sul server: i PIN non sono mai salvati in chiaro, ogni cliente vede solo i suoi dati e la separazione è stata verificata con prove automatiche.',
          "Una vetrina di funzioni aggiuntive dentro l'app: lo studio può dire «Mi interessa» e l'app cresce con lui.",
        ],
        outcome: "Lo studio usa l'app ogni giorno. Da qui è nato anche Klienta, un prodotto per tutti gli studi di yoga e Pilates.",
      },
      es: {
        category: 'Web + web app de reservas',
        tagline: 'De una web a la app con la que el estudio trabaja cada día.',
        client: 'Un estudio de Pilates y yoga en Mazara del Vallo (Sicilia), fundado por Silvia Ciaramitaro.',
        challenge: 'Silvia quería una web que se pareciera a su estudio: tranquila, elegante, nada comercial. Luego apareció un segundo problema: reservas, cancelaciones y bonos de clases se gestionaban a mano por WhatsApp.',
        built: [
          'Una web con los eventos que Silvia publica ella misma desde un CMS, una newsletter y un formulario de contacto.',
          'Una app de reservas privada en el mismo dominio: los clientes reservan y cancelan desde el móvil con un PIN personal, sin crear una cuenta.',
          'Un área de administración para Silvia: clases recurrentes, cierres, asistencia, bonos de clases, cancelaciones tardías y avisos a los clientes.',
          'Seguridad en el servidor: los PIN nunca se guardan en claro, cada cliente ve solo sus datos y la separación se verificó con pruebas automáticas.',
          'Un escaparate de funciones adicionales dentro de la app: el estudio puede decir «Me interesa» y la app crece con él.',
        ],
        outcome: 'El estudio usa la app cada día. De aquí nació también Klienta, un producto para todos los estudios de yoga y Pilates.',
      },
    },
  },
  {
    slug: 'klienta',
    name: 'Klienta',
    year: '2026',
    url: 'https://klienta.app',
    cover: '/work/klienta-landing.webp',
    stack: ['React', 'TypeScript', 'Supabase', 'Postgres', 'Edge Functions', 'Lovable', 'Cloudflare', 'Claude Code'],
    role: {
      en: 'Co-founder · product and tech',
      it: 'Co-founder · prodotto e parte tecnica',
      es: 'Cofundador · producto y parte técnica',
    },
    images: [
      { src: '/work/klienta-landing.webp', kind: 'desktop', caption: { en: 'The Klienta website (by my co-founder Ale)', it: 'Il sito di Klienta (di Ale, il mio socio)', es: 'La web de Klienta (de Ale, mi socio)' } },
      { src: '/work/klienta-oggi.webp', kind: 'phone', caption: { en: 'The owner\'s day, on the phone (demo studio)', it: 'La giornata del titolare, dal telefono (studio di prova)', es: 'El día del dueño, en el móvil (estudio de prueba)' } },
    ],
    text: {
      en: {
        category: 'SaaS product',
        tagline: 'The app with your studio\'s name on it.',
        client: 'Yoga and Pilates studios. Built with my co-founder Ale, who leads strategy and marketing.',
        challenge: 'Most small studios run on WhatsApp chats, notebooks and memory: who booked, who cancelled, whose package is running out. The Sciaram33 app proved there was a better way, so we turned it into a product any studio can use.',
        built: [
          'A branded app for each studio: its name, logo and colours. Clients book in a few taps from a personal link and a PIN.',
          'Everything the owner needs from the phone: today, calendar, attendance, clients, packages, payments and messages. The same app on the computer for the full picture.',
          'Team roles with permissions enforced by the database, not by hidden buttons.',
          'A back office for us: demo requests, 30-day trials, studio health and statistics, support tickets.',
          'An architecture that scales: one central database for trials, and a separate project for each studio that buys.',
        ],
        outcome: 'Klienta is in its launch phase. I lead product and development, working with AI tools every day.',
      },
      it: {
        category: 'Prodotto SaaS',
        tagline: "L'app con il nome del tuo studio.",
        client: 'Studi di yoga e Pilates. Lo costruisco con Ale, il mio socio, che segue strategia e marketing.',
        challenge: "La maggior parte degli studi piccoli lavora con chat di WhatsApp, quaderni e memoria: chi ha prenotato, chi ha disdetto, a chi sta finendo il pacchetto. L'app di Sciaram33 ha dimostrato che si poteva fare meglio, e l'abbiamo trasformata in un prodotto per tutti gli studi.",
        built: [
          "Un'app con il marchio di ogni studio: il suo nome, il suo logo, i suoi colori. I clienti prenotano in pochi tocchi da un link personale e un PIN.",
          "Tutto quello che serve al titolare, dal telefono: oggi, calendario, appello, clienti, pacchetti, pagamenti e messaggi. La stessa app dal computer per avere il quadro completo.",
          'Ruoli del team con permessi controllati dal database, non da pulsanti nascosti.',
          'Un back office per noi: richieste di demo, prove di 30 giorni, stato degli studi e statistiche, segnalazioni.',
          "Un'architettura che cresce: un database centrale per le prove e un progetto separato per ogni studio che compra.",
        ],
        outcome: 'Klienta è in fase di lancio. Seguo prodotto e sviluppo, lavorando ogni giorno con strumenti di intelligenza artificiale.',
      },
      es: {
        category: 'Producto SaaS',
        tagline: 'La app con el nombre de tu estudio.',
        client: 'Estudios de yoga y Pilates. Lo construyo con Ale, mi socio, que lleva la estrategia y el marketing.',
        challenge: 'La mayoría de los estudios pequeños funciona con chats de WhatsApp, libretas y memoria: quién reservó, quién canceló, a quién se le acaba el bono. La app de Sciaram33 demostró que se podía hacer mejor, y la convertimos en un producto para cualquier estudio.',
        built: [
          'Una app con la marca de cada estudio: su nombre, su logo, sus colores. Los clientes reservan en pocos toques desde un enlace personal y un PIN.',
          'Todo lo que necesita el dueño, desde el móvil: hoy, calendario, asistencia, clientes, bonos, pagos y mensajes. La misma app en el ordenador para ver el cuadro completo.',
          'Roles del equipo con permisos controlados por la base de datos, no por botones ocultos.',
          'Un back office para nosotros: solicitudes de demo, pruebas de 30 días, estado de los estudios y estadísticas, incidencias.',
          'Una arquitectura que escala: una base de datos central para las pruebas y un proyecto separado para cada estudio que compra.',
        ],
        outcome: 'Klienta está en fase de lanzamiento. Llevo el producto y el desarrollo, trabajando cada día con herramientas de inteligencia artificial.',
      },
    },
  },
  {
    slug: 'wooden-tree-house',
    name: 'Wooden Tree House',
    year: '2026',
    url: 'https://www.woodentreehousesgp.com',
    cover: '/screenshots/woodentreehouse.webp',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'globe.gl', 'Fourthwall API', 'Brevo', 'Vercel'],
    role: {
      en: 'Co-founder · design and development',
      it: 'Co-fondatore · design e sviluppo',
      es: 'Cofundador · diseño y desarrollo',
    },
    images: [
      { src: '/screenshots/woodentreehouse.webp', kind: 'desktop', caption: { en: 'Home page', it: 'La home', es: 'La home' } },
    ],
    text: {
      en: {
        category: 'Brand website + shop',
        tagline: 'A treehouse near Bologna that became a community.',
        client: 'My own project, co-founded in 2015: a treehouse, a bar on wheels, custom builds, art and parties.',
        challenge: 'Years of stories, photos, events and merchandise were scattered across Instagram and chats. The brand needed one home that tells the story and sells the merch.',
        built: [
          'A home page that tells the story in chapters: the treehouse, the bar on wheels, custom builds, art, parties, shop.',
          'A shop that reads products live from Fourthwall, so the catalogue updates on its own.',
          'An interactive globe showing where our t-shirts have travelled.',
          'Galleries with a timeline and single projects, plus a newsletter for the next party.',
        ],
        outcome: 'One place for the whole brand, from the story to the shop, kept up to date by its own data.',
      },
      it: {
        category: 'Sito del brand + shop',
        tagline: 'Una casetta sull\'albero vicino a Bologna diventata una community.',
        client: 'Un progetto mio, co-fondato nel 2015: una casetta sull\'albero, un bar su ruote, costruzioni su misura, arte e feste.',
        challenge: 'Anni di storie, foto, eventi e merchandise erano sparsi tra Instagram e le chat. Il brand aveva bisogno di una casa unica che raccontasse la storia e vendesse le magliette.',
        built: [
          'Una home che racconta la storia a capitoli: la casetta, il bar su ruote, le costruzioni, l\'arte, le feste, lo shop.',
          'Uno shop che legge i prodotti da Fourthwall in tempo reale, così il catalogo si aggiorna da solo.',
          'Un mappamondo interattivo che mostra dove sono arrivate le nostre magliette.',
          'Gallerie con linea del tempo e singoli progetti, più una newsletter per la prossima festa.',
        ],
        outcome: 'Un solo posto per tutto il brand, dalla storia allo shop, che si tiene aggiornato da solo.',
      },
      es: {
        category: 'Web de marca + tienda',
        tagline: 'Una casa del árbol cerca de Bolonia que se convirtió en comunidad.',
        client: 'Un proyecto mío, cofundado en 2015: una casa del árbol, un bar sobre ruedas, construcciones a medida, arte y fiestas.',
        challenge: 'Años de historias, fotos, eventos y merchandising estaban dispersos entre Instagram y los chats. La marca necesitaba una casa única que contara la historia y vendiera las camisetas.',
        built: [
          'Una home que cuenta la historia por capítulos: la casa, el bar sobre ruedas, las construcciones, el arte, las fiestas, la tienda.',
          'Una tienda que lee los productos de Fourthwall en tiempo real, así el catálogo se actualiza solo.',
          'Un globo interactivo que muestra adónde han viajado nuestras camisetas.',
          'Galerías con línea del tiempo y proyectos individuales, más una newsletter para la próxima fiesta.',
        ],
        outcome: 'Un solo lugar para toda la marca, de la historia a la tienda, que se mantiene actualizado solo.',
      },
    },
  },
  {
    slug: 'macelleria-da-semmi',
    name: 'Macelleria Da Semmi',
    year: '2026',
    url: 'https://macelleria-da-semmi.vercel.app/',
    cover: '/screenshots/macelleria-da-semmi.webp',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'JSON-LD', 'Brevo', 'Vercel'],
    role: {
      en: 'Design and development',
      it: 'Design e sviluppo',
      es: 'Diseño y desarrollo',
    },
    images: [
      { src: '/screenshots/macelleria-da-semmi.webp', kind: 'desktop', caption: { en: 'Home page', it: 'La home', es: 'La home' } },
    ],
    text: {
      en: {
        category: 'Landing page',
        tagline: 'A village butcher\'s shop, found online and ordered on WhatsApp.',
        client: 'A butcher\'s shop with over fifty years of history in Pieve di Cento, near Bologna.',
        challenge: 'The shop lives on regulars and word of mouth. It needed to be easy to find, show its real opening hours, and turn visits into orders on WhatsApp or by phone.',
        built: [
          'A one-page site with a WhatsApp button always in reach and the phone number one tap away.',
          'Opening hours that switch to the winter schedule on their own, until the week after Easter, plus a box for holiday hours.',
          'Structured data for Google, so the shop shows up with address, phone and hours.',
          'All contact details in a single file: change them once and the whole site updates.',
        ],
        outcome: 'A small, fast site that does one job well: bringing orders to the counter.',
      },
      it: {
        category: 'Landing page',
        tagline: 'Una macelleria di paese, trovata online e ordinata su WhatsApp.',
        client: 'Una macelleria con oltre cinquant\'anni di storia a Pieve di Cento, vicino a Bologna.',
        challenge: 'La bottega vive di clienti affezionati e passaparola. Serviva farsi trovare facilmente, mostrare gli orari veri e trasformare le visite in ordini su WhatsApp o al telefono.',
        built: [
          'Un sito di una pagina con il pulsante WhatsApp sempre a portata di mano e il telefono a un tocco.',
          'Orari che passano da soli a quelli invernali, fino alla settimana dopo Pasqua, più un riquadro per gli orari delle feste.',
          'Dati strutturati per Google, così la bottega compare con indirizzo, telefono e orari.',
          'Tutti i recapiti in un solo file: si cambiano una volta e si aggiorna tutto il sito.',
        ],
        outcome: 'Un sito piccolo e veloce che fa bene una cosa sola: portare ordini al bancone.',
      },
      es: {
        category: 'Landing page',
        tagline: 'Una carnicería de pueblo, encontrada en internet y pedida por WhatsApp.',
        client: 'Una carnicería con más de cincuenta años de historia en Pieve di Cento, cerca de Bolonia.',
        challenge: 'La tienda vive de clientes fieles y del boca a boca. Necesitaba que la encontraran fácilmente, mostrar sus horarios reales y convertir las visitas en pedidos por WhatsApp o por teléfono.',
        built: [
          'Una web de una página con el botón de WhatsApp siempre a mano y el teléfono a un toque.',
          'Horarios que cambian solos al horario de invierno, hasta la semana después de Pascua, más un recuadro para los horarios festivos.',
          'Datos estructurados para Google, para que la tienda aparezca con dirección, teléfono y horarios.',
          'Todos los datos de contacto en un solo archivo: se cambian una vez y se actualiza toda la web.',
        ],
        outcome: 'Una web pequeña y rápida que hace bien una sola cosa: llevar pedidos al mostrador.',
      },
    },
  },
  {
    slug: 'nicole-belentani',
    name: 'Dott.ssa Nicole Belentani',
    year: '2026',
    url: 'https://nicolebelentani.vercel.app/',
    cover: '/screenshots/nicole-belentani.webp',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Formspree', 'Vercel'],
    role: {
      en: 'Design and development',
      it: 'Design e sviluppo',
      es: 'Diseño y desarrollo',
    },
    images: [
      { src: '/screenshots/nicole-belentani.webp', kind: 'desktop', caption: { en: 'Home page', it: 'La home', es: 'La home' } },
    ],
    text: {
      en: {
        category: 'Professional website',
        tagline: 'A clear, trustworthy home online for a nutritionist.',
        client: 'Nicole Belentani, nutritionist biologist.',
        challenge: 'Patients look for a nutritionist they can trust. The site had to explain who Nicole is, how she works and how to book a first visit, without sounding cold or clinical.',
        built: [
          'A single page that walks patients through who she is, her services and her method.',
          'A contact form that lands straight in her inbox.',
          'A calm visual style that works well on the phone, where most patients arrive.',
        ],
        outcome: 'A professional presence Nicole can share with every new patient.',
      },
      it: {
        category: 'Sito professionale',
        tagline: 'Una casa online chiara e affidabile per una nutrizionista.',
        client: 'Nicole Belentani, biologa nutrizionista.',
        challenge: 'I pazienti cercano una nutrizionista di cui fidarsi. Il sito doveva spiegare chi è Nicole, come lavora e come prenotare una prima visita, senza sembrare freddo o clinico.',
        built: [
          'Una pagina unica che accompagna il paziente: chi è, i suoi servizi, il suo metodo.',
          'Un modulo di contatto che arriva direttamente nella sua casella email.',
          'Uno stile calmo che funziona bene sul telefono, da dove arriva la maggior parte dei pazienti.',
        ],
        outcome: 'Una presenza professionale che Nicole può condividere con ogni nuovo paziente.',
      },
      es: {
        category: 'Web profesional',
        tagline: 'Una casa online clara y de confianza para una nutricionista.',
        client: 'Nicole Belentani, bióloga nutricionista.',
        challenge: 'Los pacientes buscan una nutricionista de confianza. La web tenía que explicar quién es Nicole, cómo trabaja y cómo reservar una primera visita, sin sonar fría ni clínica.',
        built: [
          'Una sola página que acompaña al paciente: quién es, sus servicios, su método.',
          'Un formulario de contacto que llega directamente a su correo.',
          'Un estilo tranquilo que funciona bien en el móvil, desde donde llega la mayoría de los pacientes.',
        ],
        outcome: 'Una presencia profesional que Nicole puede compartir con cada nuevo paciente.',
      },
    },
  },
  {
    slug: 'il-ponte',
    name: 'Il Ponte Mercabarna',
    year: '2026',
    url: 'https://ilponte.vercel.app/',
    cover: '/screenshots/ilponte.webp',
    stack: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    role: {
      en: 'Design and development',
      it: 'Design e sviluppo',
      es: 'Diseño y desarrollo',
    },
    images: [
      { src: '/screenshots/ilponte.webp', kind: 'desktop', caption: { en: 'Home page', it: 'La home', es: 'La home' } },
    ],
    text: {
      en: {
        category: 'Restaurant website',
        tagline: 'An Italian pizza bar in Barcelona, with a menu the owner updates himself.',
        client: 'Il Ponte, a pizza bar at Mercabarna, Barcelona: pizza, Sicilian street food, breakfast and quick lunches.',
        challenge: 'The menu of the day changes every day. The owner needed a site that shows it without calling a developer each time.',
        built: [
          'A fast single-page site with no build step: it loads instantly, even on a weak connection.',
          'The menu of the day as a PDF the owner replaces himself: same file name, and it\'s online.',
          'Photos optimised for the web, and simple instructions to update everything.',
        ],
        outcome: 'A site that stays current every day with almost no effort from the owner.',
      },
      it: {
        category: 'Sito per ristorante',
        tagline: 'Un pizza bar italiano a Barcellona, con il menù che il titolare aggiorna da solo.',
        client: 'Il Ponte, pizza bar a Mercabarna, Barcellona: pizza, rosticceria siciliana, colazioni e pranzi veloci.',
        challenge: 'Il menù del giorno cambia ogni giorno. Al titolare serviva un sito che lo mostrasse senza chiamare uno sviluppatore ogni volta.',
        built: [
          'Un sito di una pagina, veloce e senza passaggi di build: si apre subito anche con una connessione debole.',
          'Il menù del giorno come PDF che il titolare sostituisce da solo: stesso nome del file, ed è online.',
          'Foto ottimizzate per il web e istruzioni semplici per aggiornare tutto.',
        ],
        outcome: 'Un sito sempre aggiornato, ogni giorno, quasi senza fatica per il titolare.',
      },
      es: {
        category: 'Web para restaurante',
        tagline: 'Un pizza bar italiano en Barcelona, con un menú que el dueño actualiza él mismo.',
        client: 'Il Ponte, pizza bar en Mercabarna, Barcelona: pizza, rosticería siciliana, desayunos y almuerzos rápidos.',
        challenge: 'El menú del día cambia cada día. El dueño necesitaba una web que lo mostrara sin llamar a un desarrollador cada vez.',
        built: [
          'Una web de una página, rápida y sin build: carga al instante incluso con mala conexión.',
          'El menú del día como PDF que el dueño sustituye él mismo: mismo nombre de archivo, y ya está online.',
          'Fotos optimizadas para la web e instrucciones sencillas para actualizarlo todo.',
        ],
        outcome: 'Una web siempre actualizada, cada día, casi sin esfuerzo para el dueño.',
      },
    },
  },
]

export function getCaseStudy(slug: string) {
  return caseStudies.find(c => c.slug === slug)
}

import type { Language } from '../i18n/translations'
import { depotText } from './content'

// Slides shown inside each project container (carousel).
// Images are screenshots of the real sites and apps (app data = demo names).

export type ProjectId = 'klienta' | 'sciaram33' | 'wth' | 'semmi' | 'nicole' | 'ponte'

export interface Slide {
  img: string
  title: string
  text: string
}

export interface ProjectSlides {
  site?: { label: string; href: string }
  slides: Slide[]
}

type T = [title: string, text: string]

const IMAGES: Record<ProjectId, string[]> = {
  klienta: [1, 2, 3, 4, 5, 6, 7].map(i => `/slides/kl-${i}.webp`),
  sciaram33: [1, 2, 3, 4, 5, 6, 7].map(i => `/slides/s33-${i}.webp`),
  wth: [1, 2, 3, 4, 5, 6, 7].map(i => `/slides/wth-${i}.webp`),
  semmi: [1, 2, 3, 4, 5, 6].map(i => `/slides/semmi-${i}.webp`),
  nicole: [1, 2, 3, 4, 5].map(i => `/slides/nicole-${i}.webp`),
  ponte: [1, 2, 3, 4, 5, 6].map(i => `/slides/ponte-${i}.webp`),
}

const SITES: Record<ProjectId, string> = {
  klienta: 'https://klienta.app',
  sciaram33: 'https://www.sciaram33.it',
  wth: 'https://www.woodentreehousesgp.com',
  semmi: 'https://www.dasemmi.it',
  nicole: 'https://nicolebelentani.vercel.app/',
  ponte: 'https://ilponte.vercel.app/',
}

const TEXT: Record<Language, Record<ProjectId, T[]>> = {
  it: {
    klienta: [
      ['Basta chat e quaderni.', 'Disdette, posti e pacchetti sparsi su WhatsApp: il problema da cui è nata Klienta.'],
      ['Con il nome del tuo studio.', 'Logo, colori e orari dello studio: i clienti aprono la loro app, non la nostra.'],
      ['Il cliente prenota da solo.', 'Apre un link con il suo PIN, vede i posti liberi e prenota. Anche a mezzanotte.'],
      ["L'appello in un tocco.", 'Segni chi c’era e il pacchetto si scala da solo. Niente conti a fine mese.'],
      ['I promemoria partono da soli.', 'La sera prima della lezione e quando il pacchetto sta finendo. Tu non scrivi niente.'],
      ['Clienti che tornano.', 'Lezioni fatte, settimane di fila, traguardi: un motivo in più per rinnovare.'],
      ['Tutto lo studio in una schermata.', 'Dal computer o dal telefono: lezioni di oggi, prenotazioni e clienti da seguire.'],
    ],
    sciaram33: [
      ['Un sito che somiglia allo studio.', 'Calmo ed elegante, con la prenotazione su WhatsApp sempre a portata di mano.'],
      ['Gli spazi, prima di entrare.', 'Sale e attrezzi raccontati con le foto vere: chi arriva sa già cosa trova.'],
      ['Le lezioni in tasca.', 'Ogni cliente ha la sua app: vede i posti liberi e prenota in un tocco.'],
      ['Il pacchetto sempre chiaro.', 'Lezioni fatte, prenotate e scadenza. Nessuno chiede più “quante me ne restano?”.'],
      ['La giornata in un colpo d’occhio.', 'Lezioni di oggi, prenotazioni, disdette e clienti da rinnovare (nomi di prova).'],
      ["L'app cresce con lo studio.", 'Le funzioni nuove si accendono quando servono, senza rifare niente.'],
      ['Ogni richiesta arriva diretta.', 'Modulo, WhatsApp e Instagram nello stesso posto: nessun contatto si perde.'],
    ],
    wth: [
      ['Una community, una casa online.', 'Una casetta sull’albero vicino a Bologna, dal 2012. Ora tutto il progetto vive in un sito.'],
      ['La storia, a capitoli.', 'Ogni parte del progetto ha la sua sezione, con foto vere e un documentario.'],
      ['Il bar su ruote.', 'La Casetta Alcolica spiegata in un colpo d’occhio: cos’è e dove trovarla.'],
      ['Lavori su commissione.', 'Allestimenti in legno per eventi, con un invito chiaro a collaborare.'],
      ["L'anima creativa.", 'La mostra d’arte e i murales: il sito racconta anche chi c’è dietro.'],
      ['Le feste.', 'Feste in casetta e in piazza, con il link per non perdersi la prossima.'],
      ['Lo shop.', 'Magliette e gadget presi in tempo reale da Fourthwall, con le foto da tutto il mondo.'],
    ],
    semmi: [
      ['Una bottega di paese, online.', 'Cinquant’anni di storia e un macellaio di ventisette: il racconto lavora per lui.'],
      ['Orari sempre giusti.', 'Feste, inverno, ritiro ordini: si aggiornano da soli. E dice se ora è aperto.'],
      ['Ordinare in tre passi.', 'Scrivi la mattina, ritiri il pomeriggio. Si capisce in dieci secondi.'],
      ['Il banco, in vetrina.', 'Carne fresca, salumi e grigliate su ordinazione, con le foto del negozio.'],
      ['Raccoglie le email dei clienti.', 'Un invito leggero per sconti e orari speciali: la bottega ha la sua lista.'],
      ['Chiama o scrivi in un tocco.', 'Telefono, WhatsApp e mappa sempre a portata: dal sito al bancone.'],
    ],
    nicole: [
      ['Fiducia al primo sguardo.', 'Chi è, dove riceve e il WhatsApp subito in alto, dove il paziente guarda.'],
      ['Una persona, non un ambulatorio.', 'La sua storia e il suo approccio, con un tono caldo e per niente clinico.'],
      ['Servizi chiari.', 'Sei percorsi spiegati in una riga: ognuno trova subito il suo.'],
      ['Il metodo in quattro passi.', 'Il paziente sa cosa succede dalla prima visita in poi.'],
      ['Prenotare è facile.', 'Modulo, telefono e mappa: la richiesta arriva diretta nella sua email.'],
    ],
    ponte: [
      ['Fa venire fame.', 'Un pizza bar italiano a Mercabarna, in spagnolo, italiano e inglese.'],
      ['Il menù del giorno.', 'Il titolare carica il PDF ed è online. Senza chiamare nessuno.'],
      ['Tutto il menù, con i prezzi.', 'Pizze, panuozzi e dolci divisi per categoria, facili da sfogliare dal telefono.'],
      ['Si mangia con gli occhi.', 'Una galleria di piatti veri, fatta per far venire voglia di passare.'],
      ['Le recensioni in vista.', '4,8 stelle su Google in primo piano: la fiducia arriva prima del primo morso.'],
      ['Dove e quando.', 'Orari, mappa e un tasto per chiamare e ordinare.'],
    ],
  },
  en: {
    klienta: [
      ['No more chats and notebooks.', 'Cancellations, spots and packages scattered across WhatsApp: the problem Klienta was born from.'],
      ["With your studio's name.", "The studio's logo, colours and hours: clients open their app, not ours."],
      ['Clients book on their own.', 'They open a link with their PIN, see the free spots and book. Even at midnight.'],
      ['Attendance in one tap.', 'Mark who came and the package updates itself. No end-of-month maths.'],
      ['Reminders go out on their own.', 'The evening before class and when a package is running out. You write nothing.'],
      ['Clients who come back.', 'Classes done, weeks in a row, milestones: one more reason to renew.'],
      ['The whole studio on one screen.', "From the computer or the phone: today's classes, bookings and clients to follow up."],
    ],
    sciaram33: [
      ['A site that feels like the studio.', 'Calm and elegant, with WhatsApp booking always one tap away.'],
      ['The rooms, before you walk in.', 'Rooms and equipment shown with real photos: newcomers know what to expect.'],
      ['Classes in your pocket.', 'Every client gets their own app: free spots at a glance, booking in one tap.'],
      ['The package, always clear.', 'Classes done, booked and the expiry date. Nobody asks “how many do I have left?”.'],
      ['The day at a glance.', "Today's classes, bookings, cancellations and clients to renew (demo names)."],
      ['The app grows with the studio.', 'New features get switched on when needed, without rebuilding anything.'],
      ['Every request lands directly.', 'Form, WhatsApp and Instagram in one place: no contact gets lost.'],
    ],
    wth: [
      ['One community, one home online.', 'A treehouse near Bologna since 2012. Now the whole project lives in one site.'],
      ['The story, in chapters.', 'Every part of the project has its own section, with real photos and a documentary.'],
      ['The bar on wheels.', 'The “Casetta Alcolica” explained at a glance: what it is and where to find it.'],
      ['Custom builds.', 'Wooden set-ups for events, with a clear invitation to work together.'],
      ['The creative side.', 'The art show and the murals: the site also tells who is behind it.'],
      ['The parties.', 'Parties at the treehouse and in town squares, with a link so you never miss the next one.'],
      ['The shop.', 'T-shirts and gadgets pulled live from Fourthwall, with photos from all over the world.'],
    ],
    semmi: [
      ['A village shop, online.', 'Fifty years of history and a 27-year-old butcher: the story does the selling.'],
      ['Opening hours that are always right.', "Holidays, winter, order pick-ups: they update themselves. And it says if it's open now."],
      ['Ordering in three steps.', 'Message in the morning, pick up in the afternoon. Clear in ten seconds.'],
      ['The counter, on display.', 'Fresh meat, cured meats and BBQ cuts to order, with photos of the shop.'],
      ['It collects customer emails.', 'A light invitation for discounts and special hours: the shop has its own list.'],
      ['Call or text in one tap.', 'Phone, WhatsApp and map always at hand: from the site to the counter.'],
    ],
    nicole: [
      ['Trust at first sight.', 'Who she is, where she works and WhatsApp right at the top, where patients look.'],
      ['A person, not a clinic.', 'Her story and her approach, in a warm tone that never feels clinical.'],
      ['Clear services.', 'Six programmes explained in one line each: everyone finds theirs right away.'],
      ['The method in four steps.', 'Patients know what happens from the first visit on.'],
      ['Booking is easy.', 'Form, phone and map: requests land straight in her inbox.'],
    ],
    ponte: [
      ['It makes you hungry.', 'An Italian pizza bar at Mercabarna, in Spanish, Italian and English.'],
      ['The menu of the day.', 'The owner uploads the PDF and it is online. No need to call anyone.'],
      ['The full menu, with prices.', 'Pizzas, panuozzi and desserts by category, easy to browse on the phone.'],
      ['You eat with your eyes.', 'A gallery of real dishes, made to make you want to stop by.'],
      ['Reviews in plain sight.', '4.8 stars on Google up front: trust comes before the first bite.'],
      ['Where and when.', 'Opening hours, map and a button to call and order.'],
    ],
  },
  es: {
    klienta: [
      ['Adiós a chats y libretas.', 'Cancelaciones, plazas y bonos repartidos por WhatsApp: el problema del que nació Klienta.'],
      ['Con el nombre de tu estudio.', 'Logo, colores y horarios del estudio: los clientes abren su app, no la nuestra.'],
      ['El cliente reserva solo.', 'Abre un enlace con su PIN, ve las plazas libres y reserva. Incluso a medianoche.'],
      ['La asistencia en un toque.', 'Marcas quién vino y el bono se descuenta solo. Sin cuentas a fin de mes.'],
      ['Los recordatorios salen solos.', 'La noche antes de la clase y cuando el bono se acaba. Tú no escribes nada.'],
      ['Clientes que vuelven.', 'Clases hechas, semanas seguidas, metas: un motivo más para renovar.'],
      ['Todo el estudio en una pantalla.', 'Desde el ordenador o el móvil: clases de hoy, reservas y clientes a seguir.'],
    ],
    sciaram33: [
      ['Una web que se parece al estudio.', 'Tranquila y elegante, con la reserva por WhatsApp siempre a mano.'],
      ['Los espacios, antes de entrar.', 'Salas y máquinas con fotos reales: quien llega ya sabe qué va a encontrar.'],
      ['Las clases en el bolsillo.', 'Cada cliente tiene su app: ve las plazas libres y reserva en un toque.'],
      ['El bono siempre claro.', 'Clases hechas, reservadas y caducidad. Nadie pregunta “¿cuántas me quedan?”.'],
      ['El día de un vistazo.', 'Clases de hoy, reservas, cancelaciones y clientes por renovar (nombres de prueba).'],
      ['La app crece con el estudio.', 'Las funciones nuevas se activan cuando hacen falta, sin rehacer nada.'],
      ['Cada consulta llega directa.', 'Formulario, WhatsApp e Instagram en un mismo sitio: no se pierde ningún contacto.'],
    ],
    wth: [
      ['Una comunidad, una casa online.', 'Una casa del árbol cerca de Bolonia desde 2012. Ahora todo el proyecto vive en una web.'],
      ['La historia, por capítulos.', 'Cada parte del proyecto tiene su sección, con fotos reales y un documental.'],
      ['El bar sobre ruedas.', 'La “Casetta Alcolica” explicada de un vistazo: qué es y dónde encontrarla.'],
      ['Trabajos por encargo.', 'Montajes de madera para eventos, con una invitación clara a colaborar.'],
      ['El lado creativo.', 'La muestra de arte y los murales: la web cuenta también quién está detrás.'],
      ['Las fiestas.', 'Fiestas en la casa y en la plaza, con el enlace para no perderse la próxima.'],
      ['La tienda.', 'Camisetas y regalos sacados en tiempo real de Fourthwall, con fotos de todo el mundo.'],
    ],
    semmi: [
      ['Una tienda de pueblo, online.', 'Cincuenta años de historia y un carnicero de veintisiete: la historia vende sola.'],
      ['Horarios siempre correctos.', 'Festivos, invierno, recogida de pedidos: se actualizan solos. Y dice si ahora está abierto.'],
      ['Pedir en tres pasos.', 'Escribes por la mañana, recoges por la tarde. Se entiende en diez segundos.'],
      ['El mostrador, a la vista.', 'Carne fresca, embutidos y parrilla por encargo, con fotos de la tienda.'],
      ['Recoge los emails de los clientes.', 'Una invitación ligera para descuentos y horarios especiales: la tienda tiene su lista.'],
      ['Llama o escribe en un toque.', 'Teléfono, WhatsApp y mapa siempre a mano: de la web al mostrador.'],
    ],
    nicole: [
      ['Confianza a primera vista.', 'Quién es, dónde atiende y el WhatsApp arriba del todo, donde mira el paciente.'],
      ['Una persona, no una consulta.', 'Su historia y su enfoque, con un tono cercano y nada clínico.'],
      ['Servicios claros.', 'Seis programas explicados en una línea: cada uno encuentra el suyo enseguida.'],
      ['El método en cuatro pasos.', 'El paciente sabe qué pasa desde la primera visita.'],
      ['Reservar es fácil.', 'Formulario, teléfono y mapa: la consulta llega directa a su correo.'],
    ],
    ponte: [
      ['Da hambre.', 'Un pizza bar italiano en Mercabarna, en español, italiano e inglés.'],
      ['El menú del día.', 'El dueño sube el PDF y ya está online. Sin llamar a nadie.'],
      ['Todo el menú, con precios.', 'Pizzas, panuozzi y postres por categoría, fáciles de ver desde el móvil.'],
      ['Se come con los ojos.', 'Una galería de platos reales, hecha para dar ganas de pasar.'],
      ['Las reseñas a la vista.', '4,8 estrellas en Google en primer plano: la confianza llega antes del primer bocado.'],
      ['Dónde y cuándo.', 'Horarios, mapa y un botón para llamar y pedir.'],
    ],
  },
}

const SITE_LABEL: Record<Language, string> = { it: 'Il sito', en: 'Live site', es: 'La web' }

// ---------- Story: problem → what I built → result ----------

export type MockId =
  | 'kl-brand' | 'kl-book' | 'kl-roll' | 'kl-remind'
  | 'wth-home' | 'wth-rooms' | 'wth-party' | 'wth-shop'
  | 's33-site' | 's33-book' | 's33-pack' | 's33-day'
  | 'semmi-site' | 'semmi-hours' | 'semmi-order' | 'semmi-mail'
  | 'nicole-site' | 'nicole-services' | 'nicole-method' | 'nicole-contact'
  | 'ponte-site' | 'ponte-day' | 'ponte-menu' | 'ponte-reviews'

export interface Chapter {
  tag: 'problem' | 'solution' | 'result' | 'story'
  label?: string
  stats?: { n: string; l: string }[]
  timeline?: { y: string; l: string }[]
  photo?: string
  contact?: boolean
  title: string
  text: string
  img?: string
  door: string // image painted on the container door
  mock?: MockId
  bubbles?: string[] // problem: what customers kept asking
  checks?: string[] // result
  tools?: { role: string; list: string } // what I did and what it is built with
}

export interface ProjectStory {
  name: string
  category: string
  color: string
  logo?: string
  monogram?: string
  markBg?: string
  site?: { label: string; href: string }
  chapters: Chapter[]
}

type Meta = { name: string; color: string; logo?: string; monogram?: string; markBg?: string }
const META: Record<ProjectId, Meta> = {
  klienta: { name: 'Klienta', color: '#1F7A4A', logo: '/logos/klienta.png' },
  sciaram33: { name: 'Sciaram33', color: '#8C3B3B', logo: '/logos/sciaram33.png' },
  wth: { name: 'Wooden Tree House', color: '#6E4B2E', logo: '/logos/wth.png' },
  semmi: { name: 'Da Semmi', color: '#B5412F', logo: '/logos/semmi.png', markBg: '#FFFFFF' },
  nicole: { name: 'Nicole Belentani', color: '#2E6B5E', monogram: 'NB' },
  ponte: { name: 'Il Ponte', color: '#D9A23A', logo: '/logos/ponte.png' },
}

// which slides of TEXT/IMAGES tell the "what I built" part, and which ones get a rebuilt screen
const SOLUTION: Record<ProjectId, { i: number; mock?: MockId }[]> = {
  klienta: [{ i: 1, mock: 'kl-brand' }, { i: 2, mock: 'kl-book' }, { i: 3, mock: 'kl-roll' }, { i: 4, mock: 'kl-remind' }],
  wth: [{ i: 0, mock: 'wth-home' }, { i: 1, mock: 'wth-rooms' }, { i: 5, mock: 'wth-party' }, { i: 6, mock: 'wth-shop' }],
  sciaram33: [{ i: 0, mock: 's33-site' }, { i: 2, mock: 's33-book' }, { i: 3, mock: 's33-pack' }, { i: 4, mock: 's33-day' }],
  semmi: [{ i: 0, mock: 'semmi-site' }, { i: 1, mock: 'semmi-hours' }, { i: 2, mock: 'semmi-order' }, { i: 4, mock: 'semmi-mail' }],
  nicole: [{ i: 0, mock: 'nicole-site' }, { i: 2, mock: 'nicole-services' }, { i: 3, mock: 'nicole-method' }, { i: 4, mock: 'nicole-contact' }],
  ponte: [{ i: 0, mock: 'ponte-site' }, { i: 1, mock: 'ponte-day' }, { i: 2, mock: 'ponte-menu' }, { i: 4, mock: 'ponte-reviews' }],
}

type Frame = {
  category: string
  problem: [string, string]
  bubbles: string[]
  result: [string, string]
  checks: string[]
  override?: Record<number, [string, string]>
}

const FRAME: Record<Language, Record<ProjectId, Frame>> = {
  it: {
    klienta: {
      category: 'App per studi di pilates e yoga',
      problem: ['Prima: WhatsApp e quaderno.', 'Chi viene stasera, chi disdice, quante lezioni restano: per i titolari di studi di pilates e yoga erano ore di messaggi ogni settimana.'],
      bubbles: ['C’è posto alle 18?', 'Mercoledì non vengo 🙏', 'Quante lezioni mi restano?'],
      result: ['Le sere tornano libere.', 'Le domande di tutti i giorni ora hanno una risposta nell’app. Al titolare resta il tempo per insegnare.'],
      checks: ['Prenotazioni e disdette senza messaggi', 'Pacchetti che si aggiornano da soli', 'Ore risparmiate ogni settimana'],
    },
    sciaram33: {
      category: 'Studio di pilates e yoga · sito + app',
      problem: ['Uno studio curato, gestito a mano.', 'Silvia voleva un sito all’altezza dello studio e passava ore a gestire prenotazioni e pacchetti in chat.'],
      bubbles: ['Posso venire giovedì?', 'Mi segni la lezione?', 'Quante me ne restano?'],
      result: ['Silvia insegna, l’app gestisce.', 'I clienti prenotano e controllano il pacchetto da soli. A lei arriva tutto in una schermata.'],
      checks: ['Prenotazioni senza chat', 'Niente conti a memoria', 'Ore di messaggi risparmiate'],
    },
    wth: {
      category: 'Casa sull’albero e community · Bologna',
      problem: ['Una community sparsa sui social.', 'Feste, casetta, bar su ruote e shop vivevano tra post e passaparola: chi arrivava non trovava un posto unico.'],
      bubbles: ['Quando è la prossima festa?', 'Dove trovo la casetta alcolica?', 'Le maglie dove si comprano?'],
      result: ['Un indirizzo da dare a tutti.', 'Basta un link in bio: feste, casetta, collaborazioni e shop in un posto solo, aperto da ovunque.'],
      checks: ['Tutto il progetto in un link', 'Meno domande in DM', 'Shop sempre aperto'],
      override: { 0: ['Una casa digitale, ovunque.', 'Un indirizzo solo per tutto il mondo della casetta, bello da aprire anche dal telefono.'] },
    },
    semmi: {
      category: 'Macelleria di paese · Pieve di Cento',
      problem: ['Una bottega storica, invisibile online.', 'Cinquant’anni di storia, ma per sapere orari o come ordinare bisognava telefonare.'],
      bubbles: ['Siete aperti oggi?', 'Si può ritirare il pomeriggio?', 'Che orari fate a Natale?'],
      result: ['Meno telefonate, più tempo al banco.', 'Orari, ordini e contatti sono sempre giusti online. Samuele risponde solo a chi ordina.'],
      checks: ['Orari e feste sempre aggiornati', 'Ordini spiegati in tre passi', 'Una lista email tutta sua'],
    },
    nicole: {
      category: 'Nutrizionista · San Giovanni in Persiceto',
      problem: ['Giovane e appena partita.', 'Una nutrizionista appena iscritta all’albo doveva farsi trovare e ispirare fiducia da subito.'],
      bubbles: ['Di cosa si occupa?', 'Come funziona la prima visita?', 'Dove riceve?'],
      result: ['I pazienti arrivano già informati.', 'Chi la contatta sa già chi è, come lavora e cosa aspettarsi. Meno spiegazioni, più visite.'],
      checks: ['Servizi e metodo chiari', 'Richieste dirette in email', 'Fiducia prima del primo incontro'],
    },
    ponte: {
      category: 'Pizzeria a Mercabarna · Barcellona',
      problem: ['Il menù cambia ogni giorno.', 'In un mercato dove si lavora dall’alba, i clienti volevano sapere cosa c’era oggi senza chiamare.'],
      bubbles: ['Cosa c’è oggi di menù?', 'Fino a che ora siete aperti?', 'Si può ordinare al telefono?'],
      result: ['Il menù del giorno, senza chiamate.', 'Il titolare lo carica la mattina e i clienti lo vedono subito, in tre lingue.'],
      checks: ['Aggiornato dal titolare in un minuto', 'Menù e prezzi sempre online', 'Spagnolo, italiano e inglese'],
    },
  },
  en: {
    klienta: {
      category: 'App for pilates and yoga studios',
      problem: ['Before: WhatsApp and a notebook.', 'Who’s coming tonight, who cancels, how many classes are left: for pilates and yoga studio owners it meant hours of messages every week.'],
      bubbles: ['Any spot at 6pm?', 'Can’t make it Wednesday 🙏', 'How many classes do I have left?'],
      result: ['Evenings are free again.', 'Everyday questions now get answered by the app. The owner gets time back to teach.'],
      checks: ['Bookings and cancellations without messages', 'Packages that update themselves', 'Hours saved every week'],
    },
    sciaram33: {
      category: 'Pilates and yoga studio · site + app',
      problem: ['A beautiful studio, run by hand.', 'Silvia wanted a website that matched her studio, and spent hours handling bookings and packages in chats.'],
      bubbles: ['Can I come on Thursday?', 'Can you book me in?', 'How many do I have left?'],
      result: ['Silvia teaches, the app does the rest.', 'Clients book and check their package on their own. She sees everything on one screen.'],
      checks: ['Bookings without chats', 'No more mental maths', 'Hours of messages saved'],
    },
    wth: {
      category: 'Treehouse and community · Bologna',
      problem: ['A community scattered across social media.', 'Parties, the treehouse, the bar on wheels and the shop lived in posts and word of mouth: newcomers found no single place.'],
      bubbles: ['When is the next party?', 'Where’s the bar on wheels?', 'Where can I buy the t-shirts?'],
      result: ['One address to give everyone.', 'One link in bio: parties, treehouse, collaborations and shop in one place, open from anywhere.'],
      checks: ['The whole project in one link', 'Fewer questions in DMs', 'A shop that never closes'],
      override: { 0: ['A digital home, anywhere.', 'One address for the whole treehouse world, nice to open on a phone too.'] },
    },
    semmi: {
      category: 'Village butcher · Pieve di Cento',
      problem: ['A historic shop, invisible online.', 'Fifty years of history, but to find opening hours or how to order you had to call.'],
      bubbles: ['Are you open today?', 'Can I pick up in the afternoon?', 'What are your Christmas hours?'],
      result: ['Fewer calls, more time at the counter.', 'Hours, orders and contacts are always right online. Samuele only answers people who order.'],
      checks: ['Hours and holidays always updated', 'Ordering explained in three steps', 'An email list of his own'],
    },
    nicole: {
      category: 'Nutritionist · San Giovanni in Persiceto',
      problem: ['Young and just starting out.', 'A newly registered nutritionist needed to be found and to inspire trust from day one.'],
      bubbles: ['What do you specialise in?', 'How does the first visit work?', 'Where do you see patients?'],
      result: ['Patients arrive already informed.', 'People who get in touch already know who she is, how she works and what to expect. Less explaining, more visits.'],
      checks: ['Clear services and method', 'Requests straight to her inbox', 'Trust before the first meeting'],
    },
    ponte: {
      category: 'Pizzeria at Mercabarna · Barcelona',
      problem: ['The menu changes every day.', 'In a market where work starts at dawn, customers wanted to know what was on today without calling.'],
      bubbles: ['What’s on the menu today?', 'Until what time are you open?', 'Can I order by phone?'],
      result: ['The daily menu, no calls needed.', 'The owner uploads it in the morning and customers see it right away, in three languages.'],
      checks: ['Updated by the owner in a minute', 'Menu and prices always online', 'Spanish, Italian and English'],
    },
  },
  es: {
    klienta: {
      category: 'App para estudios de pilates y yoga',
      problem: ['Antes: WhatsApp y libreta.', 'Quién viene esta noche, quién cancela, cuántas clases quedan: para los dueños de estudios de pilates y yoga eran horas de mensajes cada semana.'],
      bubbles: ['¿Hay plaza a las 18?', 'El miércoles no voy 🙏', '¿Cuántas clases me quedan?'],
      result: ['Las tardes vuelven a ser libres.', 'Las preguntas de cada día ahora las responde la app. Al dueño le queda tiempo para dar clase.'],
      checks: ['Reservas y cancelaciones sin mensajes', 'Bonos que se actualizan solos', 'Horas ahorradas cada semana'],
    },
    sciaram33: {
      category: 'Estudio de pilates y yoga · web + app',
      problem: ['Un estudio cuidado, gestionado a mano.', 'Silvia quería una web a la altura de su estudio y pasaba horas gestionando reservas y bonos por chat.'],
      bubbles: ['¿Puedo ir el jueves?', '¿Me apuntas a la clase?', '¿Cuántas me quedan?'],
      result: ['Silvia da clase, la app gestiona.', 'Los clientes reservan y miran su bono solos. A ella le llega todo en una pantalla.'],
      checks: ['Reservas sin chats', 'Sin cuentas de memoria', 'Horas de mensajes ahorradas'],
    },
    wth: {
      category: 'Casa del árbol y comunidad · Bolonia',
      problem: ['Una comunidad repartida por las redes.', 'Fiestas, casa, bar sobre ruedas y tienda vivían entre posts y boca a boca: quien llegaba no encontraba un sitio único.'],
      bubbles: ['¿Cuándo es la próxima fiesta?', '¿Dónde está el bar sobre ruedas?', '¿Dónde se compran las camisetas?'],
      result: ['Una dirección para darle a todos.', 'Un enlace en la bio: fiestas, casa, colaboraciones y tienda en un solo sitio, abierto desde cualquier lugar.'],
      checks: ['Todo el proyecto en un enlace', 'Menos preguntas por DM', 'Una tienda siempre abierta'],
      override: { 0: ['Una casa digital, en cualquier lugar.', 'Una sola dirección para todo el mundo de la casa, bonita de abrir también desde el móvil.'] },
    },
    semmi: {
      category: 'Carnicería de pueblo · Pieve di Cento',
      problem: ['Una tienda histórica, invisible online.', 'Cincuenta años de historia, pero para saber horarios o cómo pedir había que llamar.'],
      bubbles: ['¿Abrís hoy?', '¿Se puede recoger por la tarde?', '¿Qué horario tenéis en Navidad?'],
      result: ['Menos llamadas, más tiempo en el mostrador.', 'Horarios, pedidos y contactos siempre correctos online. Samuele solo atiende a quien pide.'],
      checks: ['Horarios y festivos al día', 'Pedidos explicados en tres pasos', 'Una lista de emails propia'],
    },
    nicole: {
      category: 'Nutricionista · San Giovanni in Persiceto',
      problem: ['Joven y recién empezando.', 'Una nutricionista recién colegiada necesitaba que la encontraran e inspirar confianza desde el primer día.'],
      bubbles: ['¿De qué te ocupas?', '¿Cómo es la primera visita?', '¿Dónde atiendes?'],
      result: ['Los pacientes llegan ya informados.', 'Quien la contacta ya sabe quién es, cómo trabaja y qué esperar. Menos explicaciones, más visitas.'],
      checks: ['Servicios y método claros', 'Consultas directas a su correo', 'Confianza antes del primer encuentro'],
    },
    ponte: {
      category: 'Pizzería en Mercabarna · Barcelona',
      problem: ['El menú cambia cada día.', 'En un mercado donde se trabaja desde el amanecer, los clientes querían saber qué había hoy sin llamar.'],
      bubbles: ['¿Qué hay hoy de menú?', '¿Hasta qué hora abrís?', '¿Se puede pedir por teléfono?'],
      result: ['El menú del día, sin llamadas.', 'El dueño lo sube por la mañana y los clientes lo ven al momento, en tres idiomas.'],
      checks: ['Lo actualiza el dueño en un minuto', 'Menú y precios siempre online', 'Español, italiano e inglés'],
    },
  },
}

// What each project is built with (same facts as data/caseStudies.ts)
const TOOLS: Record<ProjectId, string> = {
  klienta: 'React · TypeScript · Supabase · Lovable · Claude Code',
  sciaram33: 'React · TypeScript · Tailwind · Supabase · Sanity',
  wth: 'React · TypeScript · Tailwind · Fourthwall · Brevo',
  semmi: 'React · TypeScript · Tailwind · Brevo',
  nicole: 'React · TypeScript · Tailwind · Formspree',
  ponte: 'HTML · CSS · JavaScript',
}
const ROLE: Record<Language, { client: string; product: string; about: string; python: string }> = {
  it: { client: 'Rapporto con il cliente, design e sviluppo', product: 'Prodotto, design e sviluppo', about: 'Strumenti che uso', python: 'un po’ di Python' },
  en: { client: 'Client relationship, design and development', product: 'Product, design and development', about: 'Tools I use', python: 'some Python' },
  es: { client: 'Relación con el cliente, diseño y desarrollo', product: 'Producto, diseño y desarrollo', about: 'Herramientas que uso', python: 'algo de Python' },
}

export function getStory(lang: Language, id: ProjectId): ProjectStory {
  const f = FRAME[lang][id]
  const m = META[id]
  const texts = TEXT[lang][id]
  const imgs = IMAGES[id]
  const chapters: Chapter[] = [
    { tag: 'problem', title: f.problem[0], text: f.problem[1], bubbles: f.bubbles, door: imgs[0] },
    ...SOLUTION[id].map(({ i, mock }) => {
      const [title, text] = f.override?.[i] ?? texts[i]
      return { tag: 'solution' as const, title, text, img: mock ? undefined : imgs[i], door: imgs[i], mock }
    }),
    { tag: 'result', title: f.result[0], text: f.result[1], checks: f.checks, tools: { role: id === 'klienta' ? ROLE[lang].product : ROLE[lang].client, list: TOOLS[id] }, door: imgs[imgs.length - 1] },
  ]
  return { name: m.name, category: f.category, color: m.color, logo: m.logo, monogram: m.monogram, markBg: m.markBg, site: { label: SITE_LABEL[lang], href: SITES[id] }, chapters }
}

export const VISIT: Record<Language, string> = { it: 'Visita il sito', en: 'Visit the site', es: 'Visita la web' }

export const TAGS: Record<Language, Record<Chapter['tag'], string>> = {
  it: { problem: 'Il problema', solution: 'La soluzione', result: 'Il risultato', story: 'La mia storia' },
  en: { problem: 'The problem', solution: 'The solution', result: 'The result', story: 'My story' },
  es: { problem: 'El problema', solution: 'La solución', result: 'El resultado', story: 'Mi historia' },
}

export const PROJECT_IDS: ProjectId[] = ['klienta', 'sciaram33', 'wth', 'semmi', 'nicole', 'ponte']

export const CAROUSEL_UI: Record<Language, { prev: string; next: string; want: string; of: string }> = {
  it: { prev: 'Precedente', next: 'Successiva', want: 'Ne voglio uno così', of: 'di' },
  en: { prev: 'Previous', next: 'Next', want: 'I want one like this', of: 'of' },
  es: { prev: 'Anterior', next: 'Siguiente', want: 'Quiero uno así', of: 'de' },
}

// ---------- About me, told the same way ----------

const ABOUT_VIS: Record<Language, { label: string; contact: string; people: string; years: string; editions: string; deg: string; master: string; consult: string; digital: string; sales: string; target: string; team: string; cities: string; events: string; checks: string[]; role: string }> = {
  it: { label: 'Chi sono', contact: 'Contatti', people: 'persone a evento', years: 'anni di eventi e marketing', editions: 'edizioni', deg: 'Laurea in Economia', master: 'Master Green Economy', consult: 'Consulente aziendale', digital: 'Siti e web app', sales: 'Vendite B2B (SDR/BDR)',
    target: 'vendite a piccole attività', team: 'obiettivi raggiunti con costanza', cities: 'città europee', events: 'arte e musica', checks: ['Siti web per attività locali', 'App per organizzare il lavoro', 'Assistenza anche dopo il lancio'], role: 'Web designer · Barcellona' },
  en: { label: 'About me', contact: 'Contact', people: 'people per event', years: 'years of events and marketing', editions: 'editions', deg: 'Degree in Economics', master: 'Master’s in Green Economy', consult: 'Business consultant', digital: 'Websites and web apps', sales: 'B2B sales (SDR/BDR)',
    target: 'sales to small businesses', team: 'targets met consistently', cities: 'European cities', events: 'art and music', checks: ['Websites for local businesses', 'Apps to organise your work', 'Support after launch too'], role: 'Web designer · Barcelona' },
  es: { label: 'Sobre mí', contact: 'Contacto', people: 'personas por evento', years: 'años de eventos y marketing', editions: 'ediciones', deg: 'Grado en Economía', master: 'Máster Green Economy', consult: 'Consultor de empresas', digital: 'Webs y web apps', sales: 'Ventas B2B (SDR/BDR)',
    target: 'ventas a pequeños negocios', team: 'objetivos cumplidos con constancia', cities: 'ciudades europeas', events: 'arte y música', checks: ['Webs para negocios locales', 'Apps para organizar el trabajo', 'Soporte también después del lanzamiento'], role: 'Diseñador web · Barcelona' },
}

export function getAboutStory(lang: Language): ProjectStory {
  const a = depotText[lang].about
  const v = ABOUT_VIS[lang]
  const ch = a.chapters
  const photo = '/matte.webp'
  const door = '/about-door.webp'
  const chapters: Chapter[] = [
    { tag: 'story', label: v.label, title: a.titleStart + a.titleAccent, text: a.body, photo, door },
    { tag: 'story', title: ch[0].title, text: ch[0].text, stats: [{ n: 'B2B', l: v.target }, { n: '✓', l: v.team }], door },
    { tag: 'story', title: ch[1].title, text: ch[1].text, stats: [{ n: '10+', l: v.years }, { n: '4', l: v.cities }], door },
    { tag: 'story', title: ch[2].title, text: ch[2].text, timeline: [{ y: '2021', l: v.deg }, { y: '', l: v.master }, { y: '', l: v.consult }, { y: '', l: v.sales }, { y: '2026', l: v.digital }], door },
    { tag: 'result', label: v.contact, title: ch[3].title, text: a.contactTitle, checks: v.checks, tools: { role: ROLE[lang].about, list: `React · TypeScript · Tailwind · Supabase · Claude Code · ${ROLE[lang].python}` }, contact: true, door },
  ]
  return { name: "Matteo D'Angelo", category: v.role, color: '#7621B0', logo: photo, chapters }
}

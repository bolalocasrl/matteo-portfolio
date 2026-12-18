import type { Language } from '../i18n/translations'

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
  semmi: 'https://macelleria-da-semmi.vercel.app/',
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

export function getProjectSlides(lang: Language, id: ProjectId): ProjectSlides {
  const imgs = IMAGES[id]
  return {
    site: { label: SITE_LABEL[lang], href: SITES[id] },
    slides: TEXT[lang][id].map(([title, text], i) => ({ img: imgs[i], title, text })),
  }
}

export const PROJECT_IDS: ProjectId[] = ['klienta', 'sciaram33', 'wth', 'semmi', 'nicole', 'ponte']

export const CAROUSEL_UI: Record<Language, { prev: string; next: string; want: string; of: string }> = {
  it: { prev: 'Precedente', next: 'Successiva', want: 'Ne voglio uno così', of: 'di' },
  en: { prev: 'Previous', next: 'Next', want: 'I want one like this', of: 'of' },
  es: { prev: 'Anterior', next: 'Siguiente', want: 'Quiero uno así', of: 'de' },
}

import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import type { Language } from '../i18n/translations'
import type { MockId } from './slides'

// Rebuilt screens for the stories: drawn at 480×270 and scaled to fit the slot.

const W = 480
const H = 270

export function Fit({ children, crop = 0 }: { children: ReactNode; crop?: number }) {
  const box = useRef<HTMLDivElement>(null)
  const [s, setS] = useState(1)
  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(() => {
      const r = el.getBoundingClientRect()
      if (r.width && r.height) setS(Math.min(r.width / (W - 2 * crop), r.height / H))
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [crop])
  return (
    <div className="mk-fit" ref={box}>
      <div className="mk-stage" style={{ width: W, height: H, transform: `translate(-50%, -50%) scale(${s})` }}>{children}</div>
    </div>
  )
}

// ---------- words used inside the screens ----------

const WORDS = {
  it: {
    hi: 'Ciao, Giulia', next: 'La tua prossima lezione', week: 'Questa settimana', book: 'Prenota', booked: '✓ Prenotata',
    waitlist: 'In lista', full: 'Completa', free: (n: number) => `${n} posti liberi`, bookTitle: 'Prenota una lezione',
    days: ['L 9', 'M 10', 'M 11', 'G 12', 'V 13'], roll: 'Appello', rollSub: 'Boxe · oggi 18:30 ·', of4: '4 su 4',
    pack: 'Pacchetto', left: (n: number) => `restano ${n}`, packDone: 'pacchetto finito',
    lockDate: 'mercoledì 11 novembre', remindT: 'Promemoria', remind: 'Domani alle 7:30 allenamento con Marco.',
    expT: 'Pacchetto in scadenza', exp: 'Ti restano 2 sedute.',
    cLogo: 'il tuo logo', cColors: 'i tuoi colori', cHours: 'i tuoi orari', cMidnight: 'anche a mezzanotte', cWait: 'lista d’attesa',
    cOneLess: 'un posto in meno, nessun messaggio', cWho: 'sai chi c’era', cMinus: '−1 dal pacchetto', cRenew: 'sai chi deve rinnovare',
    cEve: 'la sera prima', cEnd: 'quando sta per finire', cNothing: 'tu non hai scritto niente ✓',
    cBio: 'un link in bio', cAnywhere: 'aperto da ovunque',
    rooms: ['La Casetta', 'Casetta Alcolica', 'Allestimenti', 'Arte', 'Feste', 'Shop'],
    partyTag: '05 · Le nostre feste', partySub: 'Festa in casetta · su invito', newsTag: 'Resta aggiornato',
    news: 'La prossima festa la sai prima tu.', email: 'la tua email', subscribe: 'Iscriviti',
    prods: ['Maglia', 'Quaderno', 'Gadget'], order: 'Ordina', cPrint: 'stampato su ordinazione', cOpen: 'sempre aperto',
    s33Classes: [['09:00 · Pilates Class', 'Al completo'], ['18:00 · Pilates Class', 'Ci vediamo martedì!'], ['19:15 · SOFT Pilates', '4 posti liberi']],
    s33Pack: 'Il tuo pacchetto', s33PackSub: '10 lezioni · 2 mesi', s33Done: 'Fatte', s33Booked: 'Prenotate', s33ToBook: 'Da prenotare',
    s33Exp: 'Scade il 15 febbraio', cNoMaths: 'niente conti a memoria', cBookTap: 'prenota in un tocco',
    today: 'Oggi', nav: ['Oggi', 'Calendario', 'Clienti', 'Pacchetti'], lessons: 'lezioni', bookings: 'prenotazioni', cancels: 'disdette', toRenew: 'da rinnovare',
    s33Rows: [['09:00 Pilates Class', '6/6'], ['18:00 Pilates Class', '5/6'], ['19:15 SOFT Pilates', '2/6']],
    clientsFollow: 'Clienti da seguire', demo: 'nomi di prova', cWhatsapp: 'prenota su WhatsApp',
    openNow: 'Aperto ora · chiude alle 13', hoursT: 'La settimana, per intero', holidays: 'Orari delle feste',
    hol: [['mer 23 dic', '7–13 e 16–19'], ['ven 25 dic', 'chiuso'], ['gio 31 dic', '7–13']], weekD: ['lun', 'mar', 'mer', 'gio', 'ven', 'sab'],
    cAuto: 'si aggiornano da soli', steps: [['Scrivi o telefona', 'La mattina, su WhatsApp o al telefono.'], ['Ti confermiamo', 'Ci accordiamo sull’orario di ritiro.'], ['Passi a ritirare', 'Dalle 17 alle 19, da lunedì a giovedì.']],
    bubble: 'Buongiorno! 1 kg di macinato per stasera?', mailT: 'Lasciaci la mail', mailSub: 'Sconti, orari speciali e promozioni.',
    mailBtn: 'Iscrivimi', newSub: 'Nuova iscritta ✓', cList: 'la lista è della bottega',
    services: ['Valutazione nutrizionale', 'Piani personalizzati', 'Nutrizione clinica', 'Nutrizione sportiva', 'Gravidanza', 'Educazione alimentare'],
    methodT: 'Il mio metodo', method: [['Anamnesi', 'Storia e obiettivi'], ['Piano', 'Su misura per te'], ['Monitoraggio', 'Controlli periodici'], ['Autonomia', 'Scelte consapevoli']],
    formT: 'Contattami', fName: 'Il tuo nome', fNameV: 'Giulia', fMsg: 'Messaggio', fMsgV: 'Vorrei prenotare una prima visita.', send: 'Invia messaggio',
    mailIn: 'Nuova richiesta di consulenza', mailFrom: 'da Giulia · adesso', cDirect: 'arriva nella sua email', cAlbo: 'iscritta all’albo',
    langs: 'ES · IT · EN', dayT: 'Menù del giorno', dayItems: [['Primo', 'Lasagna della casa'], ['Secondo', 'Salmone alla piastra'], ['Dolce', 'Cannolo siciliano']],
    updated: 'aggiornato oggi alle 08:12', upload: 'Carica il PDF', uploaded: 'menu-oggi.pdf ✓', cNoCall: 'nessuno deve chiamare',
    menuCats: ['Pizze', 'Panuozzo', 'Da piluccare', 'Dolci'], menu: [['Marinara', '6,90 €'], ['Margherita', '7,50 €'], ['Siciliana', '8,90 €'], ['Capricciosa', '11,00 €']],
    onGoogle: 'su Google', reviews: [['“Pizze buonissime, 5 stelle!”', 'J. · Local Guide'], ['“Cibo fantastico e gente gentile.”', 'A. · 3 recensioni']], cTrust: 'la fiducia prima del primo morso',
  },
  en: {
    hi: 'Hi, Giulia', next: 'Your next class', week: 'This week', book: 'Book', booked: '✓ Booked',
    waitlist: 'Waitlist', full: 'Full', free: (n: number) => `${n} spots left`, bookTitle: 'Book a class',
    days: ['M 9', 'T 10', 'W 11', 'T 12', 'F 13'], roll: 'Attendance', rollSub: 'Boxing · today 6:30pm ·', of4: '4 of 4',
    pack: 'Package', left: (n: number) => `${n} left`, packDone: 'package used up',
    lockDate: 'Wednesday 11 November', remindT: 'Reminder', remind: 'Training with Marco tomorrow at 7:30.',
    expT: 'Package ending', exp: 'You have 2 sessions left.',
    cLogo: 'your logo', cColors: 'your colours', cHours: 'your hours', cMidnight: 'even at midnight', cWait: 'waitlist',
    cOneLess: 'one spot less, no messages', cWho: 'you know who came', cMinus: '−1 from the package', cRenew: 'you know who must renew',
    cEve: 'the evening before', cEnd: 'when it is running out', cNothing: 'you wrote nothing ✓',
    cBio: 'one link in bio', cAnywhere: 'open from anywhere',
    rooms: ['The Treehouse', 'Bar on wheels', 'Custom builds', 'Art', 'Parties', 'Shop'],
    partyTag: '05 · Our parties', partySub: 'Treehouse party · invite only', newsTag: 'Stay in the loop',
    news: 'Hear about the next party first.', email: 'your email', subscribe: 'Subscribe',
    prods: ['T-shirt', 'Notebook', 'Gadget'], order: 'Order', cPrint: 'printed on demand', cOpen: 'always open',
    s33Classes: [['09:00 · Pilates Class', 'Full'], ['18:00 · Pilates Class', 'See you Tuesday!'], ['19:15 · SOFT Pilates', '4 spots left']],
    s33Pack: 'Your package', s33PackSub: '10 classes · 2 months', s33Done: 'Done', s33Booked: 'Booked', s33ToBook: 'To book',
    s33Exp: 'Expires 15 February', cNoMaths: 'no mental maths', cBookTap: 'book in one tap',
    today: 'Today', nav: ['Today', 'Calendar', 'Clients', 'Packages'], lessons: 'classes', bookings: 'bookings', cancels: 'cancellations', toRenew: 'to renew',
    s33Rows: [['09:00 Pilates Class', '6/6'], ['18:00 Pilates Class', '5/6'], ['19:15 SOFT Pilates', '2/6']],
    clientsFollow: 'Clients to follow up', demo: 'demo names', cWhatsapp: 'book on WhatsApp',
    openNow: 'Open now · closes at 1pm', hoursT: 'The whole week', holidays: 'Holiday hours',
    hol: [['Wed 23 Dec', '7–13 & 16–19'], ['Fri 25 Dec', 'closed'], ['Thu 31 Dec', '7–13']], weekD: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    cAuto: 'they update themselves', steps: [['Message or call', 'In the morning, on WhatsApp or by phone.'], ['We confirm', 'We agree on a pick-up time.'], ['Pick it up', '5 to 7pm, Monday to Thursday.']],
    bubble: 'Morning! 1 kg of mince for tonight?', mailT: 'Leave us your email', mailSub: 'Discounts, special hours and offers.',
    mailBtn: 'Sign me up', newSub: 'New subscriber ✓', cList: 'the list belongs to the shop',
    services: ['Nutritional assessment', 'Personal plans', 'Clinical nutrition', 'Sports nutrition', 'Pregnancy', 'Food education'],
    methodT: 'My method', method: [['History', 'Story and goals'], ['Plan', 'Made for you'], ['Follow-up', 'Regular check-ins'], ['Autonomy', 'Confident choices']],
    formT: 'Contact me', fName: 'Your name', fNameV: 'Giulia', fMsg: 'Message', fMsgV: 'I’d like to book a first visit.', send: 'Send message',
    mailIn: 'New consultation request', mailFrom: 'from Giulia · now', cDirect: 'lands in her inbox', cAlbo: 'registered professional',
    langs: 'ES · IT · EN', dayT: 'Menu of the day', dayItems: [['Starter', 'House lasagna'], ['Main', 'Grilled salmon'], ['Dessert', 'Sicilian cannolo']],
    updated: 'updated today at 08:12', upload: 'Upload the PDF', uploaded: 'menu-today.pdf ✓', cNoCall: 'nobody needs to call',
    menuCats: ['Pizzas', 'Panuozzo', 'To share', 'Desserts'], menu: [['Marinara', '€6.90'], ['Margherita', '€7.50'], ['Siciliana', '€8.90'], ['Capricciosa', '€11.00']],
    onGoogle: 'on Google', reviews: [['“Delicious pizzas, 5 stars!”', 'J. · Local Guide'], ['“Great food, lovely people.”', 'A. · 3 reviews']], cTrust: 'trust before the first bite',
  },
  es: {
    hi: 'Hola, Giulia', next: 'Tu próxima clase', week: 'Esta semana', book: 'Reservar', booked: '✓ Reservada',
    waitlist: 'En lista', full: 'Completa', free: (n: number) => `${n} plazas libres`, bookTitle: 'Reserva una clase',
    days: ['L 9', 'M 10', 'X 11', 'J 12', 'V 13'], roll: 'Asistencia', rollSub: 'Boxeo · hoy 18:30 ·', of4: '4 de 4',
    pack: 'Bono', left: (n: number) => `quedan ${n}`, packDone: 'bono agotado',
    lockDate: 'miércoles 11 de noviembre', remindT: 'Recordatorio', remind: 'Mañana a las 7:30 entreno con Marco.',
    expT: 'Bono a punto de acabar', exp: 'Te quedan 2 sesiones.',
    cLogo: 'tu logo', cColors: 'tus colores', cHours: 'tus horarios', cMidnight: 'incluso a medianoche', cWait: 'lista de espera',
    cOneLess: 'una plaza menos, sin mensajes', cWho: 'sabes quién vino', cMinus: '−1 del bono', cRenew: 'sabes quién debe renovar',
    cEve: 'la noche antes', cEnd: 'cuando se acaba', cNothing: 'tú no has escrito nada ✓',
    cBio: 'un enlace en la bio', cAnywhere: 'abierto desde cualquier lugar',
    rooms: ['La Casa', 'Bar sobre ruedas', 'Montajes', 'Arte', 'Fiestas', 'Tienda'],
    partyTag: '05 · Nuestras fiestas', partySub: 'Fiesta en la casa · con invitación', newsTag: 'Mantente al día',
    news: 'La próxima fiesta, tú primero.', email: 'tu email', subscribe: 'Suscribirme',
    prods: ['Camiseta', 'Libreta', 'Regalo'], order: 'Pedir', cPrint: 'impreso por encargo', cOpen: 'siempre abierta',
    s33Classes: [['09:00 · Pilates Class', 'Completa'], ['18:00 · Pilates Class', '¡Nos vemos el martes!'], ['19:15 · SOFT Pilates', '4 plazas libres']],
    s33Pack: 'Tu bono', s33PackSub: '10 clases · 2 meses', s33Done: 'Hechas', s33Booked: 'Reservadas', s33ToBook: 'Por reservar',
    s33Exp: 'Caduca el 15 de febrero', cNoMaths: 'sin cuentas de memoria', cBookTap: 'reserva en un toque',
    today: 'Hoy', nav: ['Hoy', 'Calendario', 'Clientes', 'Bonos'], lessons: 'clases', bookings: 'reservas', cancels: 'cancelaciones', toRenew: 'por renovar',
    s33Rows: [['09:00 Pilates Class', '6/6'], ['18:00 Pilates Class', '5/6'], ['19:15 SOFT Pilates', '2/6']],
    clientsFollow: 'Clientes a seguir', demo: 'nombres de prueba', cWhatsapp: 'reserva por WhatsApp',
    openNow: 'Abierto ahora · cierra a las 13', hoursT: 'Toda la semana', holidays: 'Horarios de fiestas',
    hol: [['mié 23 dic', '7–13 y 16–19'], ['vie 25 dic', 'cerrado'], ['jue 31 dic', '7–13']], weekD: ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb'],
    cAuto: 'se actualizan solos', steps: [['Escribe o llama', 'Por la mañana, por WhatsApp o teléfono.'], ['Te confirmamos', 'Acordamos la hora de recogida.'], ['Pasas a recoger', 'De 17 a 19, de lunes a jueves.']],
    bubble: '¡Buenos días! ¿1 kg de picada para esta noche?', mailT: 'Déjanos tu email', mailSub: 'Descuentos, horarios especiales y ofertas.',
    mailBtn: 'Apúntame', newSub: 'Nueva suscriptora ✓', cList: 'la lista es de la tienda',
    services: ['Valoración nutricional', 'Planes a medida', 'Nutrición clínica', 'Nutrición deportiva', 'Embarazo', 'Educación alimentaria'],
    methodT: 'Mi método', method: [['Anamnesis', 'Historia y objetivos'], ['Plan', 'Hecho para ti'], ['Seguimiento', 'Controles periódicos'], ['Autonomía', 'Decisiones conscientes']],
    formT: 'Contáctame', fName: 'Tu nombre', fNameV: 'Giulia', fMsg: 'Mensaje', fMsgV: 'Quiero reservar una primera visita.', send: 'Enviar mensaje',
    mailIn: 'Nueva solicitud de consulta', mailFrom: 'de Giulia · ahora', cDirect: 'llega a su correo', cAlbo: 'colegiada',
    langs: 'ES · IT · EN', dayT: 'Menú del día', dayItems: [['Primero', 'Lasaña de la casa'], ['Segundo', 'Salmón a la plancha'], ['Postre', 'Cannolo siciliano']],
    updated: 'actualizado hoy a las 08:12', upload: 'Sube el PDF', uploaded: 'menu-hoy.pdf ✓', cNoCall: 'nadie tiene que llamar',
    menuCats: ['Pizzas', 'Panuozzo', 'Para picar', 'Postres'], menu: [['Marinara', '6,90 €'], ['Margherita', '7,50 €'], ['Siciliana', '8,90 €'], ['Capricciosa', '11,00 €']],
    onGoogle: 'en Google', reviews: [['“¡Pizzas buenísimas, 5 estrellas!”', 'J. · Local Guide'], ['“Comida fantástica y gente amable.”', 'A. · 3 reseñas']], cTrust: 'la confianza antes del primer bocado',
  },
}
type Words = (typeof WORDS)['it']

// ---------- building blocks ----------

function Phone({ children, x, y = 14, h = 242, tilt = 0, dark = false, bg }: { children: ReactNode; x: number; y?: number; h?: number; tilt?: number; dark?: boolean; bg?: string }) {
  return (
    <div className={`mk-phone${dark ? ' dark' : ''}`} style={{ left: x, top: y, height: h, width: h * 0.5, transform: `rotate(${tilt}deg)` }}>
      <div className="mk-notch" />
      <div className="mk-screen" style={bg ? { background: bg } : undefined}>{children}</div>
    </div>
  )
}

function Chip({ x, y, children, dark = false }: { x: number; y: number; children: ReactNode; dark?: boolean }) {
  return <div className={`mk-chip${dark ? ' dark' : ''} ${x < 200 ? 'l' : 'r'}`} style={{ left: x, top: y }}><i />{children}</div>
}

// laptop + phone showing the real site
function Devices({ img, url, bg, chips }: { img: string; url: string; bg: string; chips: [string, string] }) {
  return (
    <div className="mk" style={{ background: bg }}>
      <div className="mk-laptop">
        <div className="mk-bar"><i /><i /><i /><span>{url}</span></div>
        <div className="mk-shot" style={{ backgroundImage: `url(${img})` }} />
      </div>
      <Phone x={350} y={56} h={200} dark>
        <div className="mk-shot" style={{ backgroundImage: `url(${img})`, backgroundPosition: '50% 30%' }} />
      </Phone>
      <Chip x={20} y={226}>{chips[0]}</Chip>
      <Chip x={160} y={236} dark>{chips[1]}</Chip>
    </div>
  )
}

function StudioApp({ w, name, initials, color, accent }: { w: Words; name: string; initials: string; color: string; accent: string }) {
  return (
    <>
      <div className="mk-app-head" style={{ background: color }}>
        <div className="mk-badge" style={{ background: accent }}>{initials}</div>
        <div><small>{w.hi}</small><b>{name}</b></div>
      </div>
      <div className="mk-app-body">
        <small className="mk-lbl">{w.next}</small>
        <div className="mk-card" style={{ borderColor: color }}><b>Reformer · 18:00</b><small>Sala grande · Paola</small></div>
        <small className="mk-lbl">{w.week}</small>
        {['Matwork · 19:00', 'Stretching · 13:00'].map(l => (
          <div className="mk-row" key={l}><span>{l}</span><em style={{ background: color }}>{w.book}</em></div>
        ))}
      </div>
    </>
  )
}

// ---------- the screens ----------

const MOCKS: Record<MockId, (w: Words) => ReactNode> = {
  // Klienta
  'kl-brand': w => (
    <div className="mk mk-soft">
      <Phone x={96} tilt={-6}><StudioApp w={w} name="Studio Armonia" initials="SA" color="#5B1E45" accent="#E2B04A" /></Phone>
      <Phone x={262} tilt={5}><StudioApp w={w} name="Spazio Loto" initials="SL" color="#2F6B4F" accent="#9FD3B4" /></Phone>
      <Chip x={24} y={60}>{w.cLogo}</Chip>
      <Chip x={356} y={118}>{w.cColors}</Chip>
      <Chip x={30} y={196}>{w.cHours}</Chip>
    </div>
  ),
  'kl-book': w => (
    <div className="mk mk-soft">
      <Phone x={170} y={10} h={250}>
        <div className="mk-app-body">
          <b className="mk-h">{w.bookTitle}</b>
          <div className="mk-days">{w.days.map((d, i) => <span key={d + i} className={i === 3 ? 'on' : ''}>{d}</span>)}</div>
          <div className="mk-row"><span>Hatha · 18:00<small>{w.full}</small></span><em className="ghost">{w.waitlist}</em></div>
          <div className="mk-row ok"><span>Yoga Flow · 19:15<small>{w.free(2)}</small></span><em className="done">{w.booked}</em></div>
          <div className="mk-row"><span>Yin Yoga · 20:30<small>{w.free(5)}</small></span><em>{w.book}</em></div>
        </div>
      </Phone>
      <Chip x={30} y={70}>{w.cMidnight}</Chip>
      <Chip x={340} y={140}>{w.cWait}</Chip>
      <Chip x={30} y={196} dark>{w.cOneLess}</Chip>
    </div>
  ),
  'kl-roll': w => (
    <div className="mk mk-soft">
      <Phone x={170} y={10} h={250}>
        <div className="mk-app-body">
          <b className="mk-h">{w.roll}</b>
          <small className="mk-lbl">{w.rollSub} <span style={{ color: '#C0392B' }}>{w.of4}</span></small>
          {([['Andrea R.', w.left(5)], ['Chiara M.', w.left(2)], ['Davide L.', w.left(8)], ['Sofia T.', w.packDone]] as const).map(([n, p]) => (
            <div className="mk-row" key={n}><span>{n}<small>{w.pack}: {p}</small></span><em className="check">✓</em></div>
          ))}
        </div>
      </Phone>
      <Chip x={40} y={80}>{w.cWho}</Chip>
      <Chip x={330} y={110} dark>{w.cMinus}</Chip>
      <Chip x={24} y={180}>{w.cRenew}</Chip>
    </div>
  ),
  'kl-remind': w => (
    <div className="mk mk-dark">
      <Phone x={170} y={10} h={250} dark>
        <div className="mk-lock">
          <small>{w.lockDate}</small>
          <b>20:00</b>
          <div className="mk-notif"><i>MR</i><span><b>{w.remindT}</b>{w.remind}</span></div>
          <div className="mk-notif"><i>MR</i><span><b>{w.expT}</b>{w.exp}</span></div>
        </div>
      </Phone>
      <Chip x={40} y={90}>{w.cEve}</Chip>
      <Chip x={330} y={150}>{w.cEnd}</Chip>
      <Chip x={40} y={200} dark>{w.cNothing}</Chip>
    </div>
  ),

  // Wooden Tree House
  'wth-home': w => <Devices img="/slides/wth-1.webp" url="woodentreehousesgp.com" bg="radial-gradient(120% 90% at 30% 10%, #2B2118 0%, #15110D 75%)" chips={[w.cBio, w.cAnywhere]} />,
  'wth-rooms': w => (
    <div className="mk mk-wood">
      <div className="mk-tiles">
        {(['wth-2', 'wth-3', 'wth-4', 'wth-5', 'wth-6', 'wth-7'] as const).map((img, k) => (
          <div className="mk-tile" key={img} style={{ backgroundImage: `url(/slides/${img}.webp)` }}>
            <div style={{ background: `linear-gradient(to top, ${['#1B3D2F', '#B8891E', '#7A5F45', '#1B3D2F', '#1B3D2F', '#7A5F45'][k]} 30%, transparent)` }}>
              <small>0{k + 1}</small><b>{w.rooms[k]}</b>
            </div>
          </div>
        ))}
      </div>
    </div>
  ),
  'wth-party': w => (
    <div className="mk mk-wood">
      <div className="mk-event" style={{ backgroundImage: 'url(/slides/wth-6.webp)' }}>
        <div><small>{w.partyTag}</small><b>Wooden Tree Night</b><span>{w.partySub}</span></div>
      </div>
      <div className="mk-news">
        <small>{w.newsTag}</small>
        <b>{w.news}</b>
        <div className="mk-input"><span>{w.email}</span><em>{w.subscribe}</em></div>
      </div>
    </div>
  ),
  'wth-shop': w => (
    <div className="mk mk-wood">
      <div className="mk-shop">
        {['37% 99%', '56% 97%', '66% 97%'].map((pos, k) => (
          <div className="mk-prod" key={pos}>
            <div className="mk-pimg" style={{ backgroundImage: 'url(/slides/wth-7.webp)', backgroundPosition: pos }} />
            <b>{w.prods[k]}</b>
            <em>{w.order}</em>
          </div>
        ))}
      </div>
      <Chip x={24} y={226}>{w.cPrint}</Chip>
      <Chip x={250} y={226} dark>{w.cOpen}</Chip>
    </div>
  ),

  // Sciaram33
  's33-site': w => <Devices img="/slides/s33-1.webp" url="sciaram33.it" bg="radial-gradient(120% 90% at 30% 10%, #9A4545 0%, #4A1C1C 80%)" chips={[w.cWhatsapp, w.cAnywhere]} />,
  's33-book': w => (
    <div className="mk mk-s33">
      <Phone x={170} y={10} h={250} bg="#FDF3E3">
        <div className="mk-app-body s33">
          <small className="mk-lbl">SCIARAM 33</small>
          <b className="mk-h s33">{w.hi}</b>
          <div className="mk-days s33">{w.days.map((d, i) => <span key={d + i} className={i === 1 ? 'on' : ''}>{d}</span>)}</div>
          {w.s33Classes.map(([t, sub], k) => (
            <div className={`mk-row s33${k === 1 ? ' ok' : ''}`} key={t}>
              <span>{t}<small>{sub}</small></span>{k === 1 ? <em className="done s33">{w.booked}</em> : k === 2 ? <em className="s33">{w.book}</em> : null}
            </div>
          ))}
        </div>
      </Phone>
      <Chip x={36} y={90}>{w.cBookTap}</Chip>
      <Chip x={340} y={160} dark>{w.free(4)}</Chip>
    </div>
  ),
  's33-pack': w => (
    <div className="mk mk-s33">
      <Phone x={170} y={10} h={250} bg="#FDF3E3">
        <div className="mk-app-body s33">
          <small className="mk-lbl">SCIARAM 33</small>
          <b className="mk-h s33">{w.hi}</b>
          <div className="mk-pack">
            <small>{w.s33Pack}</small>
            <b>{w.s33PackSub}</b>
            <div className="mk-pack-n">{([[4, w.s33Done], [2, w.s33Booked], [4, w.s33ToBook]] as const).map(([n, l]) => <span key={l}><b>{n}</b>{l}</span>)}</div>
            <div className="mk-prog"><i style={{ width: '40%' }} /><i style={{ width: '20%', opacity: 0.55 }} /></div>
            <small>{w.s33Exp}</small>
          </div>
        </div>
      </Phone>
      <Chip x={40} y={100} dark>{w.cNoMaths}</Chip>
    </div>
  ),
  's33-day': w => (
    <div className="mk mk-s33">
      <div className="mk-admin">
        <div className="mk-admin-side"><b>SCIARAM 33</b>{w.nav.map((l, k) => <span key={l} className={k === 0 ? 'on' : ''}>{l}</span>)}</div>
        <div className="mk-admin-main">
          <b className="mk-h">{w.today}</b>
          <div className="mk-kpis">{([[3, w.lessons], [13, w.bookings], [1, w.cancels], [2, w.toRenew]] as const).map(([n, l]) => <span key={l}><b>{n}</b>{l}</span>)}</div>
          {w.s33Rows.map(([t, c]) => <div className="mk-row" key={t}><span>{t}</span><em className="ghost">{c}</em></div>)}
          <small className="mk-lbl">{w.clientsFollow} · {w.demo}</small>
          <div className="mk-row"><span>Laura B.<small>{w.pack}: {w.left(1)}</small></span><em className="s33">↻</em></div>
        </div>
      </div>
    </div>
  ),

  // Da Semmi
  'semmi-site': w => <Devices img="/slides/semmi-1.webp" url="macelleria-da-semmi.vercel.app" bg="radial-gradient(120% 90% at 30% 10%, #C9533F 0%, #5E1E14 85%)" chips={[w.cAnywhere, w.cAuto]} />,
  'semmi-hours': w => (
    <div className="mk mk-semmi">
      <Phone x={60} y={10} h={250} bg="#F7EFE4">
        <div className="mk-app-body semmi">
          <b className="mk-h serif">{w.hoursT}</b>
          <span className="mk-open">● {w.openNow}</span>
          <div className="mk-bars">
            {w.weekD.map((d, k) => (
              <div key={d}><small>{d}</small><span><i style={{ left: '0%', width: '48%' }} />{k < 4 ? <i className="pick" style={{ left: '78%', width: '22%' }} /> : <i style={{ left: '68%', width: '32%' }} />}</span></div>
            ))}
          </div>
        </div>
      </Phone>
      <div className="mk-holidays">
        <b className="serif">{w.holidays}</b>
        {w.hol.map(([d, h]) => <div key={d}><span>{d}</span><em className={h.length < 8 ? 'closed' : ''}>{h}</em></div>)}
      </div>
      <Chip x={250} y={30} dark>{w.cAuto}</Chip>
    </div>
  ),
  'semmi-order': w => (
    <div className="mk mk-semmi">
      <div className="mk-wa">{w.bubble}<small>08:41 ✓✓</small></div>
      <div className="mk-steps">
        {w.steps.map(([t, d], k) => (
          <div key={t}><b className="serif">{k + 1}</b><span><strong>{t}</strong>{d}</span></div>
        ))}
      </div>
    </div>
  ),
  'semmi-mail': w => (
    <div className="mk mk-semmi">
      <div className="mk-popup">
        <small>— DA SEMMI</small>
        <b className="serif">{w.mailT}</b>
        <span>{w.mailSub}</span>
        <div className="mk-input semmi"><span>giulia@mail.it</span></div>
        <em>{w.mailBtn}</em>
      </div>
      <Chip x={300} y={40}>{w.newSub}</Chip>
      <Chip x={316} y={200} dark>{w.cList}</Chip>
    </div>
  ),

  // Nicole
  'nicole-site': w => <Devices img="/slides/nicole-1.webp" url="nicolebelentani.vercel.app" bg="radial-gradient(120% 90% at 30% 10%, #EAF3EF 0%, #BFD9CF 85%)" chips={[w.cAlbo, w.cAnywhere]} />,
  'nicole-services': w => (
    <div className="mk mk-nicole">
      <div className="mk-services">
        {w.services.map((s, k) => <div key={s}><i>{['⚖', '◐', '♡', '⚡', '◌', '✎'][k]}</i><b>{s}</b></div>)}
      </div>
    </div>
  ),
  'nicole-method': w => (
    <div className="mk mk-nicole">
      <b className="mk-title serif">{w.methodT}</b>
      <div className="mk-method">
        {w.method.map(([t, d], k) => <div key={t}><i>{k + 1}</i><b>{t}</b><small>{d}</small></div>)}
      </div>
    </div>
  ),
  'nicole-contact': w => (
    <div className="mk mk-nicole">
      <Phone x={60} y={10} h={250}>
        <div className="mk-app-body">
          <b className="mk-h serif" style={{ marginTop: 18 }}>{w.formT}</b>
          <small className="mk-lbl">{w.fName}</small><div className="mk-field">{w.fNameV}</div>
          <small className="mk-lbl">Email</small><div className="mk-field">giulia@mail.it</div>
          <small className="mk-lbl">{w.fMsg}</small><div className="mk-field tall">{w.fMsgV}</div>
          <em className="mk-btn green">{w.send}</em>
        </div>
      </Phone>
      <div className="mk-mail"><i>NB</i><span><b>{w.mailIn}</b>{w.mailFrom}</span></div>
      <Chip x={250} y={190} dark>{w.cDirect}</Chip>
    </div>
  ),

  // Il Ponte
  'ponte-site': w => <Devices img="/slides/ponte-1.webp" url="ilponte.vercel.app" bg="radial-gradient(120% 90% at 30% 10%, #3A2F1A 0%, #0E0D0B 80%)" chips={[w.langs, w.cAnywhere]} />,
  'ponte-day': w => (
    <div className="mk mk-ponte">
      <Phone x={60} y={10} h={250} dark bg="#121212">
        <div className="mk-app-body ponte">
          <b className="mk-h serif yellow" style={{ marginTop: 18 }}>{w.dayT}</b>
          {w.dayItems.map(([k, v]) => <div className="mk-dish" key={k}><small>{k}</small><b>{v}</b></div>)}
          <small className="mk-upd">{w.updated}</small>
        </div>
      </Phone>
      <div className="mk-upload"><b>{w.upload}</b><span>{w.uploaded}</span></div>
      <Chip x={250} y={196} dark>{w.cNoCall}</Chip>
    </div>
  ),
  'ponte-menu': w => (
    <div className="mk mk-ponte">
      <Phone x={170} y={10} h={250} dark bg="#121212">
        <div className="mk-app-body ponte">
          <div className="mk-cats" style={{ marginTop: 18 }}>{w.menuCats.map((c, k) => <span key={c} className={k === 0 ? 'on' : ''}>{c}</span>)}</div>
          {w.menu.map(([n, p]) => <div className="mk-price" key={n}><b>{n}</b><i /><em>{p}</em></div>)}
        </div>
      </Phone>
      <Chip x={36} y={70}>{w.langs}</Chip>
    </div>
  ),
  'ponte-reviews': w => (
    <div className="mk mk-ponte cream">
      <div className="mk-score"><b className="serif">4,8</b><span>★★★★★<small>{w.onGoogle}</small></span></div>
      <div className="mk-revs">
        {w.reviews.map(([q, a]) => <div key={q}><span className="stars">★★★★★</span><p>{q}</p><small>{a}</small></div>)}
      </div>
      <Chip x={150} y={232} dark>{w.cTrust}</Chip>
    </div>
  ),
}

export function Mock({ id, lang, crop = 0 }: { id: MockId; lang: Language; crop?: number }) {
  return <Fit crop={crop}>{MOCKS[id](WORDS[lang])}</Fit>
}

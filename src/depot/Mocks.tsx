import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import type { MockId } from './slides'

// Rebuilt screens for the stories: drawn at 480×270 and scaled to fit the slot.

const W = 480
const H = 270

export function Fit({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const [s, setS] = useState(1)
  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(() => {
      const r = el.getBoundingClientRect()
      if (r.width && r.height) setS(Math.min(r.width / W, r.height / H))
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return (
    <div className="mk-fit" ref={box}>
      <div className="mk-stage" style={{ width: W, height: H, transform: `translate(-50%, -50%) scale(${s})` }}>{children}</div>
    </div>
  )
}

function Phone({ children, x, y = 14, h = 242, tilt = 0, dark = false }: { children: ReactNode; x: number; y?: number; h?: number; tilt?: number; dark?: boolean }) {
  return (
    <div className={`mk-phone${dark ? ' dark' : ''}`} style={{ left: x, top: y, height: h, width: h * 0.5, transform: `rotate(${tilt}deg)` }}>
      <div className="mk-notch" />
      <div className="mk-screen">{children}</div>
    </div>
  )
}

function Chip({ x, y, children, dark = false }: { x: number; y: number; children: ReactNode; dark?: boolean }) {
  return <div className={`mk-chip${dark ? ' dark' : ''}`} style={{ left: x, top: y }}><i />{children}</div>
}

function StudioApp({ name, initials, color, accent }: { name: string; initials: string; color: string; accent: string }) {
  return (
    <>
      <div className="mk-app-head" style={{ background: color }}>
        <div className="mk-badge" style={{ background: accent }}>{initials}</div>
        <div><small>Ciao, Giulia</small><b>{name}</b></div>
      </div>
      <div className="mk-app-body">
        <small className="mk-lbl">La tua prossima lezione</small>
        <div className="mk-card" style={{ borderColor: color }}><b>Reformer · gio 18:00</b><small>Sala grande · con Paola</small></div>
        <small className="mk-lbl">Questa settimana</small>
        {['Matwork · lun 19:00', 'Stretching · ven 13:00'].map(l => (
          <div className="mk-row" key={l}><span>{l}</span><em style={{ background: color }}>Prenota</em></div>
        ))}
      </div>
    </>
  )
}

const MOCKS: Record<MockId, () => ReactNode> = {
  'kl-brand': () => (
    <div className="mk mk-soft">
      <Phone x={96} tilt={-6}><StudioApp name="Studio Armonia" initials="SA" color="#5B1E45" accent="#E2B04A" /></Phone>
      <Phone x={262} tilt={5}><StudioApp name="Spazio Loto" initials="SL" color="#2F6B4F" accent="#9FD3B4" /></Phone>
      <Chip x={24} y={60}>il tuo logo</Chip>
      <Chip x={356} y={118}>i tuoi colori</Chip>
      <Chip x={30} y={196}>i tuoi orari</Chip>
    </div>
  ),
  'kl-book': () => (
    <div className="mk mk-soft">
      <Phone x={170} y={10} h={250}>
        <div className="mk-app-body">
          <b className="mk-h">Prenota una lezione</b>
          <div className="mk-days">
            {['L 9', 'M 10', 'M 11', 'G 12', 'V 13'].map((d, i) => <span key={d} className={i === 3 ? 'on' : ''}>{d}</span>)}
          </div>
          <div className="mk-row"><span>Hatha · 18:00<small>Completa</small></span><em className="ghost">In lista</em></div>
          <div className="mk-row ok"><span>Yoga Flow · 19:15<small>2 posti liberi</small></span><em className="done">✓ Prenotata</em></div>
          <div className="mk-row"><span>Yin Yoga · 20:30<small>5 posti liberi</small></span><em>Prenota</em></div>
        </div>
      </Phone>
      <Chip x={40} y={70}>anche a mezzanotte</Chip>
      <Chip x={340} y={140}>lista d’attesa</Chip>
      <Chip x={52} y={188} dark>un posto in meno, nessun messaggio</Chip>
    </div>
  ),
  'kl-roll': () => (
    <div className="mk mk-soft">
      <Phone x={170} y={10} h={250}>
        <div className="mk-app-body">
          <b className="mk-h">Appello</b>
          <small className="mk-lbl">Boxe · oggi 18:30 · <span style={{ color: '#C0392B' }}>4 su 4</span></small>
          {[['Andrea R.', 'restano 5'], ['Chiara M.', 'restano 2'], ['Davide L.', 'restano 8'], ['Sofia T.', 'pacchetto finito']].map(([n, p]) => (
            <div className="mk-row" key={n}><span>{n}<small>Pacchetto: {p}</small></span><em className="check">✓</em></div>
          ))}
        </div>
      </Phone>
      <Chip x={44} y={80}>sai chi c’era</Chip>
      <Chip x={330} y={110} dark>−1 dal pacchetto</Chip>
      <Chip x={30} y={180}>sai chi deve rinnovare</Chip>
    </div>
  ),
  'kl-remind': () => (
    <div className="mk mk-dark">
      <Phone x={170} y={10} h={250} dark>
        <div className="mk-lock">
          <small>mercoledì 11 novembre</small>
          <b>20:00</b>
          <div className="mk-notif"><i>MR</i><span><b>Promemoria</b>Domani alle 7:30 allenamento con Marco.</span></div>
          <div className="mk-notif"><i>MR</i><span><b>Pacchetto in scadenza</b>Ti restano 2 sedute.</span></div>
        </div>
      </Phone>
      <Chip x={40} y={90}>la sera prima</Chip>
      <Chip x={338} y={150}>quando sta per finire</Chip>
      <Chip x={52} y={200} dark>tu non hai scritto niente ✓</Chip>
    </div>
  ),
  'wth-home': () => (
    <div className="mk mk-wood">
      <div className="mk-laptop">
        <div className="mk-bar"><i /><i /><i /><span>woodentreehousesgp.com</span></div>
        <div className="mk-shot" style={{ backgroundImage: 'url(/slides/wth-1.webp)' }} />
      </div>
      <Phone x={350} y={56} h={200} dark>
        <div className="mk-shot" style={{ backgroundImage: 'url(/slides/wth-1.webp)', backgroundPosition: '50% 40%' }} />
      </Phone>
      <Chip x={20} y={226}>un link in bio</Chip>
      <Chip x={150} y={236} dark>aperto da ovunque</Chip>
    </div>
  ),
  'wth-rooms': () => (
    <div className="mk mk-wood">
      <div className="mk-tiles">
        {[
          ['01', 'La Casetta', 'wth-2', '#1B3D2F'],
          ['02', 'Casetta Alcolica', 'wth-3', '#E9B730'],
          ['03', 'Allestimenti', 'wth-4', '#7A5F45'],
          ['04', 'Arte', 'wth-5', '#1B3D2F'],
          ['05', 'Feste', 'wth-6', '#1B3D2F'],
          ['06', 'Shop', 'wth-7', '#7A5F45'],
        ].map(([n, t, img, c]) => (
          <div className="mk-tile" key={n} style={{ backgroundImage: `url(/slides/${img}.webp)` }}>
            <div style={{ background: `linear-gradient(to top, ${c} 30%, transparent)` }}><small>{n}</small><b>{t}</b></div>
          </div>
        ))}
      </div>
    </div>
  ),
  'wth-party': () => (
    <div className="mk mk-wood">
      <div className="mk-event" style={{ backgroundImage: 'url(/slides/wth-6.webp)' }}>
        <div><small>05 · Le nostre feste</small><b>Wooden Tree Night</b><span>Festa in casetta · su invito</span></div>
      </div>
      <div className="mk-news">
        <small>Resta aggiornato</small>
        <b>La prossima festa la sai prima tu.</b>
        <div className="mk-input"><span>la tua email</span><em>Iscriviti</em></div>
      </div>
    </div>
  ),
  'wth-shop': () => (
    <div className="mk mk-wood">
      <div className="mk-shop">
        {[['Maglia', '37% 99%'], ['Quaderno', '56% 97%'], ['Gadget', '66% 97%']].map(([n, pos]) => (
          <div className="mk-prod" key={n}>
            <div className="mk-pimg" style={{ backgroundImage: 'url(/slides/wth-7.webp)', backgroundPosition: pos }} />
            <b>{n}</b>
            <em>Ordina</em>
          </div>
        ))}
      </div>
      <Chip x={24} y={226}>stampato su ordinazione</Chip>
      <Chip x={250} y={226} dark>sempre aperto</Chip>
    </div>
  ),
}

export function Mock({ id }: { id: MockId }) {
  return <Fit>{MOCKS[id]()}</Fit>
}

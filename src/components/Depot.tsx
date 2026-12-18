import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { createDepot, type ContainerId, type Depot as DepotApi, type Rect } from '../depot/scene'
import { depotText, CONTAINER_ORDER } from '../depot/content'
import { getProjectSlides, CAROUSEL_UI, type ProjectId } from '../depot/slides'
import { openCalendly } from './CalendlyButton'

const EMAIL = 'mailto:hello@matteodangelo.eu'

export default function Depot() {
  const { lang, setLang } = useLanguage()
  const text = depotText[lang]
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wordRef = useRef<HTMLSpanElement>(null)
  const rootRef = useRef<HTMLElement>(null)
  const depot = useRef<DepotApi | null>(null)
  const langRef = useRef(lang)
  langRef.current = lang
  // the open carousel listens to clicks on the container doors
  const doorHandler = useRef<((dir: -1 | 1) => void) | null>(null)

  const [card, setCard] = useState<{ id: ContainerId; rect: Rect } | null>(null)
  const [openId, setOpenId] = useState<ContainerId | null>(null)
  const [show, setShow] = useState(false)
  const [overflow, setOverflow] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  // Build the 3D scene once the fonts for the labels are ready
  useEffect(() => {
    let cancelled = false
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.documentElement.classList.add('js')
    const fonts = Promise.all([
      document.fonts.load('900 40px "Archivo X"'),
      document.fonts.load('800 16px "Manrope"'),
      document.fonts.load('italic 400 16px "Instrument Serif"'),
    ]).catch(() => undefined)
    const timeout = new Promise(r => setTimeout(r, 2500))

    Promise.race([fonts, timeout]).then(() => {
      if (cancelled || !canvasRef.current || !wordRef.current) return
      try {
        depot.current = createDepot({
          canvas: canvasRef.current,
          wordEl: wordRef.current,
          labels: depotText[langRef.current].labels,
          reducedMotion: reduced,
          onCard: (id, rect) => {
            if (id && rect) { setCard({ id, rect }); requestAnimationFrame(() => setShow(true)) }
            else { setShow(false); setCard(null) }
          },
          onOpen: id => setOpenId(id),
          onDoor: dir => doorHandler.current?.(dir),
        })
      } catch {
        // No WebGL: the page still works through the menu
      }
      // Entrance
      const els = rootRef.current ? Array.from(rootRef.current.querySelectorAll<HTMLElement>('.rv')) : []
      if (!reduced) {
        els.forEach((el, i) => {
          const isWord = el.classList.contains('depot-word')
          el.animate(
            [{ opacity: 0, transform: isWord ? 'translateY(18%)' : 'translateY(12px)' }, { opacity: 1, transform: 'none' }],
            { duration: isWord ? 1100 : 850, delay: 120 + i * 70, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' },
          )
        })
      }
      document.documentElement.classList.add('ready')
    })
    const failsafe = setTimeout(() => document.documentElement.classList.add('ready'), 2500)

    return () => {
      cancelled = true
      clearTimeout(failsafe)
      depot.current?.destroy()
      depot.current = null
    }
  }, [])

  // Language change: new labels and new giant word
  useLayoutEffect(() => {
    depot.current?.setLabels(depotText[lang].labels)
    depot.current?.relayout()
  }, [lang])

  // Phones: scrolling lifts the containers off the pile
  const [scrollP, setScrollP] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? window.scrollY / max : 0
      setScrollP(p)
      depot.current?.setScroll(p)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [])
  // no page scrolling while a container is open
  useEffect(() => {
    document.documentElement.style.overflow = openId ? 'hidden' : ''
    return () => { document.documentElement.style.overflow = '' }
  }, [openId])

  const isProject = !!card && card.id !== 'about'

  // If the content doesn't fit inside the container, move it to a sheet just under it
  useLayoutEffect(() => {
    setOverflow(false)
  }, [card?.id])
  useLayoutEffect(() => {
    const el = cardRef.current
    if (!el || overflow) return
    const parts = [el, ...Array.from(el.querySelectorAll<HTMLElement>('[data-fit]'))]
    if (parts.some(p => p.scrollHeight > p.clientHeight + 2)) setOverflow(true)
  })

  const sheet = !!card && (overflow || card.rect.height < 185 || card.rect.width < 430)
  const c = card ? Math.min(1, card.rect.height / 300, card.rect.width / 720) : 1

  // Keep the sheet inside the screen: if it is too tall, slide it up over the container
  const [sheetH, setSheetH] = useState(0)
  useLayoutEffect(() => {
    if (sheet && cardRef.current) {
      const h = cardRef.current.offsetHeight
      if (Math.abs(h - sheetH) > 1) setSheetH(h)
    }
  })
  const sheetTop = card
    ? Math.max(8, Math.min(card.rect.top + card.rect.height + 12, window.innerHeight - sheetH - 10))
    : 0
  const sheetW = Math.min(window.innerWidth * 0.92, 640)

  const toggle = (id: ContainerId) => depot.current?.request(id)

  const cardStyle: React.CSSProperties = !card
    ? {}
    : sheet
      ? { left: (window.innerWidth - sheetW) / 2, width: sheetW, top: sheetTop, ['--c' as string]: 0.85 }
      : { left: card.rect.left, top: card.rect.top, width: card.rect.width, height: card.rect.height, ['--c' as string]: c }

  // Esc closes whatever is open
  useEffect(() => {
    if (!card) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') toggle(card.id) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [card?.id])

  return (
    <>
    <main className="depot" ref={rootRef} style={{ ['--p' as string]: scrollP }}>
      <h1 className="sr-only">{text.tagline.join('')}</h1>

      <div className="depot-word rv" aria-hidden="true">
        <span ref={wordRef}>{text.word}</span>
      </div>

      <canvas ref={canvasRef} aria-hidden="true" />

      <nav className="depot-nav">
        <span className="depot-logo rv">portfolio</span>
        <div className="depot-links rv">
          {text.links.map(l => (
            <button key={l.open} className={openId === l.open ? 'on' : ''} onClick={() => toggle(l.open)}>{l.label}</button>
          ))}
        </div>
        <div className="depot-right rv">
          <div className="depot-lang">
            {(['it', 'en', 'es'] as const).map(l => (
              <button key={l} className={lang === l ? 'on' : ''} onClick={() => setLang(l)}>{l}</button>
            ))}
          </div>
          <a className="depot-talk" href={EMAIL}>{text.talk}</a>
        </div>
      </nav>

      <div className="depot-intro" style={{ opacity: openId ? 0 : undefined }}>
        <p className="depot-tagline rv">
          {text.tagline[0]}<em>{text.tagline[1]}</em>{text.tagline[2]}
        </p>
        <ul className="depot-points rv" aria-hidden={scrollP > 0.3}>
          {text.mobile.points.map(pt => <li key={pt}>{pt}</li>)}
        </ul>
      </div>
      <div className="depot-pill rv" style={{ opacity: openId ? 0 : undefined }}>
        <span className="pill-desk">{text.pill}</span>
        <span className="pill-mob">{text.mobile.scroll}</span>
      </div>
      <div className="depot-tap" style={{ opacity: openId ? 0 : undefined }}>{text.mobile.tap}</div>
      <div className="depot-eyebrow rv">{text.eyebrow}</div>

      {card && (
        <div
          ref={cardRef}
          className={`depot-card${show ? ' show' : ''}${sheet ? ' sheet' : ''}${isProject ? ' cr' : ' ab'}`}
          style={cardStyle}
          role="dialog"
          aria-label={isProject ? text.eyebrows[card.id as ProjectId] : text.about.eyebrow}
        >
          {isProject ? (
            <Carousel
              key={card.id + lang}
              id={card.id as ProjectId}
              eyebrow={text.eyebrows[card.id as ProjectId]}
              lang={lang}
              closeLabel={text.close}
              onClose={() => toggle(card.id)}
              onWant={() => toggle('about')}
              setDoors={(p, n) => depot.current?.setDoorImages(card.id, p, n)}
              bindDoors={fn => { doorHandler.current = fn }}
            />
          ) : (
            <About lang={lang} closeLabel={text.close} onClose={() => toggle(card.id)} />
          )}
        </div>
      )}

      {/* Keyboard and screen-reader access to every container */}
      <div className="sr-only">
        {CONTAINER_ORDER.map(id => (
          <button key={id} onClick={() => depot.current?.request(id)}>
            {text.openPrefix} {text.labels[id].title.join(' ')}
          </button>
        ))}
      </div>
    </main>
    <div className="depot-scroll" aria-hidden="true" />
    </>
  )
}

// ---------- About me + contact ----------

function About(props: { lang: 'it' | 'en' | 'es'; closeLabel: string; onClose: () => void }) {
  const a = depotText[props.lang].about
  return (
    <>
      <div className="cr-head">
        <span className="eb">{a.eyebrow}</span>
        <button className="cr-x" onClick={props.onClose} aria-label={props.closeLabel}>×</button>
      </div>
      <div className="ab-body" data-fit>
        <img className="ab-photo" src="/matte.webp" alt="Matteo D'Angelo" />
        <div className="ab-text">
          <h2>{a.titleStart}<em>{a.titleAccent}</em></h2>
          <p>{a.body}</p>
          <div className="chips">{a.chips.map(ch => <span key={ch}>{ch}</span>)}</div>
        </div>
      </div>
      <div className="ab-contact">
        <p>{a.contactTitle}</p>
        <div className="btns">
          {a.buttons.map(b =>
            b.calendly ? (
              <button key={b.label} className={b.kind} onClick={() => openCalendly()}>{b.label}</button>
            ) : (
              <a
                key={b.label}
                className={b.kind}
                href={b.href}
                {...(b.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {b.label}
              </a>
            ),
          )}
        </div>
      </div>
    </>
  )
}

// ---------- Project slides ----------

const AUTOPLAY_MS = 5200

function Carousel(props: {
  id: ProjectId
  eyebrow: string
  lang: 'it' | 'en' | 'es'
  closeLabel: string
  onClose: () => void
  onWant: () => void
  setDoors: (prev: string | null, next: string | null) => void
  bindDoors: (fn: ((dir: -1 | 1) => void) | null) => void
}) {
  const { slides, site } = getProjectSlides(props.lang, props.id)
  const ui = CAROUSEL_UI[props.lang]
  const n = slides.length
  const [i, setI] = useState(0)
  const [auto, setAuto] = useState(true) // stops for good once the visitor takes over
  const [hover, setHover] = useState(false)
  const playing = auto && !hover
  const startX = useRef<number | null>(null)

  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => setI(v => (v + 1) % n), AUTOPLAY_MS)
    return () => clearTimeout(t)
  }, [i, playing, n])

  const go = (to: number) => { setAuto(false); setI(((to % n) + n) % n) }

  // Doors of the container: previous slide on the left, next on the right
  useEffect(() => {
    props.setDoors(slides[(i - 1 + n) % n].img, slides[(i + 1) % n].img)
  }, [i, n])
  useEffect(() => {
    props.bindDoors(dir => go(i + dir))
    return () => props.bindDoors(null)
  })

  // Arrow keys while the container is open
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(i + 1)
      else if (e.key === 'ArrowLeft') go(i - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <>
      <div className="cr-head">
        <span className="eb">{props.eyebrow}</span>
        <span className="cr-count" aria-live="polite">{i + 1} {ui.of} {n}</span>
        <button className="cr-x" onClick={props.onClose} aria-label={props.closeLabel}>×</button>
      </div>

      <div
        className="cr-view"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onPointerDown={e => { startX.current = e.clientX }}
        onPointerUp={e => {
          if (startX.current === null) return
          const dx = e.clientX - startX.current
          startX.current = null
          if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1))
        }}
      >
        <div className="cr-track" style={{ transform: `translateX(${-i * 100}%)` }}>
          {slides.map((sl, k) => (
            <figure className="cr-slide" key={sl.img} aria-hidden={k !== i} data-fit>
              <div className="cr-img"><img src={sl.img} alt={sl.title} draggable={false} /></div>
              <figcaption>
                <h3>{sl.title}</h3>
                <p>{sl.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="cr-foot">
        <div className="cr-dots">
          {slides.map((sl, k) => (
            <button
              key={sl.img}
              className={k === i ? 'on' : ''}
              onClick={() => go(k)}
              aria-label={`${k + 1} ${ui.of} ${n}`}
            >
              {k === i && playing && <i key={i} style={{ animationDuration: `${AUTOPLAY_MS}ms` }} />}
            </button>
          ))}
        </div>
        <div className="cr-arrows">
          <button onClick={() => go(i - 1)} aria-label={ui.prev}>←</button>
          <button onClick={() => go(i + 1)} aria-label={ui.next}>→</button>
        </div>
        <div className="cr-cta">
          {site && <a className="ghost" href={site.href} target="_blank" rel="noopener noreferrer">{site.label} ↗</a>}
          <button className="primary" onClick={props.onWant}>{ui.want}</button>
        </div>
      </div>
    </>
  )
}

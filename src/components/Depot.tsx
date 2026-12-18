import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { createDepot, type ContainerId, type Depot as DepotApi, type Rect } from '../depot/scene'
import { depotText, CONTAINER_ORDER } from '../depot/content'
import { getProjectSlides, CAROUSEL_UI, type ProjectId } from '../depot/slides'
import { openCalendly } from './CalendlyButton'

const WHATSAPP = 'https://wa.me/34632854055'

export default function Depot() {
  const { lang, setLang } = useLanguage()
  const text = depotText[lang]
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wordRef = useRef<HTMLSpanElement>(null)
  const rootRef = useRef<HTMLElement>(null)
  const depot = useRef<DepotApi | null>(null)
  const langRef = useRef(lang)
  langRef.current = lang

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
        })
      } catch {
        // No WebGL: the page still works through the menu and the links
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

  const content = card ? text.cards[card.id] : null
  // If the text doesn't fit inside the container, move it to a sheet just under it
  useLayoutEffect(() => {
    setOverflow(false)
  }, [card?.id])
  useLayoutEffect(() => {
    const el = cardRef.current
    if (el && !overflow && el.scrollHeight > el.clientHeight + 2) setOverflow(true)
  })

  const isProject = !!card && card.id !== 'about' && card.id !== 'hello'
  // Small hanging container (phones) or content that doesn't fit: sheet just under it
  const sheet = !!card && (overflow || card.rect.height < (isProject ? 185 : 170) || card.rect.width < (isProject ? 430 : 330))
  const c = card ? Math.min(1, card.rect.height / (isProject ? 300 : 200), card.rect.width / (isProject ? 720 : 480)) : 1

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
      ? {
          left: (window.innerWidth - sheetW) / 2,
          width: sheetW,
          top: sheetTop,
          ['--c' as string]: 0.85,
        }
      : {
          left: card.rect.left,
          top: card.rect.top,
          width: card.rect.width,
          height: card.rect.height,
          ['--c' as string]: c,
        }

  return (
    <main className="depot" ref={rootRef}>
      <h1 className="sr-only">{text.tagline.join('')}</h1>

      <div className="depot-word rv" aria-hidden="true">
        <span ref={wordRef}>{text.word}</span>
      </div>

      <canvas ref={canvasRef} aria-hidden="true" />

      <nav className="depot-nav">
        <a className="depot-logo rv" href="#" onClick={e => e.preventDefault()}>matte</a>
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
          <a className="depot-talk" href={WHATSAPP} target="_blank" rel="noopener noreferrer">{text.talk}</a>
        </div>
      </nav>

      <p className="depot-tagline rv" style={{ opacity: openId ? 0 : undefined }}>
        {text.tagline[0]}<em>{text.tagline[1]}</em>{text.tagline[2]}
      </p>
      <div className="depot-pill rv" style={{ opacity: openId ? 0 : undefined }}>{text.pill}</div>
      <div className="depot-eyebrow rv">{text.eyebrow}</div>

      {card && content && (
        <div
          ref={cardRef}
          className={`depot-card${show ? ' show' : ''}${sheet ? ' sheet' : ''}${isProject ? ' cr' : ''}${!sheet && !isProject && card.rect.height < 112 ? ' tight' : ''}`}
          style={cardStyle}
          role="dialog"
          aria-label={content.eyebrow}
        >
          {isProject ? (
            <Carousel
              key={card.id + lang}
              id={card.id as ProjectId}
              eyebrow={content.eyebrow}
              lang={lang}
              closeLabel={text.close}
              onClose={() => toggle(card.id)}
              onWant={() => toggle('hello')}
            />
          ) : (
            <>
              <div className="eb">{content.eyebrow}</div>
              <h2>{content.titleStart}<em>{content.titleAccent}</em></h2>
              {content.body && <p>{content.body}</p>}
              {content.chips && <div className="chips">{content.chips.map(ch => <span key={ch}>{ch}</span>)}</div>}
              <div className="btns">
                {content.buttons.map(b =>
                  b.calendly ? (
                    <button key={b.label} className={b.kind} onClick={() => openCalendly()}>{b.label}</button>
                  ) : b.open ? (
                    <button key={b.label} className={b.kind} onClick={() => toggle(b.open!)}>{b.label}</button>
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
                {sheet && <button className="ghost" onClick={() => toggle(card.id)}>{text.close}</button>}
              </div>
            </>
          )}
        </div>
      )}

      {/* Keyboard and screen-reader access to every container and case study */}
      <div className="sr-only">
        {CONTAINER_ORDER.map(id => (
          <button key={id} onClick={() => depot.current?.request(id)}>
            {text.openPrefix} {text.labels[id].join(' ')}
          </button>
        ))}
      </div>
    </main>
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

  // Arrow keys while the container is open
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(i + 1)
      else if (e.key === 'ArrowLeft') go(i - 1)
      else if (e.key === 'Escape') props.onClose()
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
            <figure className="cr-slide" key={sl.img} aria-hidden={k !== i}>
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

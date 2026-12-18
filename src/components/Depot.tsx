import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { createDepot, type ContainerId, type Depot as DepotApi, type Rect } from '../depot/scene'
import { depotText, CONTAINER_ORDER } from '../depot/content'
import { caseStudies } from '../data/caseStudies'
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

  // Small hanging container (phones) or text that doesn't fit: sheet just under it
  const sheet = !!card && (overflow || card.rect.height < 170 || card.rect.width < 330)
  const c = card ? Math.min(1, card.rect.height / 200, card.rect.width / 480) : 1
  const cardStyle: React.CSSProperties = !card
    ? {}
    : sheet
      ? {
          left: '4vw',
          width: '92vw',
          top: Math.min(card.rect.top + card.rect.height + 12, window.innerHeight - 260),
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
          {text.links.map(l => <a key={l.href} href={l.href}>{l.label}</a>)}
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
          className={`depot-card${show ? ' show' : ''}${sheet ? ' sheet' : ''}${!sheet && card.rect.height < 112 ? ' tight' : ''}`}
          style={cardStyle}
          role="dialog"
          aria-label={content.eyebrow}
        >
          <div className="eb">{content.eyebrow}</div>
          <h2>{content.titleStart}<em>{content.titleAccent}</em></h2>
          {content.body && <p>{content.body}</p>}
          {content.chips && <div className="chips">{content.chips.map(ch => <span key={ch}>{ch}</span>)}</div>}
          <div className="btns">
            {content.buttons.map(b =>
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
            {sheet && (
              <button className="ghost" onClick={() => card && depot.current?.request(card.id)}>{text.close}</button>
            )}
          </div>
        </div>
      )}

      {/* Keyboard and screen-reader access to every container and case study */}
      <div className="sr-only">
        {CONTAINER_ORDER.map(id => (
          <button key={id} onClick={() => depot.current?.request(id)}>
            {text.openPrefix} {text.labels[id].join(' ')}
          </button>
        ))}
        {caseStudies.map(cs => <a key={cs.slug} href={`#work/${cs.slug}`}>{cs.name}</a>)}
      </div>
    </main>
  )
}

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { createDepot, type ContainerId, type Depot as DepotApi, type Rect } from '../depot/scene'
import { depotText, CONTAINER_ORDER, SLUGS, containerFromHash } from '../depot/content'
import { getStory, getAboutStory, PROJECT_COLOR, CAROUSEL_UI, TAGS, VISIT, type ProjectId, type Chapter, type ProjectStory } from '../depot/slides'
import { Mock, Fit } from '../depot/Mocks'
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
  const [noGL, setNoGL] = useState(false) // no 3D on this device: plain list instead
  const noGLRef = useRef(false)
  const [menu, setMenu] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  // ---------- The address decides which container is open ----------
  // so the back button closes it and every project has its own link
  const wanted = useRef<ContainerId | null>(containerFromHash(window.location.hash))

  const apply = (id: ContainerId | null) => {
    wanted.current = id
    if (noGLRef.current) {
      setOpenId(id)
      setShow(false)
      setCard(id ? { id, rect: { left: 0, top: 64, width: window.innerWidth, height: 120 } } : null)
      if (id) requestAnimationFrame(() => setShow(true))
    } else depot.current?.show(id)
  }
  const goTo = (id: ContainerId | null) => {
    setMenu(false)
    if (id === wanted.current) return
    const clean = window.location.pathname + window.location.search
    if (id === null) {
      // opened from the page: go back one step. Opened from a link: just clean the address
      if (history.state?.box) { history.back(); return }
      history.replaceState(null, '', clean)
    } else if (wanted.current) history.replaceState(history.state, '', `${clean}#${SLUGS[id]}`)
    else history.pushState({ box: true }, '', `${clean}#${SLUGS[id]}`)
    apply(id)
  }
  const toggle = (id: ContainerId) => goTo(wanted.current === id ? null : id)
  const toggleRef = useRef(toggle)
  toggleRef.current = toggle

  useEffect(() => {
    const onPop = () => {
      const id = containerFromHash(window.location.hash)
      if (id !== wanted.current) apply(id)
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  // Projects menu: closes on Esc or on a click outside
  useEffect(() => {
    if (!menu) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.stopImmediatePropagation(); setMenu(false) } }
    const onDown = (e: PointerEvent) => { if (!menuRef.current?.contains(e.target as Node)) setMenu(false) }
    window.addEventListener('keydown', onKey, true)
    window.addEventListener('pointerdown', onDown)
    return () => { window.removeEventListener('keydown', onKey, true); window.removeEventListener('pointerdown', onDown) }
  }, [menu])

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
          onPick: id => toggleRef.current(id),
        })
      } catch {
        // No WebGL: show the projects as a plain list
        noGLRef.current = true
        setNoGL(true)
      }
      if (wanted.current) apply(wanted.current)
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
  // only the 3D scene and a CSS variable follow the scroll: no React re-render per frame
  const [pastIntro, setPastIntro] = useState(false)
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? window.scrollY / max : 0
      rootRef.current?.style.setProperty('--p', String(p))
      setPastIntro(p > 0.3)
      depot.current?.setScroll(p)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [])
  // no page scrolling while a container is open
  useEffect(() => {
    const root = document.documentElement
    root.style.overflow = openId ? 'hidden' : ''
    root.classList.toggle('box-open', !!openId)
    return () => { root.style.overflow = ''; root.classList.remove('box-open') }
  }, [openId])

  const isProject = !!card && card.id !== 'about'

  // Keyboard and screen readers land inside the container when it opens
  useEffect(() => {
    if (card) rootRef.current?.querySelector<HTMLElement>('[role="dialog"]')?.focus({ preventScroll: true })
  }, [card?.id])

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
  // Phones (portrait): the content becomes a vertical page that rolls into the container
  const phoneStory = !!card && window.innerHeight > window.innerWidth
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
    ? Math.max(window.innerHeight < 500 ? 54 : 8, Math.min(card.rect.top + card.rect.height + 12, window.innerHeight - sheetH - 10))
    : 0
  const sheetW = Math.min(window.innerWidth * 0.92, window.innerHeight < 500 ? 780 : 640)

  const cardStyle: React.CSSProperties = !card
    ? {}
    : sheet
      ? { left: (window.innerWidth - sheetW) / 2, width: sheetW, top: sheetTop, maxHeight: window.innerHeight - (window.innerHeight < 500 ? 62 : 16), overflowY: 'auto', ['--c' as string]: 0.85 }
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
    <main className={`depot${noGL ? ' nogl' : ''}`} ref={rootRef}>
      <h1 className="sr-only">{text.tagline.join('')}</h1>

      <div className="depot-word rv" aria-hidden="true">
        <span ref={wordRef}>{text.word}</span>
      </div>

      <canvas ref={canvasRef} aria-hidden="true" />

      <nav className="depot-nav">
        <span className="depot-logo rv">portfolio</span>
        <div className="depot-links rv" ref={menuRef}>
          <button className={openId && openId !== 'about' ? 'on' : ''} aria-expanded={menu} aria-controls="depot-menu" onClick={() => setMenu(m => !m)}>
            {text.links[0].label} <i className="chev" aria-hidden="true" />
          </button>
          <button className={`only-wide${openId === 'about' ? ' on' : ''}`} onClick={() => toggle('about')}>{text.links[1].label}</button>
          {menu && (
            <div className="depot-menu" id="depot-menu">
              {CONTAINER_ORDER.filter(id => id !== 'about').map(id => (
                <button key={id} aria-current={openId === id || undefined} onClick={() => goTo(id)}>
                  <i style={{ background: PROJECT_COLOR[id as ProjectId] }} />
                  <span><b>{text.labels[id].sub}</b><small>{text.eyebrows[id as ProjectId].split(' · ')[0]}</small></span>
                </button>
              ))}
              <button className="only-narrow" onClick={() => goTo('about')}>
                <i style={{ background: '#7621B0' }} />
                <span><b>{text.about.eyebrow}</b><small>Matteo D’Angelo</small></span>
              </button>
            </div>
          )}
        </div>
        <div className="depot-right rv">
          <div className="depot-lang">
            {(['it', 'en', 'es'] as const).map(l => (
              <button key={l} className={lang === l ? 'on' : ''} onClick={() => setLang(l)}>{l}</button>
            ))}
          </div>
          <a className="depot-mail" href={EMAIL} aria-label="hello@matteodangelo.eu" title="hello@matteodangelo.eu">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2.5" y="4.5" width="19" height="15" rx="3" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
            </svg>
          </a>
        </div>
      </nav>

      <div className="depot-intro" style={{ opacity: openId ? 0 : undefined }}>
        <p className="depot-tagline rv">
          {text.tagline[0]}<em>{text.tagline[1]}</em>{text.tagline[2]}
        </p>
        <ul className="depot-points rv" aria-hidden={pastIntro}>
          {text.mobile.points.map(pt => <li key={pt}>{pt}</li>)}
        </ul>
        <p className="depot-hint"><span>{text.mobile.scroll}</span></p>
      </div>
      <div className="depot-pill rv" style={{ opacity: openId ? 0 : undefined }}>
        <span className="pill-desk">{text.pill}</span>
        <span className="pill-mob">{text.mobile.scroll}</span>
      </div>
      <div className="depot-tap" style={{ opacity: openId ? 0 : undefined }}>{text.mobile.tap}</div>
      <div className="depot-eyebrow rv" style={{ opacity: openId ? 0 : undefined }}>{text.eyebrow}</div>

      {noGL && (
        <div className="depot-list" style={{ visibility: openId ? 'hidden' : undefined }}>
          {CONTAINER_ORDER.map(id => (
            <button key={id} onClick={() => goTo(id)} style={{ background: id === 'about' ? '#7621B0' : PROJECT_COLOR[id as ProjectId] }}>
              <b>{text.labels[id].title.join(' ')}</b><small>{text.labels[id].sub}</small>
            </button>
          ))}
        </div>
      )}

      {card && phoneStory && (
        <Story
          key={card.id + lang}
          id={card.id}
          lang={lang}
          rect={card.rect}
          show={show}
          eyebrow={isProject ? text.eyebrows[card.id as ProjectId] : text.about.eyebrow}
          closeLabel={text.close}
          onClose={() => toggle(card.id)}
          setDoors={(p, n) => depot.current?.setDoorImages(card.id, p, n)}
        />
      )}

      {card && !phoneStory && (
        <div
          ref={cardRef}
          className={`depot-card${show ? ' show' : ''}${sheet ? ' sheet' : ''} cr`}
          style={cardStyle}
          role="dialog"
          tabIndex={-1}
          aria-label={isProject ? text.eyebrows[card.id as ProjectId] : text.about.eyebrow}
        >
          {(
            <Carousel
              key={card.id + lang}
              id={card.id as ProjectId}
              story={isProject ? getStory(lang, card.id as ProjectId) : getAboutStory(lang)}
              eyebrow={text.eyebrows[card.id as ProjectId]}
              lang={lang}
              closeLabel={text.close}
              onClose={() => toggle(card.id)}
              setDoors={(p, n) => depot.current?.setDoorImages(card.id, p, n)}
              bindDoors={fn => { doorHandler.current = fn }}
            />
          )}
        </div>
      )}

      {/* Keyboard and screen-reader access to every container */}
      <div className="sr-only">
        {CONTAINER_ORDER.map(id => (
          <button key={id} onClick={() => toggle(id)}>
            {text.openPrefix} {text.labels[id].title.join(' ')}
          </button>
        ))}
      </div>
    </main>
    <div className="depot-scroll" aria-hidden="true" />
    </>
  )
}

// ---------- Project slides ----------

function Carousel(props: {
  id: ProjectId
  story: ProjectStory
  eyebrow: string
  lang: 'it' | 'en' | 'es'
  closeLabel: string
  onClose: () => void
  setDoors: (prev: string | null, next: string | null) => void
  bindDoors: (fn: ((dir: -1 | 1) => void) | null) => void
}) {
  const story = props.story
  const slides = story.chapters
  const ui = CAROUSEL_UI[props.lang]
  const n = slides.length
  const [i, setI] = useState(0)
  const startX = useRef<number | null>(null)

  const go = (to: number) => setI(((to % n) + n) % n)

  // Doors of the container: previous slide on the left, next on the right
  useEffect(() => {
    props.setDoors(slides[(i - 1 + n) % n].door, slides[(i + 1) % n].door)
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
        <Brand story={story} />
        <span className="cr-count" aria-live="polite">{i + 1} {ui.of} {n}</span>
        <button className="cr-x" onClick={props.onClose} aria-label={props.closeLabel}>×</button>
      </div>

      <div
        className="cr-view"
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
            <figure className="cr-slide" key={k} aria-hidden={k !== i} data-fit>
              <div className="cr-img"><Visual ch={sl} color={story.color} lang={props.lang} /></div>
              <figcaption>
                <span className={`tag tag-${sl.tag}`}>{sl.label ?? TAGS[props.lang][sl.tag]}</span>
                <h3>{sl.title}</h3>
                <p>{sl.text}</p>
                {sl.tools && <p className="tools"><b>{sl.tools.role}</b><span>{sl.tools.list}</span></p>}
                <EndButtons ch={sl} story={story} lang={props.lang} />
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="cr-foot">
        <div className="cr-dots">
          {slides.map((_, k) => (
            <button
              key={k}
              className={k === i ? 'on' : ''}
              onClick={() => go(k)}
              aria-label={`${k + 1} ${ui.of} ${n}`}
            />
          ))}
        </div>
        <div className="cr-arrows">
          <button onClick={() => go(i - 1)} aria-label={ui.prev}>←</button>
          <button onClick={() => go(i + 1)} aria-label={ui.next}>→</button>
        </div>
      </div>
    </>
  )
}

// ---------- Phones: vertical story that rolls into the container ----------

function Story(props: {
  id: ContainerId
  lang: 'it' | 'en' | 'es'
  rect: Rect
  show: boolean
  eyebrow: string
  closeLabel: string
  onClose: () => void
  setDoors: (prev: string | null, next: string | null) => void
}) {
  const isProject = props.id !== 'about'
  const data = isProject ? getStory(props.lang, props.id as ProjectId) : getAboutStory(props.lang)
  const slides = data.chapters
  const n = slides.length
  const ui = CAROUSEL_UI[props.lang]
  const scroller = useRef<HTMLDivElement>(null)
  const [idx, setIdx] = useState(0)
  const [atEnd, setAtEnd] = useState(false)

  // where the container mouth is: items fold back into it
  const mouthTop = props.rect.top
  const mouthBottom = props.rect.top + props.rect.height

  useEffect(() => {
    const el = scroller.current
    if (!el) return
    let raf = 0
    let lastIdx = -1
    const items = () => Array.from(el.querySelectorAll<HTMLElement>('.vs-item'))

    const paint = () => {
      // infinite loop: jump back one copy when the second copy is passed
      const zone = Math.max(60, mouthBottom - mouthTop)
      let best = 0, bestD = Infinity
      items().forEach((it, k) => {
        const r = it.getBoundingClientRect()
        const t = Math.min(1, Math.max(0, (mouthBottom - r.top) / Math.max(zone, r.height * 0.9)))
        const f = Math.max(0, (t - 0.25) / 0.75)
        it.style.transform = f > 0 ? `perspective(900px) rotateX(${f * 50}deg) scale(${1 - f * 0.12})` : ''
        it.style.opacity = String(Math.max(0, 1 - f * 2.2))
        const d = Math.abs(r.top + r.height / 2 - (mouthBottom + window.innerHeight) / 2)
        if (d < bestD) { bestD = d; best = k }
      })
      const end = el.scrollTop + el.clientHeight >= el.scrollHeight - 24
      setAtEnd(prev => (prev === end ? prev : end))
      {
        const i = best % n
        if (i !== lastIdx) { lastIdx = i; setIdx(i); props.setDoors(slides[(i - 1 + n) % n].door, slides[(i + 1) % n].door) }
      }
    }
    let lastTop = -1
    const tick = () => {
      // repaint the fold only when the story actually moved
      if (el.scrollTop !== lastTop) { lastTop = el.scrollTop; paint() }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [mouthTop, mouthBottom])

  return (
    <div className={`vs${props.show ? ' show' : ''}`} style={{ top: mouthTop }} role="dialog" tabIndex={-1} aria-label={props.eyebrow}>
      <div className="vs-head" style={{ height: Math.max(40, mouthBottom - mouthTop) }} aria-hidden="true">
        {isProject ? (
          <>
            <BrandMark story={data} />
            <strong>{data.name}</strong>
            <i className="vs-rule" />
            <span>{data.category}</span>
          </>
        ) : (
          <>
            <img className="vs-head-photo" src="/matte.webp" alt="" />
            <strong>Matteo D’Angelo</strong>
            <i className="vs-rule" />
            <span>{props.eyebrow}</span>
          </>
        )}
      </div>
      <div className="vs-scroll" ref={scroller}>
        <div style={{ height: Math.max(40, mouthBottom - mouthTop) + 8 }} aria-hidden="true" />
        {slides.map((sl, k) => (
          <article className="vs-item" key={k}>
            <div className="vs-img"><Visual ch={sl} color={data.color} lang={props.lang} crop={40} /></div>
            <span className={`tag tag-${sl.tag}`}>{sl.label ?? TAGS[props.lang][sl.tag]}</span>
            <h3>{sl.title}</h3>
            <p>{sl.text}</p>
            {sl.tools && <p className="tools"><b>{sl.tools.role}</b><span>{sl.tools.list}</span></p>}
          </article>
        ))}
        <div style={{ height: 8 }} aria-hidden="true" />
      </div>
      <div className={`vs-bar${atEnd ? ' end' : ''}`}>
        {atEnd ? (
          data.site
            ? <a className="visit" href={data.site.href} target="_blank" rel="noopener noreferrer">{VISIT[props.lang]} ↗</a>
            : (
              <span className="vs-icons">
                <a className="vs-ic primary" href={EMAIL} aria-label="hello@matteodangelo.eu">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2.5" y="4.5" width="19" height="15" rx="3" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /></svg>
                </a>
                <button className="vs-ic" onClick={() => openCalendly()} aria-label={depotText[props.lang].about.buttons[1].label}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" /></svg>
                </button>
              </span>
            )
        ) : (
          <>
            {idx === 0
              ? <span className="eb go">{ui.scroll} <i aria-hidden="true">↓</i></span>
              : <span className="eb">{props.eyebrow}</span>}
            <span className="cr-count">{idx + 1} {ui.of} {n}</span>
          </>
        )}
        <button className="cr-x" onClick={props.onClose} aria-label={props.closeLabel}>×</button>
      </div>
    </div>
  )
}

// ---------- Story pieces ----------

function BrandMark({ story }: { story: ProjectStory }) {
  return story.logo
    ? <span className="brand-mark" style={{ background: story.markBg ?? story.color }}><img src={story.logo} alt="" /></span>
    : <span className="brand-mark mono" style={{ background: '#fff', color: story.color }}>{story.monogram}</span>
}

function Brand({ story }: { story: ProjectStory }) {
  return (
    <span className="brand">
      <BrandMark story={story} />
      <span className="brand-txt"><b>{story.name}</b><small>{story.category}</small></span>
    </span>
  )
}

function Visual({ ch, color, lang, crop = 0 }: { ch: Chapter; color: string; lang: 'it' | 'en' | 'es'; crop?: number }) {
  if (ch.mock) return <Mock id={ch.mock} lang={lang} crop={crop} />
  if (ch.img) return <img src={ch.img} alt={ch.title} draggable={false} />
  if (ch.photo)
    return (
      <div className="vz-photo" style={{ ['--pc' as string]: color }}>
        <img src={ch.photo} alt="Matteo D'Angelo" />
      </div>
    )
  if (ch.timeline)
    return (
      <Fit crop={crop}>
        <div className="vz vz-time" style={{ ['--pc' as string]: color }}>
          {ch.timeline.map((t, k) => (
            <div key={t.l} style={{ animationDelay: `${k * 90}ms` }}><b>{t.y || '\u00a0'}</b><i /><small>{t.l}</small></div>
          ))}
        </div>
      </Fit>
    )
  if (ch.stats)
    return (
      <Fit crop={crop}>
        <div className="vz vz-stats" style={{ ['--pc' as string]: color }}>
          {ch.stats.map(st => <div key={st.l}><b>{st.n}</b><small>{st.l}</small></div>)}
        </div>
      </Fit>
    )
  if (ch.tag === 'problem')
    return (
      <Fit crop={crop}>
        <div className="vz vz-problem" style={{ ['--pc' as string]: color }}>
          <span className="vz-badge">23</span>
          {(ch.bubbles ?? []).map((b, k) => (
            <div className="vz-bubble" key={b} style={{ left: 64 + k * 48, top: 40 + k * 66 }}>{b}<small>23:{40 + k * 3}</small></div>
          ))}
        </div>
      </Fit>
    )
  return (
    <Fit crop={crop}>
      <div className="vz vz-result" style={{ ['--pc' as string]: color }}>
        {(ch.checks ?? []).map(c => <div className="vz-check" key={c}><i>✓</i>{c}</div>)}
      </div>
    </Fit>
  )
}

function EndButtons({ ch, story, lang }: { ch: Chapter; story: ProjectStory; lang: 'it' | 'en' | 'es' }) {
  if (ch.contact) {
    const a = depotText[lang].about
    return (
      <span className="end-btns">
        {a.buttons.map(b =>
          b.calendly
            ? <button key={b.label} className="ghost" onClick={() => openCalendly()}>{b.label}</button>
            : <a key={b.label} className="visit" href={b.href}>{b.label}</a>,
        )}
      </span>
    )
  }
  if (ch.tag === 'result' && story.site)
    return <a className="visit" href={story.site.href} target="_blank" rel="noopener noreferrer">{VISIT[lang]} ↗</a>
  return null
}

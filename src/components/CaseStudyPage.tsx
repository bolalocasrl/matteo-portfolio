import FadeIn from './FadeIn'
import ContactButton from './ContactButton'
import CalendlyButton from './CalendlyButton'
import { useLanguage } from '../i18n/LanguageContext'
import { caseStudies, type CaseStudy, type CaseStudyImage } from '../data/caseStudies'

const TEXT = '#D7E2EA'
const DARK = '#0C0C0C'

interface CaseStudyPageProps {
  study: CaseStudy
  onBack: () => void
}

function pillButton(dark: boolean) {
  return {
    background: dark ? DARK : 'transparent',
    border: `2px solid ${dark ? DARK : TEXT}`,
    color: dark ? 'white' : TEXT,
    borderRadius: '9999px',
    padding: '0.6rem 1.4rem',
    fontFamily: 'Kanit, sans-serif',
    fontWeight: 500,
    fontSize: '0.85rem',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.12em',
    cursor: 'pointer',
    textDecoration: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
  }
}

// A wide screenshot in a simple browser frame, or a narrow one in a phone frame
function Shot({ image, alt, lang }: { image: CaseStudyImage; alt: string; lang: 'en' | 'it' | 'es' }) {
  if (image.kind === 'phone') {
    return (
      <figure className="flex flex-col items-center gap-4">
        <div
          style={{
            width: 'min(320px, 80vw)',
            borderRadius: '42px',
            padding: '12px',
            background: '#1a1b1d',
            boxShadow: '0 30px 60px rgba(0,0,0,0.25)',
          }}
        >
          <div style={{ borderRadius: '32px', overflow: 'hidden', background: 'white' }}>
            <img src={image.src} alt={alt} loading="lazy" style={{ width: '100%', display: 'block' }} />
          </div>
        </div>
        <figcaption className="font-light text-center" style={{ color: DARK, opacity: 0.55, fontSize: '0.9rem' }}>
          {image.caption[lang]}
        </figcaption>
      </figure>
    )
  }
  return (
    <figure className="flex flex-col gap-4 w-full">
      <div style={{ borderRadius: '18px', overflow: 'hidden', border: '1px solid rgba(12,12,12,0.12)', boxShadow: '0 30px 60px rgba(0,0,0,0.12)', background: 'white' }}>
        <div className="flex items-center gap-1.5 px-4" style={{ height: '34px', background: '#F1F2F4', borderBottom: '1px solid rgba(12,12,12,0.08)' }}>
          {['#FF5F57', '#FEBC2E', '#28C840'].map(c => (
            <span key={c} style={{ width: 10, height: 10, borderRadius: 9999, background: c, display: 'block' }} />
          ))}
        </div>
        <img src={image.src} alt={alt} loading="lazy" style={{ width: '100%', display: 'block' }} />
      </div>
      <figcaption className="font-light text-center" style={{ color: DARK, opacity: 0.55, fontSize: '0.9rem' }}>
        {image.caption[lang]}
      </figcaption>
    </figure>
  )
}

export default function CaseStudyPage({ study, onBack }: CaseStudyPageProps) {
  const { t, lang } = useLanguage()
  const text = study.text[lang]
  const index = caseStudies.findIndex(c => c.slug === study.slug)
  const next = caseStudies[(index + 1) % caseStudies.length]

  const sectionTitle = (label: string) => (
    <h2
      className="font-black uppercase leading-none tracking-tight"
      style={{ color: DARK, fontSize: 'clamp(1.6rem, 3.2vw, 2.4rem)', marginBottom: '1.25rem' }}
    >
      {label}
    </h2>
  )

  return (
    <div style={{ backgroundColor: DARK, minHeight: '100vh' }}>
      {/* Top bar */}
      <div className="flex justify-between items-center px-6 md:px-10 pt-6 md:pt-8">
        <button onClick={onBack} style={pillButton(false)}>← {t.nav.back}</button>
        <span className="font-black uppercase tracking-tight" style={{ color: TEXT, fontSize: '1.1rem' }}>Matte</span>
      </div>

      {/* Header */}
      <header className="px-6 md:px-10 pt-16 sm:pt-20 pb-14 max-w-6xl mx-auto">
        <FadeIn y={20}>
          <span
            className="uppercase inline-block"
            style={{ color: TEXT, opacity: 0.75, fontSize: '0.75rem', letterSpacing: '0.15em', border: '1px solid rgba(215,226,234,0.3)', borderRadius: '9999px', padding: '0.35rem 0.9rem' }}
          >
            {text.category}
          </span>
        </FadeIn>
        <FadeIn delay={0.05} y={30}>
          <h1
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(2.8rem, 9vw, 130px)', marginTop: '1.5rem', marginBottom: '1.5rem', overflowWrap: 'anywhere' }}
          >
            {study.name}
          </h1>
        </FadeIn>
        <FadeIn delay={0.1} y={20}>
          <p className="font-light leading-snug" style={{ color: TEXT, fontSize: 'clamp(1.2rem, 2.4vw, 2rem)', maxWidth: '820px' }}>
            {text.tagline}
          </p>
        </FadeIn>

        {/* Facts */}
        <FadeIn delay={0.15} y={20}>
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8" style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid rgba(215,226,234,0.15)' }}>
            {[
              { label: t.work.client, value: text.client, span: 'col-span-2' },
              { label: t.work.role, value: study.role[lang], span: '' },
              { label: t.work.year, value: study.year, span: '' },
            ].map(f => (
              <div key={f.label} className={f.span}>
                <dt className="uppercase" style={{ color: TEXT, opacity: 0.45, fontSize: '0.72rem', letterSpacing: '0.15em', marginBottom: '0.5rem' }}>{f.label}</dt>
                <dd className="font-light leading-relaxed" style={{ color: TEXT, fontSize: '1rem' }}>{f.value}</dd>
              </div>
            ))}
          </dl>
        </FadeIn>

        <FadeIn delay={0.2} y={20}>
          <div style={{ marginTop: '2rem' }}>
            <div className="uppercase" style={{ color: TEXT, opacity: 0.45, fontSize: '0.72rem', letterSpacing: '0.15em', marginBottom: '0.75rem' }}>{t.work.stack}</div>
            <div className="flex flex-wrap gap-2">
              {study.stack.map(s => (
                <span key={s} style={{ color: TEXT, fontSize: '0.85rem', border: '1px solid rgba(215,226,234,0.25)', borderRadius: '9999px', padding: '0.3rem 0.9rem' }}>{s}</span>
              ))}
            </div>
          </div>
        </FadeIn>

        {study.url && (
          <FadeIn delay={0.25} y={20}>
            <div style={{ marginTop: '2.5rem' }}>
              <a href={study.url} target="_blank" rel="noopener noreferrer" style={pillButton(false)}>
                {t.work.visit} ↗
              </a>
            </div>
          </FadeIn>
        )}
      </header>

      {/* Story */}
      <section
        className="rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-6 md:px-10 py-20 sm:py-24"
        style={{ backgroundColor: '#FFFFFF' }}
      >
        <div className="max-w-5xl mx-auto flex flex-col gap-16 sm:gap-20">
          {study.images[0] && (
            <FadeIn y={30}>
              <Shot image={study.images[0]} alt={study.name} lang={lang} />
            </FadeIn>
          )}

          <div className="grid md:grid-cols-[1fr_2fr] gap-6 md:gap-12">
            <FadeIn y={20}>{sectionTitle(t.work.challenge)}</FadeIn>
            <FadeIn y={20} delay={0.05}>
              <p className="font-light leading-relaxed" style={{ color: DARK, opacity: 0.75, fontSize: 'clamp(1.05rem, 1.5vw, 1.25rem)' }}>{text.challenge}</p>
            </FadeIn>
          </div>

          <div className="grid md:grid-cols-[1fr_2fr] gap-6 md:gap-12">
            <FadeIn y={20}>{sectionTitle(t.work.built)}</FadeIn>
            <ol className="flex flex-col">
              {text.built.map((b, i) => (
                <FadeIn key={i} y={20} delay={i * 0.05}>
                  <li
                    className="flex gap-5 py-5"
                    style={{ borderTop: '1px solid rgba(12,12,12,0.12)', ...(i === text.built.length - 1 ? { borderBottom: '1px solid rgba(12,12,12,0.12)' } : {}) }}
                  >
                    <span className="font-black shrink-0" style={{ color: DARK, opacity: 0.25, fontSize: '1.1rem', lineHeight: 1.6 }}>{String(i + 1).padStart(2, '0')}</span>
                    <span className="font-light leading-relaxed" style={{ color: DARK, opacity: 0.8, fontSize: 'clamp(1rem, 1.4vw, 1.15rem)' }}>{b}</span>
                  </li>
                </FadeIn>
              ))}
            </ol>
          </div>

          {study.images.length > 1 && (
            <div className="grid gap-14 items-start">
              {study.images.slice(1).map(img => (
                <FadeIn key={img.src} y={30}>
                  <Shot image={img} alt={study.name} lang={lang} />
                </FadeIn>
              ))}
            </div>
          )}

          <div className="grid md:grid-cols-[1fr_2fr] gap-6 md:gap-12">
            <FadeIn y={20}>{sectionTitle(t.work.outcome)}</FadeIn>
            <FadeIn y={20} delay={0.05}>
              <p className="font-medium leading-relaxed" style={{ color: DARK, fontSize: 'clamp(1.15rem, 1.8vw, 1.5rem)' }}>{text.outcome}</p>
            </FadeIn>
          </div>

          {/* CTA */}
          <FadeIn y={20}>
            <div className="flex flex-col items-center text-center gap-6" style={{ background: '#F2F3F5', borderRadius: '32px', padding: 'clamp(2.5rem, 6vw, 4.5rem) 1.5rem' }}>
              <h2 className="font-black uppercase leading-none tracking-tight" style={{ color: DARK, fontSize: 'clamp(2rem, 5vw, 3.6rem)' }}>{t.work.ctaTitle}</h2>
              <p className="font-light" style={{ color: DARK, opacity: 0.65, maxWidth: '520px', fontSize: '1.05rem' }}>{t.work.ctaText}</p>
              <div className="flex flex-wrap justify-center items-center gap-4">
                <ContactButton label={t.hero.cta} />
                <CalendlyButton label={t.contact.bookCta} size="sm" />
              </div>
            </div>
          </FadeIn>

          {/* Next */}
          <a
            href={`#work/${next.slug}`}
            className="group flex items-center justify-between gap-6"
            style={{ textDecoration: 'none', borderTop: '1px solid rgba(12,12,12,0.12)', paddingTop: '2rem' }}
          >
            <div>
              <div className="uppercase" style={{ color: DARK, opacity: 0.45, fontSize: '0.75rem', letterSpacing: '0.15em', marginBottom: '0.4rem' }}>{t.work.next}</div>
              <div className="font-black uppercase leading-none tracking-tight" style={{ color: DARK, fontSize: 'clamp(1.6rem, 4vw, 3rem)' }}>{next.name}</div>
            </div>
            <span className="font-black transition-transform duration-300 group-hover:translate-x-2" style={{ color: DARK, fontSize: 'clamp(1.6rem, 4vw, 3rem)' }}>→</span>
          </a>

          <div className="flex justify-center">
            <button onClick={onBack} style={pillButton(true)}>← {t.nav.back}</button>
          </div>
        </div>
      </section>
    </div>
  )
}

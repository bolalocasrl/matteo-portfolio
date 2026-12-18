import FadeIn from './FadeIn'
import { useLanguage } from '../i18n/LanguageContext'
import { caseStudies } from '../data/caseStudies'

const TEXT = '#D7E2EA'

export default function SelectedWorkSection() {
  const { t, lang } = useLanguage()

  return (
    <section
      id="work"
      className="relative px-5 sm:px-8 md:px-10 pt-24 sm:pt-32 pb-24 sm:pb-32"
      style={{ backgroundColor: '#0C0C0C' }}
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight text-center"
          style={{ fontSize: 'clamp(3rem, 11vw, 150px)' }}
        >
          {t.work.title}
        </h2>
      </FadeIn>

      <FadeIn delay={0.1} y={20}>
        <p
          className="font-light text-center mx-auto"
          style={{ color: TEXT, opacity: 0.6, fontSize: 'clamp(1rem, 1.6vw, 1.2rem)', maxWidth: '620px', marginTop: '1.5rem', marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}
        >
          {t.work.subtitle}
        </p>
      </FadeIn>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-5 sm:gap-6">
        {caseStudies.map((cs, i) => {
          const text = cs.text[lang]
          return (
            <FadeIn key={cs.slug} delay={(i % 2) * 0.08} y={40}>
              <a
                href={`#work/${cs.slug}`}
                className="group flex flex-col h-full overflow-hidden"
                style={{
                  border: '2px solid rgba(215,226,234,0.15)',
                  borderRadius: '24px',
                  textDecoration: 'none',
                  backgroundColor: '#111213',
                  transition: 'border-color 0.3s ease',
                }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(215,226,234,0.7)')}
                onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(215,226,234,0.15)')}
              >
                <div className="relative overflow-hidden" style={{ aspectRatio: '16 / 9' }}>
                  <img
                    src={cs.cover}
                    alt={cs.name}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full transition-transform duration-700 group-hover:scale-[1.04]"
                    style={{ objectFit: 'cover', objectPosition: 'top center' }}
                  />
                </div>
                <div className="flex flex-col gap-3 p-5 sm:p-7 flex-1">
                  <span className="uppercase" style={{ color: TEXT, opacity: 0.5, fontSize: '0.7rem', letterSpacing: '0.15em' }}>
                    {String(i + 1).padStart(2, '0')} · {text.category}
                  </span>
                  <h3 className="font-black uppercase leading-none tracking-tight" style={{ color: TEXT, fontSize: 'clamp(1.5rem, 2.6vw, 2.2rem)' }}>
                    {cs.name}
                  </h3>
                  <p className="font-light leading-snug flex-1" style={{ color: TEXT, opacity: 0.7, fontSize: 'clamp(0.95rem, 1.2vw, 1.05rem)' }}>
                    {text.tagline}
                  </p>
                  <span className="inline-flex items-center gap-2 uppercase font-medium" style={{ color: TEXT, fontSize: '0.8rem', letterSpacing: '0.12em', marginTop: '0.5rem' }}>
                    {t.work.readCase}
                    <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </a>
            </FadeIn>
          )
        })}
      </div>

      <FadeIn delay={0.1} y={20} className="flex justify-center mt-12 sm:mt-14">
        <a
          href="#progetti"
          className="uppercase font-medium"
          style={{ color: TEXT, border: '2px solid rgba(215,226,234,0.6)', borderRadius: '9999px', padding: '0.9rem 2rem', letterSpacing: '0.12em', fontSize: '0.85rem', textDecoration: 'none' }}
        >
          {t.projects.seeAll} →
        </a>
      </FadeIn>
    </section>
  )
}

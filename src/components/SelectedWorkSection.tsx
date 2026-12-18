import FadeIn from './FadeIn'
import { useLanguage } from '../i18n/LanguageContext'
import { caseStudies } from '../data/caseStudies'

const TEXT = '#D7E2EA'

export default function SelectedWorkSection() {
  const { t, lang } = useLanguage()

  return (
    <section
      id="work"
      className="relative px-5 sm:px-8 md:px-10 pt-24 sm:pt-32 pb-32 sm:pb-40"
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
          style={{ color: TEXT, opacity: 0.6, fontSize: 'clamp(1rem, 1.6vw, 1.2rem)', maxWidth: '620px', marginTop: '1.5rem', marginBottom: 'clamp(3.5rem, 7vw, 6rem)' }}
        >
          {t.work.subtitle}
        </p>
      </FadeIn>

      <div className="max-w-6xl mx-auto flex flex-col gap-6 sm:gap-8">
        {caseStudies.map((cs, i) => {
          const text = cs.text[lang]
          const imageFirst = i % 2 === 0
          return (
            <FadeIn key={cs.slug} delay={0.05} y={40}>
              <a
                href={`#work/${cs.slug}`}
                className="group grid md:grid-cols-2 items-stretch overflow-hidden"
                style={{
                  border: '2px solid rgba(215,226,234,0.15)',
                  borderRadius: '28px',
                  textDecoration: 'none',
                  backgroundColor: '#111213',
                  transition: 'border-color 0.3s ease',
                }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(215,226,234,0.7)')}
                onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(215,226,234,0.15)')}
              >
                {/* Image */}
                <div
                  className={`relative overflow-hidden ${imageFirst ? 'md:order-1' : 'md:order-2'}`}
                  style={{ aspectRatio: '16 / 10', minHeight: '100%' }}
                >
                  <img
                    src={cs.cover}
                    alt={cs.name}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full transition-transform duration-700 group-hover:scale-[1.04]"
                    style={{ objectFit: 'cover', objectPosition: 'top center' }}
                  />
                </div>

                {/* Text */}
                <div
                  className={`flex flex-col justify-between gap-8 p-6 sm:p-8 md:p-10 ${imageFirst ? 'md:order-2' : 'md:order-1'}`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-black leading-none" style={{ color: 'rgba(215,226,234,0.2)', fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span
                      className="uppercase"
                      style={{ color: TEXT, opacity: 0.75, fontSize: 'clamp(0.62rem, 1.6vw, 0.72rem)', letterSpacing: '0.12em', border: '1px solid rgba(215,226,234,0.3)', borderRadius: '9999px', padding: '0.35rem 0.85rem', textAlign: 'center', lineHeight: 1.4 }}
                    >
                      {text.category}
                    </span>
                  </div>

                  <div>
                    <h3
                      className="font-black uppercase leading-none tracking-tight"
                      style={{ color: TEXT, fontSize: 'clamp(1.8rem, 3.6vw, 3rem)', marginBottom: '1rem' }}
                    >
                      {cs.name}
                    </h3>
                    <p className="font-light leading-relaxed" style={{ color: TEXT, opacity: 0.7, fontSize: 'clamp(1rem, 1.4vw, 1.15rem)' }}>
                      {text.tagline}
                    </p>
                  </div>

                  <span
                    className="inline-flex items-center gap-2 uppercase font-medium"
                    style={{ color: TEXT, fontSize: '0.85rem', letterSpacing: '0.12em' }}
                  >
                    {t.work.readCase}
                    <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </a>
            </FadeIn>
          )
        })}
      </div>
    </section>
  )
}

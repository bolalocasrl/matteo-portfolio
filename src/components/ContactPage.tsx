import ContactSection from './ContactSection'
import { useLanguage } from '../i18n/LanguageContext'

export default function ContactPage({ onBack }: { onBack: () => void }) {
  const { t } = useLanguage()
  return (
    <div style={{ backgroundColor: '#0C0C0C', minHeight: '100vh' }}>
      <div className="flex justify-between items-center px-6 md:px-10 pt-6 md:pt-8 pb-20">
        <button
          onClick={onBack}
          style={{
            background: 'transparent', border: '2px solid #D7E2EA', color: '#D7E2EA', borderRadius: '9999px',
            padding: '0.55rem 1.4rem', fontFamily: 'Kanit, sans-serif', fontWeight: 500, fontSize: '0.85rem',
            textTransform: 'uppercase', letterSpacing: '0.12em', cursor: 'pointer',
          }}
        >
          ← {t.nav.back}
        </button>
        <span className="font-black uppercase tracking-tight" style={{ color: '#D7E2EA', fontSize: '1.1rem' }}>Matte</span>
      </div>
      <ContactSection />
    </div>
  )
}

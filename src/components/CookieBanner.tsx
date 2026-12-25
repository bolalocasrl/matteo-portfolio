import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { loadAnalytics, readConsent, saveConsent } from '../analytics'
import { useLanguage } from '../i18n/LanguageContext'

export default function CookieBanner() {
  const { t } = useLanguage()
  const [visible, setVisible] = useState(() => readConsent() === null)

  useEffect(() => {
    if (readConsent() === 'granted') loadAnalytics()
  }, [])

  const decide = (value: 'granted' | 'denied') => {
    saveConsent(value)
    if (value === 'granted') loadAnalytics()
    setVisible(false)
  }

  const buttonBase = {
    borderRadius: '9999px',
    padding: '0 0.95rem',
    minHeight: '44px',
    fontFamily: 'Kanit, sans-serif',
    fontWeight: 500,
    fontSize: '0.9rem',
    cursor: 'pointer',
    whiteSpace: 'nowrap' as const,
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="cookie-bar"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          style={{ position: 'fixed', bottom: '12px', left: 0, right: 0, zIndex: 95, display: 'flex', justifyContent: 'center', padding: '0 12px' }}
        >
          <div
            className="flex items-center gap-3 w-full"
            style={{
              maxWidth: '600px',
              background: 'rgba(12,12,12,0.96)',
              backdropFilter: 'blur(14px)',
              WebkitBackdropFilter: 'blur(14px)',
              border: '1px solid rgba(215,226,234,0.15)',
              boxShadow: '0 8px 30px rgba(0,0,0,0.4)',
              borderRadius: '24px',
              padding: '0.6rem 0.7rem 0.6rem 1.1rem',
            }}
          >
            <p style={{ color: '#D7E2EA', opacity: 0.85, fontSize: '0.82rem', lineHeight: 1.35, flex: 1 }}>
              {t.cookies.text}
            </p>
            <div className="flex gap-2 shrink-0">
              <button
                onClick={() => decide('denied')}
                style={{ ...buttonBase, background: 'transparent', border: '1px solid rgba(215,226,234,0.4)', color: '#D7E2EA' }}
              >
                {t.cookies.decline}
              </button>
              <button
                onClick={() => decide('granted')}
                style={{ ...buttonBase, background: '#D7E2EA', border: 'none', color: '#0C0C0C' }}
              >
                {t.cookies.accept}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

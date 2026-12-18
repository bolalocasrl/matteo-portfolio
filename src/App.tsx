import { useEffect, useRef, useState } from 'react'
import './index.css'
import HeroSection from './components/HeroSection'
import MarqueeSection from './components/MarqueeSection'
import AboutSection from './components/AboutSection'
import SelectedWorkSection from './components/SelectedWorkSection'
import ServicesSection from './components/ServicesSection'
import HowIWorkPage from './components/HowIWorkPage'
import CaseStudyPage from './components/CaseStudyPage'
import AllProjectsPage from './components/AllProjectsPage'
import ContactSection from './components/ContactSection'
import CookieBanner from './components/CookieBanner'
import { getCaseStudy } from './data/caseStudies'

const HOW_I_WORK_HASH = '#come-lavoro'
const CASE_PREFIX = '#work/'
const ALL_PROJECTS_HASH = '#progetti'

// Which page the hash points to: "home", "how" or "case:<slug>"
function pageFromHash(hash: string) {
  if (hash === HOW_I_WORK_HASH) return 'how'
  if (hash === ALL_PROJECTS_HASH) return 'all'
  if (hash.startsWith(CASE_PREFIX)) {
    const slug = hash.slice(CASE_PREFIX.length)
    if (getCaseStudy(slug)) return `case:${slug}`
  }
  return 'home'
}

function App() {
  const [page, setPage] = useState(() => pageFromHash(window.location.hash))
  const returnScroll = useRef<number | null>(null)
  const openedFromSite = useRef(false)

  // "Come lavoro" and each case study are separate pages reached via the hash, so the phone's back button works
  useEffect(() => {
    const onHashChange = () => {
      const nextPage = pageFromHash(window.location.hash)
      setPage(prev => {
        if (nextPage !== 'home' && prev === 'home') {
          returnScroll.current = window.scrollY
          openedFromSite.current = true
        }
        return nextPage
      })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  // After switching page: top of the new page, or back where the visitor was on the home (or the clicked section)
  useEffect(() => {
    requestAnimationFrame(() => {
      if (page !== 'home') {
        window.scrollTo(0, 0)
        return
      }
      if (returnScroll.current !== null) {
        window.scrollTo(0, returnScroll.current)
        returnScroll.current = null
        return
      }
      const target = window.location.hash ? document.querySelector(window.location.hash) : null
      target?.scrollIntoView()
    })
  }, [page])

  // Back always goes to the home page, even after moving between case studies
  const goBack = () => {
    if (openedFromSite.current) {
      openedFromSite.current = false
      history.replaceState(null, '', window.location.pathname + window.location.search)
      setPage('home')
    } else {
      window.location.hash = ''
    }
  }

  if (page === 'how') {
    return (
      <>
        <HowIWorkPage onBack={goBack} />
        <CookieBanner />
      </>
    )
  }

  if (page === 'all') {
    return (
      <>
        <AllProjectsPage onBack={goBack} />
        <CookieBanner />
      </>
    )
  }

  if (page.startsWith('case:')) {
    const study = getCaseStudy(page.slice('case:'.length))
    if (study) {
      return (
        <>
          <CaseStudyPage key={study.slug} study={study} onBack={goBack} />
          <CookieBanner />
        </>
      )
    }
  }

  return (
    <div style={{ backgroundColor: '#0C0C0C', overflowX: 'clip' }}>
      <HeroSection />
      <MarqueeSection />
      <SelectedWorkSection />
      <AboutSection />
      <ServicesSection />
      <ContactSection />
      <CookieBanner />
    </div>
  )
}

export default App

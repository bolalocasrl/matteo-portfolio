import { useEffect, useState } from 'react'
import './index.css'
import Depot from './components/Depot'
import HowIWorkPage from './components/HowIWorkPage'
import CaseStudyPage from './components/CaseStudyPage'
import AllProjectsPage from './components/AllProjectsPage'
import ContactPage from './components/ContactPage'
import CookieBanner from './components/CookieBanner'
import { getCaseStudy } from './data/caseStudies'

const CASE_PREFIX = '#work/'
const PAGES: Record<string, string> = {
  '#come-lavoro': 'how',
  '#progetti': 'all',
  '#contatti': 'contact',
}

// Which page the hash points to: "home", "how", "all", "contact" or "case:<slug>"
function pageFromHash(hash: string) {
  if (PAGES[hash]) return PAGES[hash]
  if (hash.startsWith(CASE_PREFIX)) {
    const slug = hash.slice(CASE_PREFIX.length)
    if (getCaseStudy(slug)) return `case:${slug}`
  }
  return 'home'
}

function App() {
  const [page, setPage] = useState(() => pageFromHash(window.location.hash))

  // Every page is reached via the hash, so the phone's back button works
  useEffect(() => {
    const onHashChange = () => setPage(pageFromHash(window.location.hash))
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    requestAnimationFrame(() => window.scrollTo(0, 0))
  }, [page])

  // Back always goes to the depot
  const goBack = () => {
    history.pushState(null, '', window.location.pathname + window.location.search)
    setPage('home')
  }

  let content
  if (page === 'how') content = <HowIWorkPage onBack={goBack} />
  else if (page === 'all') content = <AllProjectsPage onBack={goBack} />
  else if (page === 'contact') content = <ContactPage onBack={goBack} />
  else if (page.startsWith('case:')) {
    const study = getCaseStudy(page.slice('case:'.length))
    content = study ? <CaseStudyPage key={study.slug} study={study} onBack={goBack} /> : <Depot />
  } else content = <Depot />

  return (
    <>
      {content}
      <CookieBanner />
    </>
  )
}

export default App

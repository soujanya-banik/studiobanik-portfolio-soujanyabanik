import { useCallback, useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import AboutPage from './components/AboutPage'
import Projects from './components/Projects'
import ArtDesign from './components/ArtDesign'
import ExperiencePreview from './components/ExperiencePreview'
import ExperiencePage from './components/ExperiencePage'
import Exploration from './components/Exploration'
import Contact from './components/Contact'
import Footer from './components/Footer'

function parseHash() {
  const hash = window.location.hash || ''
  if (hash.startsWith('#about-page')) {
    return { page: 'about', focusId: null }
  }
  if (hash.startsWith('#experience-page')) {
    const [, focusId] = hash.split('/')
    return { page: 'experience', focusId: focusId || null }
  }
  return { page: 'home', focusId: null }
}

export default function App() {
  const [route, setRoute] = useState(parseHash)

  useEffect(() => {
    const defaultTitle = 'Studio Banik by Soujanya Banik'
    document.title = defaultTitle
    let returnTimer = null

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (returnTimer) clearTimeout(returnTimer)
        document.title = 'come back :('
      } else {
        document.title = "yay, you're back"
        if (returnTimer) clearTimeout(returnTimer)
        returnTimer = setTimeout(() => {
          document.title = defaultTitle
        }, 2200)
      }
    }

    document.addEventListener('visibilitychange', onVisibilityChange)
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange)
      if (returnTimer) clearTimeout(returnTimer)
    }
  }, [])

  useEffect(() => {
    const onHashChange = () => setRoute(parseHash())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const navigate = useCallback((targetPage, sectionHref = '#top', focusId = null) => {
    if (targetPage === 'about') {
      window.history.pushState(null, '', '#about-page')
      setRoute({ page: 'about', focusId: null })
      return
    }
    if (targetPage === 'experience') {
      const nextHash = focusId ? `#experience-page/${focusId}` : '#experience-page'
      window.history.pushState(null, '', nextHash)
      setRoute({ page: 'experience', focusId })
      return
    }

    const wasDifferentPage = route.page !== 'home'
    window.history.pushState(null, '', sectionHref || '#top')
    setRoute({ page: 'home', focusId: null })

    const scrollTarget = () => {
      if (!sectionHref || sectionHref === '#top') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      const id = sectionHref.replace('#', '')
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }

    if (wasDifferentPage) {
      setTimeout(scrollTarget, 60)
    } else {
      scrollTarget()
    }
  }, [route.page])

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar page={route.page} onNavigate={navigate} />

      {route.page === 'about' ? (
        <AboutPage
          onBackHome={() => navigate('home', '#about')}
          onOpenExperience={() => navigate('experience')}
        />
      ) : route.page === 'experience' ? (
        <ExperiencePage
          focusId={route.focusId}
          onBackHome={() => navigate('home', '#experience')}
        />
      ) : (
        <main>
          <Hero />
          <About onOpenAbout={() => navigate('about')} />
          <Projects />
          <ArtDesign />
          <ExperiencePreview
            onOpenExperience={(id) => navigate('experience', '#experience', id || null)}
          />
          <Exploration />
          <Contact />
        </main>
      )}

      <Footer onNavigate={navigate} />
    </div>
  )
}

import { useCallback, useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import AboutPage from './components/AboutPage'
import Projects from './components/Projects'
import ProjectsPage from './components/ProjectsPage'
import ArtDesign from './components/ArtDesign'
import ArtDesignPage from './components/ArtDesignPage'
import ExperiencePreview from './components/ExperiencePreview'
import ExperiencePage from './components/ExperiencePage'
import Exploration from './components/Exploration'
import ExplorationPage from './components/ExplorationPage'
import Contact from './components/Contact'
import Footer from './components/Footer'

function parseHash() {
  const hash = window.location.hash || ''
  if (hash.startsWith('#about-page')) {
    return { page: 'about', focusId: null }
  }
  if (hash.startsWith('#projects-page')) {
    return { page: 'projects', focusId: null }
  }
  if (hash.startsWith('#art-design-page')) {
    return { page: 'art-design', focusId: null }
  }
  if (hash.startsWith('#exploration-page')) {
    return { page: 'exploration', focusId: null }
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
    if (targetPage === 'projects') {
      window.history.pushState(null, '', '#projects-page')
      setRoute({ page: 'projects', focusId: null })
      return
    }
    if (targetPage === 'art-design') {
      window.history.pushState(null, '', '#art-design-page')
      setRoute({ page: 'art-design', focusId: null })
      return
    }
    if (targetPage === 'exploration') {
      window.history.pushState(null, '', '#exploration-page')
      setRoute({ page: 'exploration', focusId: null })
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
      ) : route.page === 'projects' ? (
        <ProjectsPage
          onBackHome={() => navigate('home', '#projects')}
        />
      ) : route.page === 'art-design' ? (
        <ArtDesignPage
          onBackHome={() => navigate('home', '#art-design')}
        />
      ) : route.page === 'exploration' ? (
        <ExplorationPage
          onBackHome={() => navigate('home', '#exploration')}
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
          <Projects onOpenAllProjects={() => navigate('projects')} />
          <ArtDesign onOpenArtPage={() => navigate('art-design')} />
          <ExperiencePreview
            onOpenExperience={(id) => navigate('experience', '#experience', id || null)}
          />
          <Exploration onOpenLibrary={() => navigate('exploration')} />
          <Contact />
        </main>
      )}

      <Footer onNavigate={navigate} />
    </div>
  )
}

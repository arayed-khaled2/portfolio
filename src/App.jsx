import { useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Hero from './components/Hero'
import Stage from './components/Stage'
import Projects from './components/Projects'
import Tools from './components/Tools'
import Parcours from './components/Parcours'
import Contact from './components/Contact'
import CaseStudy from './components/CaseStudy'

const DESCRIPTION = "Étudiant en cybersécurité à Epitech Paris : pentest web, OSINT, détection d'attaques (SIEM) et sécurité des LLM. Stage de 4 à 6 mois dès avril 2027."

// On each navigation: scroll to the #anchor if there is one, otherwise to the top.
function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)))
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash, key])
  return null
}

function Home() {
  return (
    <main>
      <Hero />
      <Stage />
      <Projects />
      <Tools />
      <Parcours />
      <Contact />
    </main>
  )
}

export default function App() {
  return (
    <>
      <Helmet>
        <title>Khaled Arayed | Étudiant en cybersécurité, EPITECH Paris</title>
        <meta name="description" content={DESCRIPTION} />
        <meta name="author" content="Khaled Arayed" />
        <meta property="og:title" content="Khaled Arayed | Étudiant en cybersécurité, EPITECH Paris" />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:type" content="website" />
      </Helmet>
      <ScrollManager />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projets/:id" element={<CaseStudy />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

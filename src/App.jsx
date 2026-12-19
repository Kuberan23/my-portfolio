import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Experience from './components/Experience.jsx'
import Education from './components/Education.jsx'
import Contact from './components/Contact.jsx'
import { useScrollFX, useSectionJoin, useSpotlight } from './hooks.js'

function ToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const f = () => setShow(scrollY > 700)
    f(); addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])
  return <a href="#top" className={`to-top ${show ? 'show' : ''}`} aria-label="Back to top">↑</a>
}

export default function App() {
  useScrollFX()
  useSectionJoin()
  useSpotlight()
  return (
    <>
      <div className="progress" aria-hidden="true" />
      <Navbar />
      <main><Hero /><About /><Skills /><Experience /><Education /><Contact /></main>
      <ToTop />
    </>
  )
}

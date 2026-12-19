import { useEffect, useState } from 'react'
import { nav, profile } from '../data/content.js'
import ThemeToggle from './ThemeToggle.jsx'
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [hidden, setHidden] = useState(false)
  useEffect(() => {
    let last = scrollY
    const onScroll = () => {
      const y = scrollY
      setScrolled(y > 20)
      if (Math.abs(y - last) > 6) { setHidden(y > last && y > 120); last = y }
      let cur = ''
      nav.forEach(n => { const el = document.getElementById(n.toLowerCase()); if (el && el.getBoundingClientRect().top < 140) cur = n })
      setActive(cur)
    }
    onScroll(); addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const esc = e => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', esc)
    return () => { document.body.style.overflow = ''; removeEventListener('keydown', esc) }
  }, [open])
  return (
    <header className={`nav ${scrolled || open ? 'scrolled' : ''} ${hidden && !open ? 'hide' : ''}`}>
      <div className="container nav-inner">
        <a href="#top" className="logo" onClick={() => setOpen(false)} aria-label="Kuberan – home">
          <span className="logo-mark" aria-hidden="true"><svg viewBox="0 0 32 32"><circle cx="6.5" cy="6.5" r="1.4" fill="#ff5f57" /><circle cx="11" cy="6.5" r="1.4" fill="#febc2e" /><circle cx="15.5" cy="6.5" r="1.4" fill="#28c840" /><path d="M7 15l5 4-5 4" fill="none" stroke="#7fdbca" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /><path className="cur" d="M15 24h8" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" /></svg></span>
          <span className="logo-text"><strong><i>~/</i>kuberan<em>_</em></strong></span>
        </a>
        <nav className={open ? 'open' : ''} aria-label="Primary">
          {nav.map(n => <a key={n} href={`#${n.toLowerCase()}`} className={active === n ? 'active' : ''} onClick={() => setOpen(false)}>{n}</a>)}
          <a className="btn btn-sm" href={profile.cv} download onClick={() => setOpen(false)}>Download CV</a>
        </nav>
        <div className="nav-actions">
          <ThemeToggle />
          <button className={`burger ${open ? 'x' : ''}`} aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /><span /></button>
        </div>
      </div>
    </header>
  )
}

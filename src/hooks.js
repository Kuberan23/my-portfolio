import { useEffect, useRef, useState } from 'react'

export const prefersReduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

/** Writes scroll position/progress to CSS variables on <html> (one rAF-throttled listener). */
export function useScrollFX() {
  useEffect(() => {
    const root = document.documentElement
    let ticking = false
    const update = () => {
      const max = Math.max(1, root.scrollHeight - innerHeight)
      root.style.setProperty('--sy', String(scrollY))
      root.style.setProperty('--sp', String(Math.min(1, scrollY / max)))
      ticking = false
    }
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update) } }
    update()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll) }
  }, [])
}

/** Sets --p (0..1) on the element as it scrolls through the viewport. */
export function useElementProgress(ref) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let ticking = false
    const update = () => {
      const r = el.getBoundingClientRect()
      const start = innerHeight * 0.75
      const p = Math.min(1, Math.max(0, (start - r.top) / (r.height + innerHeight * 0.2)))
      el.style.setProperty('--p', p.toFixed(3))
      ticking = false
    }
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update) } }
    update()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll) }
  }, [ref])
}

export function useInView(threshold = 0.2) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return setSeen(true)
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, seen]
}

/** Typewriter that cycles through `words`. */
export function useTyped(words, { type = 70, erase = 35, hold = 1600 } = {}) {
  const [text, setText] = useState(words[0])
  useEffect(() => {
    if (prefersReduced()) return
    let i = 0, n = 0, dir = 1, t
    setText('')
    const tick = () => {
      const w = words[i]
      n += dir
      setText(w.slice(0, n))
      if (dir === 1 && n === w.length) { dir = -1; t = setTimeout(tick, hold); return }
      if (dir === -1 && n === 0) { dir = 1; i = (i + 1) % words.length }
      t = setTimeout(tick, dir === 1 ? type : erase)
    }
    t = setTimeout(tick, 500)
    return () => clearTimeout(t)
  }, [words, type, erase, hold])
  return text
}

/** Sets --e (0..1) on every .section as it scrolls into view, so sections "slide up and join". */
export function useSectionJoin() {
  useEffect(() => {
    const els = [...document.querySelectorAll('.section')]
    let ticking = false
    const update = () => {
      const vh = innerHeight
      els.forEach(el => {
        const top = el.getBoundingClientRect().top
        const e = Math.min(1, Math.max(0, (vh - top) / (vh * 0.55)))
        el.style.setProperty('--e', e.toFixed(3))
      })
      ticking = false
    }
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update) } }
    update()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll) }
  }, [])
}

/** Cursor-following spotlight on cards (sets --mx/--my). */
export function useSpotlight() {
  useEffect(() => {
    const move = e => {
      const c = e.target.closest?.('.card')
      if (!c) return
      const r = c.getBoundingClientRect()
      c.style.setProperty('--mx', `${e.clientX - r.left}px`)
      c.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    addEventListener('pointermove', move, { passive: true })
    return () => removeEventListener('pointermove', move)
  }, [])
}

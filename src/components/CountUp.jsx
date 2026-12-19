import { useEffect, useState } from 'react'
import { useInView, prefersReduced } from '../hooks.js'
export default function CountUp({ from = 0, to, suffix = '', duration = 1400 }) {
  const [ref, seen] = useInView(0.4)
  const [v, setV] = useState(prefersReduced() ? to : from)
  useEffect(() => {
    if (!seen || prefersReduced()) return setV(to)
    let raf, t0
    const step = t => {
      t0 ??= t
      const k = Math.min(1, (t - t0) / duration)
      setV(Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3))))
      if (k < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [seen, from, to, duration])
  return <span ref={ref}>{v}{suffix}</span>
}

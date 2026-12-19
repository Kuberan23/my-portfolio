import { useInView } from '../hooks.js'
/** from: up | down | left | right | zoom */
export default function Reveal({ children, delay = 0, from = 'up', as: Tag = 'div', className = '', style }) {
  const [ref, seen] = useInView(0.12)
  return <Tag ref={ref} data-from={from} className={`reveal ${seen ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms`, ...style }}>{children}</Tag>
}

import { useRef } from 'react'
import { experience } from '../data/content.js'
import { useElementProgress } from '../hooks.js'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
export default function Experience() {
  const ref = useRef(null)
  useElementProgress(ref)
  return (
    <Section id="experience" eyebrow="experience" title="Where I've worked">
      <div className="timeline" ref={ref}>
        <span className="t-line"><span className="t-fill" /></span>
        {experience.map((e, i) => (
          <Reveal key={e.title} delay={i * 90} from="right" className="t-item">
            <span className="dot" />
            <div className="card">
              <div className="t-head"><div><h3>{e.title}</h3><p className="company">{e.company}</p></div><span className="period">{e.period}</span></div>
              <ul>{e.points.map(p => <li key={p}>{p}</li>)}</ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

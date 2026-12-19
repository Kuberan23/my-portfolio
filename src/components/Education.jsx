import { education } from '../data/content.js'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
export default function Education() {
  return (
    <Section id="education" eyebrow="education" title="Academic background">
      <div className="edu-grid">
        {[...education].reverse().map((e, i) => (
          <Reveal key={e.title} delay={i * 100} from="zoom" className="card edu">
            <span className="period">{e.period}</span>
            <h3>{e.title}</h3><p>{e.place}</p>{e.note && <small>{e.note}</small>}
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

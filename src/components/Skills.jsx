import { skills, softSkills } from '../data/content.js'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
export default function Skills() {
  return (
    <Section id="skills" eyebrow="skills" title="Technologies I work with">
      <div className="skill-grid">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={(i % 3) * 90} from={i % 3 === 0 ? 'left' : i % 3 === 2 ? 'right' : 'up'} className="card skill-card">
            <h4>{g.group}</h4>
            <div className="tags">{g.items.map((t, j) => <span key={t} className="tag" style={{ '--i': j }}>{t}</span>)}</div>
          </Reveal>
        ))}
      </div>
      <Reveal className="soft"><h4>Soft skills</h4><div className="tags">{softSkills.map((t, j) => <span key={t} className="tag soft-tag" style={{ '--i': j }}>{t}</span>)}</div></Reveal>
    </Section>
  )
}

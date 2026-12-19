import { profile } from '../data/content.js'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
const L = ({ n, children }) => <div className="ln"><span className="n">{n}</span><span>{children}</span></div>
const s = v => <span className="cs">"{v}"</span>
const k = v => <span className="ck">{v}</span>
export default function About() {
  return (
    <Section id="about" eyebrow="about" title="Developer focused on clean, reliable work">
      <div className="about">
        <div className="about-text">{profile.about.map((p, i) => <Reveal key={p} delay={i * 90} from="left"><p>{p}</p></Reveal>)}</div>
        <Reveal delay={120} from="right" className="code-win">
          <div className="win-bar"><i /><i /><i /><span>profile.js</span></div>
          <pre className="code" aria-label="Profile summary as code">
            <L n={1}><span className="cm">const</span> <span className="cv">kuberan</span> = {'{'}</L>
            <L n={2}>&nbsp;&nbsp;{k('role')}: {s('Software Developer')},</L>
            <L n={3}>&nbsp;&nbsp;{k('company')}: {s('Digit Web Lanka')},</L>
            <L n={4}>&nbsp;&nbsp;{k('location')}: {s('Vaddukoddai, Sri Lanka')},</L>
            <L n={5}>&nbsp;&nbsp;{k('stack')}: [{s('Python')}, {s('React')}, {s('PostgreSQL')}],</L>
            <L n={6}>&nbsp;&nbsp;{k('focus')}: [</L>
            <L n={7}>&nbsp;&nbsp;&nbsp;&nbsp;{s('AI automation')}, {s('API integration')},</L>
            <L n={8}>&nbsp;&nbsp;&nbsp;&nbsp;{s('dynamic websites')}, {s('database integration')},</L>
            <L n={9}>&nbsp;&nbsp;],</L>
            <L n={10}>&nbsp;&nbsp;{k('education')}: {s('BSc Software Engineering')},</L>
            <L n={11}>&nbsp;&nbsp;{k('languages')}: [{s('Tamil')}, {s('English')}],</L>
            <L n={12}>&nbsp;&nbsp;{k('openToWork')}: <span className="cb">true</span>,</L>
            <L n={13}>{'}'};</L>
          </pre>
        </Reveal>
      </div>
    </Section>
  )
}

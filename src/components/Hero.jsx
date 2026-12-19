import { profile, stats, roles } from '../data/content.js'
import { useTyped } from '../hooks.js'
import Reveal from './Reveal.jsx'
import CountUp from './CountUp.jsx'
const symbols = ['{ }', '</>', '( )', '=>', '[ ]', '&&', ';', '#', '//']
export default function Hero() {
  const typed = useTyped(roles)
  return (
    <section id="top" className="hero">
      <div className="glow g1" /><div className="glow g2" /><div className="glow g3" /><div className="grid-bg" />
      <div className="symbols" aria-hidden="true">{symbols.map((s, i) => <span key={s} style={{ '--i': i }}>{s}</span>)}</div>
      <div className="container hero-inner">
        <div className="hero-text">
          <Reveal><span className="pill"><b /> Open to opportunities</span></Reveal>
          <Reveal delay={80}><p className="hello mono">&gt; hello_world<em>()</em></p></Reveal>
          <Reveal delay={140}><h1>Hi, I'm <span className="grad">{profile.name}</span></h1></Reveal>
          <Reveal delay={200}><h3 className="mono" aria-label={profile.role}><span className="prompt">$</span> {typed}<em>▌</em></h3></Reveal>
          <Reveal delay={260}><p className="lead">{profile.tagline}</p></Reveal>
          <Reveal delay={320} className="cta">
            <a className="btn" href="#experience">View experience</a>
            <a className="btn btn-ghost" href={profile.cv} download>Download CV</a>
            <a className="btn btn-ghost" href="#contact">Contact me</a>
          </Reveal>
        </div>
        <Reveal delay={150} from="zoom" className="hero-photo">
          <div className="ring"><img src="/profile.png" alt={profile.name} width="400" height="400" fetchpriority="high" /></div>
          <div className="chip c1">AI Automation</div><div className="chip c2">Python</div><div className="chip c3">React</div><div className="chip c4">API Integration</div>
        </Reveal>
      </div>
      <div className="container stats">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 80} className="stat">
            <strong><CountUp from={s.from} to={s.to} suffix={s.suffix} /></strong><span>{s.label}</span>
          </Reveal>
        ))}
      </div>
      <a className="scroll-cue" href="#about" aria-label="Scroll down"><span /></a>
    </section>
  )
}

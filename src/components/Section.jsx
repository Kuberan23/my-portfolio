import Reveal from './Reveal.jsx'
export default function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <Reveal className="section-head" from="left">
          <span className="eyebrow"><i>//</i> {eyebrow}</span>
          <h2>{title}<span className="sweep" /></h2>
        </Reveal>
        {children}
      </div>
    </section>
  )
}

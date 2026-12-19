import { useState } from 'react'
import { profile } from '../data/content.js'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'

const ico = p => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{p}</svg>
const icons = {
  mail: ico(<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>),
  phone: ico(<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />),
  link: ico(<><path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1" /></>),
  pin: ico(<><path d="M12 22s7-6.5 7-12a7 7 0 10-14 0c0 5.5 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></>),
  copy: ico(<><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 012-2h9" /></>),
  check: ico(<path d="M5 13l4 4L19 7" />),
  send: ico(<path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />),
}

function CopyBtn({ text }) {
  const [done, setDone] = useState(false)
  const copy = async e => {
    e.preventDefault(); e.stopPropagation()
    try { await navigator.clipboard.writeText(text) } catch {}
    setDone(true); setTimeout(() => setDone(false), 1600)
  }
  return <button type="button" className={`copy ${done ? 'done' : ''}`} onClick={copy} aria-label={`Copy ${text}`}>{done ? icons.check : icons.copy}<span>{done ? 'Copied' : 'Copy'}</span></button>
}

export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', message: '' })
  const set = k => e => setF({ ...f, [k]: e.target.value })
  const submit = e => {
    e.preventDefault()
    const subject = `Portfolio enquiry from ${f.name || 'a visitor'}`
    const body = `${f.message}\n\n— ${f.name}${f.email ? ` (${f.email})` : ''}`
    location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }
  const rows = [
    { k: 'Email', v: profile.email, h: `mailto:${profile.email}`, i: icons.mail, copy: true },
    { k: 'Phone', v: profile.phone, h: `tel:${profile.phone.replace(/\s/g, '')}`, i: icons.phone, copy: true },
    { k: 'LinkedIn', v: 'vijayakumar-kuberan', h: profile.linkedin, i: icons.link },
    { k: 'Location', v: profile.location, i: icons.pin },
  ]
  return (
    <Section id="contact" eyebrow="contact" title="Let's work together">
      <div className="contact-wrap">
        <div className="contact-left">
          <Reveal from="left" className="avail"><span className="pill"><b /> Available for new roles &amp; freelance work</span></Reveal>
          <Reveal from="left" delay={80}><h3 className="c-title">Have a project, role or idea in mind?</h3></Reveal>
          <Reveal from="left" delay={140}><p className="c-text">I build AI-driven automation, dynamic websites and database &amp; API integrations. Send a message and I'll reply as soon as I can.</p></Reveal>
          <div className="c-list">
            {rows.map((r, i) => (
              <Reveal key={r.k} from="left" delay={200 + i * 70} className="card c-row">
                <span className="c-ico">{r.i}</span>
                <div className="c-body"><small>{r.k}</small>
                  {r.h ? <a href={r.h} target={r.h.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{r.v}</a> : <span>{r.v}</span>}
                </div>
                {r.copy && <CopyBtn text={r.v} />}
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal from="right" delay={120} className="code-win form-win">
          <div className="win-bar"><i /><i /><i /><span>send_message.sh</span></div>
          <form className="c-form" onSubmit={submit}>
            <label><span className="fl">name</span><input required value={f.name} onChange={set('name')} placeholder="Your name" autoComplete="name" /></label>
            <label><span className="fl">email</span><input required type="email" value={f.email} onChange={set('email')} placeholder="you@company.com" autoComplete="email" /></label>
            <label><span className="fl">message</span><textarea required rows="5" value={f.message} onChange={set('message')} placeholder="Tell me about your project or role…" /></label>
            <button className="btn send" type="submit">{icons.send} Send message</button>
            <p className="note">Opens your email app with the message ready to send.</p>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}

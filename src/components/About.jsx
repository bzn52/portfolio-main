import { Reveal } from './motion.jsx'
import { facts } from '../data.js'

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <Reveal>
          <p className="eyebrow">About</p>
        </Reveal>
        <div className="about-grid">
          <Reveal delay={0.05}>
            <h2 className="h2">Backends that are secure by default, interfaces that stay out of the way.</h2>
          </Reveal>
          <div className="about-side">
            <Reveal delay={0.1}>
              <p className="body">
                I&rsquo;m a freelance web developer. I build sites for small businesses and clients, from online stores to
                booking systems. I care about the unglamorous parts: security, clean admin tools, pages that load fast.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <dl className="facts">
                {facts.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

import { Reveal } from "./motion.jsx";
import { facts } from "../data.js";

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <Reveal>
          <p className="eyebrow">About</p>
        </Reveal>
        <div className="about-grid">
          <Reveal delay={0.05}>
            <h2 className="h2">Secure, reliable websites, built with care.</h2>
          </Reveal>
          <div className="about-side">
            <Reveal delay={0.1}>
              <p className="body">
                I&rsquo;m a freelance web developer based in Kathmandu, Nepal. I
                design and build websites and web applications for clients, from
                e-commerce platforms to booking systems and admin tools. My work
                focuses on security, maintainability and a clean, responsive
                experience on every device.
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
  );
}

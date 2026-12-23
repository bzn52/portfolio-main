import { Reveal, Magnetic } from "./motion.jsx";
import { profile } from "../data.js";

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Contact</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="h1-big">
            Have a project <span className="accent">in mind?</span>
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="body contact-copy">
            I&rsquo;m available for freelance work: websites, online stores,
            booking systems and custom admin panels. Send me a message with a
            few details about your project and I&rsquo;ll get back to you.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="cta-row">
            {profile.whatsapp && (
              <Magnetic>
                <a
                  className="btn primary"
                  href={`https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(
                    "Hi Bizen, I found your portfolio and I have a project in mind.",
                  )}`}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  WhatsApp | {profile.whatsappDisplay}{" "}
                  <span aria-hidden="true">↗</span>
                </a>
              </Magnetic>
            )}
            {profile.email && (
              <Magnetic>
                <a className="btn ghost" href={`mailto:${profile.email}`}>
                  Email me
                </a>
              </Magnetic>
            )}
            <Magnetic>
              <a
                className="btn ghost"
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
              >
                GitHub | @{profile.githubHandle}{" "}
                <span aria-hidden="true">↗</span>
              </a>
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

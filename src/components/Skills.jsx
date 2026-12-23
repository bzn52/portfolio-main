import { motion } from "framer-motion";
import { Reveal } from "./motion.jsx";
import { skillGroups } from "../data.js";

const all = skillGroups.flatMap((g) => g.items);

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Skills</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="h2">Technical skills.</h2>
        </Reveal>

        <div className="skill-grid">
          {skillGroups.map((g, i) => (
            <motion.div
              className="skill-card"
              key={g.label}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
            >
              <h3>{g.label}</h3>
              <ul>
                {g.items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((n) => (
            <div className="marquee-set" key={n}>
              {all.map((s) => (
                <span key={s + n}>
                  {s}
                  <i />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

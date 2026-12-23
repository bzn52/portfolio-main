import { motion, useMotionValue, useSpring } from "framer-motion";
import { Reveal } from "./motion.jsx";
import { projects } from "../data.js";

function Card({ p, index }) {
  const rx = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });

  const onMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * 8);
    rx.set(-(py - 0.5) * 8);
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.article
      className="card"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.7,
        delay: (index % 2) * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div className="card-top">
        <span className="card-id">{p.id}</span>
        <span className="card-kind">{p.kind}</span>
      </div>
      <h3>{p.title}</h3>
      <p className="card-desc">{p.desc}</p>
      <ul className="card-points">
        {p.points.map((pt) => (
          <li key={pt}>{pt}</li>
        ))}
      </ul>
      <ul className="tags">
        {p.tags.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      {p.href && (
        <a
          className="card-link"
          href={p.href}
          target="_blank"
          rel="noreferrer noopener"
        >
          {p.hrefLabel || "Visit site"} <span aria-hidden="true">↗</span>
        </a>
      )}
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section className="section" id="work">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Selected work</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="h2">Selected projects.</h2>
        </Reveal>
        <div className="card-grid">
          {projects.map((p, i) => (
            <Card key={p.id} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

import { Fragment } from "react";
import { motion } from "framer-motion";
import { Magnetic } from "./motion.jsx";
import { profile } from "../data.js";

const ease = [0.22, 1, 0.36, 1];

const headline = [
  { text: "Hi,", accent: false },
  { text: "I\u2019m", accent: false },
  { text: "Bizen.", accent: true, br: true },
  { text: "I", accent: false },
  { text: "build", accent: false },
  { text: "websites.", accent: false },
];

const liveSites = ["chinowithlove.vercel.app", "ruchinailstudio.com"];

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-grid" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <motion.p
            className="pill"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease }}
          >
            <span className="dot" aria-hidden="true" /> Freelance web developer
          </motion.p>

          <h1
            className="headline"
            aria-label={"Hi, I\u2019m Zen. I build websites."}
          >
            {headline.map((w, i) => (
              <Fragment key={i}>
                <span className="word-mask" aria-hidden="true">
                  <motion.span
                    className={"word" + (w.accent ? " accent" : "")}
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.9, delay: 0.25 + i * 0.07, ease }}
                  >
                    {w.text}
                  </motion.span>
                </span>
                {w.br && <br />}
              </Fragment>
            ))}
          </h1>

          <motion.p
            className="lede"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.95, ease }}
          >
            Based in {profile.location}. I design and develop websites, online
            stores, booking systems and custom admin panels for small
            businesses.
          </motion.p>

          <motion.div
            className="cta-row"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1, ease }}
          >
            <Magnetic>
              <a className="btn primary" href="#work">
                View my work
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn ghost" href="#contact">
                Get in touch
              </a>
            </Magnetic>
          </motion.div>
        </div>

        <motion.div
          className="code-wrap"
          initial={{ opacity: 0, y: 40, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1, delay: 0.7, ease }}
        >
          <motion.div
            className="code-card"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden="true"
          >
            <div className="code-bar">
              <i />
              <i />
              <i />
              <span>live projects</span>
            </div>
            <ul className="live-list">
              {liveSites.map((s, i) => (
                <motion.li
                  key={s}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 1.3 + i * 0.2 }}
                >
                  <span className="dot" /> {s}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        Scroll
        <motion.span
          aria-hidden="true"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          ↓
        </motion.span>
      </motion.a>
    </section>
  );
}

import { motion } from 'framer-motion'
import { profile } from '../data.js'

const links = [
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Work', '#work'],
  ['Contact', '#contact'],
]

export default function Nav() {
  return (
    <motion.header
      className="nav"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <a href="#top" className="logo" aria-label="Back to top">
        {profile.name.toLowerCase()}<span>.</span>
      </a>
      <nav aria-label="Primary">
        <ul>
          {links.map(([label, href]) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </motion.header>
  )
}

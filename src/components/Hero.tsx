import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'

export function Hero() {
  const reduceMotion = useReducedMotion()
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-grid" aria-hidden="true" />
      <motion.p className="hero-kicker" initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={reduceMotion ? undefined : { opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>AVX GROUP · Engineering Digital Experiences</motion.p>
      <motion.h1 id="hero-title" initial={reduceMotion ? false : { opacity: 0, y: 26 }} animate={reduceMotion ? undefined : { opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}>
        Websites that work<br /><em>for your business.</em>
      </motion.h1>
      <motion.div className="hero-bottom" initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={reduceMotion ? undefined : { opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.2 }}>
        <p>We design and develop custom websites, web apps and Android products for businesses in India and around the world.</p>
        <div className="hero-actions">
          <a className="button button--light" href="#enquire">Start a project <ArrowUpRight aria-hidden="true" size={18} /></a>
          <a className="text-link" href="#work">Explore UpChat <ArrowDown aria-hidden="true" size={17} /></a>
        </div>
      </motion.div>
      <a className="scroll-prompt" href="#services"><span>Scroll to explore</span><ArrowDown aria-hidden="true" size={17} /></a>
    </section>
  )
}

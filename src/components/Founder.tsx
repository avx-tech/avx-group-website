import { ArrowUpRight } from 'lucide-react'
import { Reveal } from './Reveal'
import { emailHref } from '../lib/site'

export function Founder() {
  return (
    <section className="founder" id="about" aria-labelledby="founder-title">
      <div className="page-width founder-grid">
        <Reveal className="founder-art"><div aria-hidden="true"><span>VS</span></div></Reveal>
        <Reveal className="founder-copy" delay={0.08}>
          <p className="eyebrow">The founder</p>
          <h2 id="founder-title">Built with a founder’s <em>attention to detail.</em></h2>
          <p>Vanshit Sharma is the founder of AVX GROUP, a developer and aspiring technology entrepreneur focused on building modern websites, mobile applications and scalable digital solutions for businesses.</p>
          <a className="text-link text-link--dark" href={emailHref('A note for Vanshit')}>Write to Vanshit <ArrowUpRight aria-hidden="true" size={17} /></a>
        </Reveal>
      </div>
    </section>
  )
}

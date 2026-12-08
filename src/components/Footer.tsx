import { ArrowUpRight } from 'lucide-react'
import { contact, emailHref, navigation } from '../lib/site'

export function Footer() {
  return (
    <footer className="footer">
      <div className="page-width"><div className="footer-top"><a className="wordmark" href="#top"><span>AVX</span> GROUP</a><p>Engineering Digital Experiences.</p></div><div className="footer-grid"><div><p className="footer-label">Navigate</p>{navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}</div><div><p className="footer-label">Say hello</p><a href={emailHref()}>{contact.email} <ArrowUpRight aria-hidden="true" size={15} /></a></div><div><p className="footer-label">Where we work</p><p>Based in India.<br />Open to international enquiries.</p></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} AVX GROUP</span><span>Founded by Vanshit Sharma</span><a href="#top">Back to top ↑</a></div></div>
    </footer>
  )
}

import { useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navigation } from '../lib/site'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const close = () => setIsOpen(false)

  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="AVX GROUP home" onClick={close}>
        <span>AVX</span> GROUP
      </a>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
      </nav>
      <a className="header-cta" href="#enquire">
        Start a project <ArrowUpRight aria-hidden="true" size={15} />
      </a>
      <button ref={toggleRef} className="menu-toggle" onClick={() => setIsOpen(!isOpen)} aria-expanded={isOpen} aria-controls="mobile-menu" aria-label={isOpen ? 'Close navigation' : 'Open navigation'}>
        {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      {isOpen && (
        <nav className="mobile-nav" id="mobile-menu" aria-label="Mobile navigation" onKeyDown={(event) => { if (event.key === 'Escape') { close(); toggleRef.current?.focus() } }}>
          {navigation.map((item) => <a key={item.href} href={item.href} onClick={close}>{item.label}</a>)}
          <a href="#enquire" onClick={close}>Start a project <ArrowUpRight aria-hidden="true" size={16} /></a>
        </nav>
      )}
    </header>
  )
}

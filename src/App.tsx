import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Services } from './components/Services'
import { Work } from './components/Work'
import { Process } from './components/Process'
import { Founder } from './components/Founder'
import { Enquiry } from './components/Enquiry'
import { FAQ } from './components/FAQ'
import { Footer } from './components/Footer'

export default function App() {
  return <><a className="skip-link" href="#main-content">Skip to content</a><Header /><main id="main-content"><Hero /><Services /><Work /><Process /><Founder /><FAQ /><Enquiry /></main><Footer /></>
}

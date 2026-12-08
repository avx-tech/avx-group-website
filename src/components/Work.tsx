import { ArrowUpRight } from 'lucide-react'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Work() {
  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="page-width">
        <Reveal><SectionHeading id="work-title" eyebrow="Flagship product" title={<>An independent product,<br /><em>in progress.</em></>} copy="UpChat is AVX GROUP’s Android messaging app. Its development gives us a practical space to explore communication, interface design and mobile engineering." /></Reveal>
        <Reveal className="upchat-showcase">
          <div className="upchat-visual" aria-hidden="true">
            <span className="upchat-orbit upchat-orbit--one" /><span className="upchat-orbit upchat-orbit--two" />
            <div className="upchat-monogram">up<span>.</span></div>
            <span className="upchat-visual-label">Typographic product graphic · not an app screenshot</span>
          </div>
          <div className="upchat-info">
            <div className="upchat-status"><span>Our Product</span><span>In Development</span></div>
            <h3>UpChat</h3>
            <p>An Android messaging application aimed at fast, modern communication with an interface designed to feel clear and personal. It is in active development and has not launched publicly.</p>
            <p className="upchat-tech">Kotlin <span>·</span> Jetpack Compose <span>·</span> Material 3 <span>·</span> Firebase Authentication <span>·</span> Cloud Firestore <span>·</span> Cloudinary <span>·</span> OneSignal</p>
            <a className="text-link" href="#enquire">Discuss a similar project <ArrowUpRight aria-hidden="true" size={17} /></a>
          </div>
        </Reveal>
        <div className="case-study">
          <Reveal><div><p className="eyebrow">The challenge</p><h3>Make everyday messaging feel effortless.</h3><p>The product vision centers on responsive conversations and straightforward navigation without adding friction to everyday communication.</p></div></Reveal>
          <Reveal delay={0.06}><div><p className="eyebrow">Product objective</p><h3>Build a considered Android experience.</h3><p>UpChat aims to combine real-time messaging with a polished Jetpack Compose interface and room to develop privacy-focused capabilities.</p></div></Reveal>
          <Reveal delay={0.12}><div><p className="eyebrow">Development approach</p><h3>Iterate across product and engineering.</h3><p>Previous development has covered authentication, one-to-one chat, search, profiles, image sharing, typing and presence, notifications and themes. Current working status is being reverified.</p></div></Reveal>
        </div>
        <p className="case-study-note">Group messaging, communities, advanced privacy controls, moderation and calling remain in development or on the roadmap. No public download is available.</p>
      </div>
    </section>
  )
}

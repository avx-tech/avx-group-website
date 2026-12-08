import { ArrowUpRight, AppWindow, Brush, Code2, LifeBuoy, MonitorCog, Smartphone } from 'lucide-react'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const services = [
  { number: '01', icon: Code2, title: 'Custom website development', copy: 'Distinctive, responsive websites built around your brand, audience and business goals.' },
  { number: '02', icon: AppWindow, title: 'Web application development', copy: 'Purpose-built browser applications with clear workflows and a solid technical foundation.' },
  { number: '03', icon: Smartphone, title: 'Android app development', copy: 'Mobile experiences shaped for usability, performance and everyday use.' },
  { number: '04', icon: Brush, title: 'UI/UX design', copy: 'Thoughtful interfaces and user journeys that make digital products easier to understand.' },
  { number: '05', icon: MonitorCog, title: 'Redesign & optimization', copy: 'Improve an existing website’s clarity, speed and ability to turn visits into enquiries.' },
  { number: '06', icon: LifeBuoy, title: 'Maintenance & support', copy: 'Ongoing updates and technical care to keep your website dependable.' },
]

export function Services() {
  return (
    <section className="section services" id="services" aria-labelledby="services-title">
      <div className="page-width">
        <Reveal><SectionHeading id="services-title" eyebrow="What we do" title={<>From first idea<br />to lasting impact.</>} copy="Focused digital services to launch, improve and maintain what your business needs online." /></Reveal>
        <div className="service-list">
          {services.map(({ number, icon: Icon, title, copy }, index) => (
            <Reveal key={title} delay={index * 0.06}>
              <article className="service-row">
                <span className="service-number">{number}</span>
                <Icon className="service-icon" strokeWidth={1.5} aria-hidden="true" />
                <div><h3>{title}</h3><p>{copy}</p></div>
                <a href="#enquire" aria-label={`Enquire about ${title}`}><ArrowUpRight aria-hidden="true" size={21} /></a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

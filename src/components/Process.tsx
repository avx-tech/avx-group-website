import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const steps = [
  ['01', 'Find the signal', 'We get clear on the business problem, audience and the smallest meaningful opportunity.'],
  ['02', 'Shape the system', 'We define the experience, test the important decisions and build a visual language with purpose.'],
  ['03', 'Make it real', 'We engineer with care, work in close view and deliver a product your team can confidently grow.'],
]

export function Process() {
  return (
    <section className="section process" id="approach" aria-labelledby="approach-title">
      <div className="page-width">
        <Reveal><SectionHeading id="approach-title" eyebrow="How we work" title={<>A clear path<br />from idea to launch.</>} copy="Direct conversations and deliberate decisions, with your users and business goals in view." /></Reveal>
        <ol className="process-list">
          {steps.map(([number, title, copy], index) => <Reveal key={number} delay={index * 0.08}><li><span>{number}</span><h3>{title}</h3><p>{copy}</p></li></Reveal>)}
        </ol>
      </div>
    </section>
  )
}

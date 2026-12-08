import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const questions = [
  { question: 'Can you work with businesses outside India?', answer: 'Yes. AVX GROUP welcomes enquiries from India, the USA, the UK and other markets. Project scope and communication arrangements are discussed before work begins.' },
  { question: 'Can you improve an existing website?', answer: 'Yes. We can discuss a redesign, performance improvements, ongoing maintenance or a more focused update, depending on what your website needs.' },
  { question: 'What happens after I enquire?', answer: 'Your email draft opens for you to review and send. We can then discuss your goals, requirements, budget and timeline before defining a project scope.' },
  { question: 'Is UpChat available to download?', answer: 'No. UpChat is an independently developed AVX GROUP product in active development and has not launched publicly.' },
]

export function FAQ() {
  return (
    <section className="section faq" id="faq" aria-labelledby="faq-title">
      <div className="page-width faq-grid">
        <Reveal><SectionHeading id="faq-title" eyebrow="Good to know" title={<>Straight answers,<br /><em>before we start.</em></>} /></Reveal>
        <div className="faq-list">{questions.map(({ question, answer }) => <Reveal key={question}><details><summary>{question}</summary><p>{answer}</p></details></Reveal>)}</div>
      </div>
    </section>
  )
}

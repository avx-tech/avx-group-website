import { type FormEvent, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { contact, emailHref } from '../lib/site'
import { enquiryEmailHref } from '../lib/enquiry'

const services = [
  'Website development',
  'Web application development',
  'Android app development',
  'UI/UX design',
  'Website redesign & optimization',
  'Maintenance & support',
]

export function Enquiry() {
  const [draftHref, setDraftHref] = useState<string | null>(null)

  const prepareDraft = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setDraftHref(enquiryEmailHref({
      name: String(form.get('name') || ''),
      email: String(form.get('email') || ''),
      company: String(form.get('company') || ''),
      service: String(form.get('service') || ''),
      budget: String(form.get('budget') || ''),
      description: String(form.get('description') || ''),
    }))
  }

  return (
    <section className="enquiry" id="enquire" aria-labelledby="enquiry-title">
      <div className="page-width enquiry-grid">
        <div className="enquiry-introduction">
          <p className="eyebrow">Start a conversation</p>
          <h2 id="enquiry-title">Tell us what<br /><em>you’re building.</em></h2>
          <p className="enquiry-intro">Share your goals, scope and budget. We can then discuss a practical next step for your project.</p>
          <a className="text-link" href={emailHref()}>Email {contact.email} <ArrowUpRight aria-hidden="true" size={17} /></a>
        </div>
        <form className="enquiry-form" onSubmit={prepareDraft} onChange={() => setDraftHref(null)}>
          <div className="form-pair">
            <label htmlFor="enquiry-name">Name<input id="enquiry-name" name="name" type="text" autoComplete="name" required minLength={2} placeholder="Your name" /></label>
            <label htmlFor="enquiry-email">Email<input id="enquiry-email" name="email" type="email" autoComplete="email" required placeholder="you@company.com" /></label>
          </div>
          <label htmlFor="enquiry-company">Business or company <span>(optional)</span><input id="enquiry-company" name="company" type="text" autoComplete="organization" placeholder="Your business name" /></label>
          <div className="form-pair">
            <label htmlFor="enquiry-service">Required service<select id="enquiry-service" name="service" required defaultValue=""><option value="" disabled>Select a service</option>{services.map(service => <option key={service}>{service}</option>)}</select></label>
            <label htmlFor="enquiry-budget">Estimated budget<input id="enquiry-budget" name="budget" type="text" required maxLength={100} placeholder="Range + currency, or not sure yet" /></label>
          </div>
          <label htmlFor="enquiry-description">Project description<textarea id="enquiry-description" name="description" required minLength={20} rows={4} placeholder="What are you building, for whom, and when do you hope to launch?" /></label>
          <button className="button button--light" type="submit">Prepare enquiry <ArrowUpRight aria-hidden="true" size={18} /></button>
          <p className="form-hint">We’ll prepare an email draft. You review and send it from your email app; this site does not store your details.</p>
          {draftHref && <div className="draft-ready" role="status"><p>Your draft is ready. Open it in your email app, review the details, then press Send.</p><a className="button button--light" href={draftHref}>Open email draft <ArrowUpRight aria-hidden="true" size={18} /></a><p>If your email app is unavailable, write directly to <a href={emailHref()}>{contact.email}</a>.</p></div>}
        </form>
      </div>
    </section>
  )
}

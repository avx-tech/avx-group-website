import { emailHref } from './site'

export type Enquiry = {
  name: string
  email: string
  company: string
  service: string
  budget: string
  description: string
}

export function enquiryEmailHref(enquiry: Enquiry) {
  const body = [
    `Name: ${enquiry.name.trim()}`,
    `Reply email: ${enquiry.email.trim()}`,
    `Business: ${enquiry.company.trim() || 'Not provided'}`,
    `Service: ${enquiry.service}`,
    `Estimated budget: ${enquiry.budget.trim()}`,
    '',
    'Project description:',
    enquiry.description.trim(),
  ].join('\n')

  return `${emailHref(`Project enquiry — ${enquiry.service}`)}&body=${encodeURIComponent(body)}`
}

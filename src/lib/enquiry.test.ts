import { describe, expect, it } from 'vitest'
import { enquiryEmailHref } from './enquiry'

describe('enquiryEmailHref', () => {
  it('includes reply details, budget and project description in an encoded draft', () => {
    const href = enquiryEmailHref({
      name: 'Alex', email: 'alex@example.com', company: 'Example Co',
      service: 'Website development', budget: '$5,000–10,000',
      description: 'New site & design system',
    })

    const url = new URL(href)
    expect(url.pathname).toBe('avxgroup1234@gmail.com')
    expect(url.searchParams.get('subject')).toBe('Project enquiry — Website development')
    expect(url.searchParams.get('body')).toContain('Reply email: alex@example.com')
    expect(url.searchParams.get('body')).toContain('Estimated budget: $5,000–10,000')
    expect(url.searchParams.get('body')).toContain('New site & design system')
  })
})

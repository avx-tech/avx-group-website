import { describe, expect, it } from 'vitest'
import { emailHref } from './site'

describe('contact link builders', () => {
  it('creates an encoded email enquiry link', () => {
    expect(emailHref('Website & app')).toContain('subject=Website%20%26%20app')
  })

  it('uses the real business email', () => {
    expect(emailHref()).toBe('mailto:avxgroup1234@gmail.com?subject=Project%20enquiry')
  })
})

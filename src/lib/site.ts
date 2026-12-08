export const contact = {
  email: 'avxgroup1234@gmail.com',
} as const

export const emailHref = (subject = 'Project enquiry') =>
  `mailto:${contact.email}?subject=${encodeURIComponent(subject)}`

export const navigation = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Approach', href: '#approach' },
  { label: 'About', href: '#about' },
] as const

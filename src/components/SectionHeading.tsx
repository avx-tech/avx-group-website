import type { ReactNode } from 'react'

type SectionHeadingProps = {
  eyebrow: string
  title: ReactNode
  copy?: string
  inverted?: boolean
  id?: string
}

export function SectionHeading({ eyebrow, title, copy, inverted = false, id }: SectionHeadingProps) {
  return (
    <div className={`section-heading ${inverted ? 'section-heading--inverted' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <div>
        <h2 id={id}>{title}</h2>
        {copy && <p className="section-copy">{copy}</p>}
      </div>
    </div>
  )
}

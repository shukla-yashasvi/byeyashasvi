import type { ReactNode } from 'react'

type ExternalLinkProps = {
  href: string
  /* What the link belongs to, so that repeated labels stay distinct. */
  context: string
  children: ReactNode
}

function ExternalLink({ href, context, children }: ExternalLinkProps) {
  return (
    <a
      className="external-link annotation"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <span className="visually-hidden">
        {' '}
        for {context} (opens in a new tab)
      </span>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
        <path d="M5 19L19 5M7 5h12v12" strokeWidth="2.5" />
      </svg>
    </a>
  )
}

export default ExternalLink

import { contact } from '../data/contact.ts'
import '../styles/contact.css'
import ExternalLink from './ExternalLink.tsx'
import SectionBar from './SectionBar.tsx'

function Contact() {
  return (
    <section
      id="contact"
      tabIndex={-1}
      className="contact"
      data-surface="orange"
      aria-labelledby="contact-heading"
    >
      <SectionBar label="07 / Contact" annotation="End of transmission." />
      <h2 id="contact-heading" className="contact__heading">
        Let’s build something worth building.
      </h2>

      <dl className="contact__details">
        <div>
          <dt className="annotation">Location</dt>
          <dd>{contact.location}</dd>
        </div>
        <div>
          <dt className="annotation">Email</dt>
          <dd>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </dd>
        </div>
        {contact.profiles.length > 0 && (
          <div>
            <dt className="annotation">Elsewhere</dt>
            {contact.profiles.map(({ label, url }) => (
              <dd key={label}>
                <ExternalLink href={url} context="Yashasvi Shukla">
                  {label}
                </ExternalLink>
              </dd>
            ))}
          </div>
        )}
        {contact.resume && (
          <div>
            <dt className="annotation">Résumé</dt>
            <dd>
              <a href={contact.resume} download>
                Download résumé (PDF)
              </a>
            </dd>
          </div>
        )}
      </dl>
    </section>
  )
}

export default Contact

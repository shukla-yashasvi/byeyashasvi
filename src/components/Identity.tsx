import type { CSSProperties } from 'react'
import portrait from '../assets/portrait.txt?raw'
import '../styles/identity.css'
import SectionBar from './SectionBar.tsx'

/* Provisional personal copy. */
const HEADING = 'More than the sum of my code.'
const INTRO =
  'I’m Yashasvi. An engineer driven by curiosity, interested in building useful things and understanding how the world works.'
const INTERESTS = [
  'Software engineering',
  'Artificial intelligence',
  'Mathematics & computation',
  'Entrepreneurship',
]
const PORTRAIT_ALT =
  'ASCII portrait of Yashasvi facing the camera, with curly dark hair, glasses, a moustache, a short beard and a striped collared shirt.'

/* Every line of the artwork is the same width. CSS sizes the type from it. */
const COLUMNS = portrait.indexOf('\n')

function Identity() {
  return (
    <section
      id="about"
      tabIndex={-1}
      className="identity"
      data-surface="carbon"
      aria-labelledby="about-heading"
    >
      <SectionBar label="01 / The human" annotation="Work in progress_" />

      <div className="identity__body">
        <figure className="identity__figure">
          <div className="identity__frame">
            <pre
              className="identity__portrait"
              style={{ '--columns': COLUMNS } as CSSProperties}
              role="img"
              aria-label={PORTRAIT_ALT}
            >
              {portrait}
            </pre>
          </div>
          <figcaption className="annotation">Fig. 01 / Human encoded</figcaption>
        </figure>

        <div className="identity__text">
          <h2 id="about-heading" className="identity__heading">
            {HEADING}
          </h2>
          <p className="identity__intro">{INTRO}</p>
          <ul className="identity__interests annotation" aria-label="Areas of interest">
            {INTERESTS.map((interest) => (
              <li key={interest}>{interest}</li>
            ))}
          </ul>
        </div>
      </div>

      <p className="identity__closing annotation">Always becoming.</p>
    </section>
  )
}

export default Identity

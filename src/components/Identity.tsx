import '../styles/identity.css'
import AsciiPortrait from './AsciiPortrait.tsx'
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
  'ASCII portrait of Yashasvi standing, shown full length with the face in profile: curly dark hair, a beard, a striped shirt with rolled sleeves, dark trousers and shoes. One arm hangs at the side and the other reaches forward.'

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
          <AsciiPortrait label={PORTRAIT_ALT} />
          <figcaption className="annotation">
            <span>Fig. 01 / Human encoded</span>
            <span className="identity__hint">Move cursor to interact</span>
          </figcaption>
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

import { papers, publicationVenue } from '../data/professional.ts'
import '../styles/professional.css'
import SectionBar from './SectionBar.tsx'

function Research() {
  return (
    <section
      id="research"
      tabIndex={-1}
      className="professional"
      aria-labelledby="research-heading"
    >
      <SectionBar label="04 / Research" annotation="Beyond implementation." />
      <h2 id="research-heading" className="professional__heading">
        Research.
      </h2>

      <ol className="rows">
        {papers.map((title, index) => (
          <li key={title} className="split-row">
            <p className="annotation">
              Paper {String(index + 1).padStart(3, '0')}
            </p>
            <h3 className="split-row__title">{title}</h3>
          </li>
        ))}
      </ol>
      <p className="professional__note professional__text">{publicationVenue}</p>
    </section>
  )
}

export default Research

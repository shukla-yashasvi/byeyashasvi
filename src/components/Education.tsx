import { degrees } from '../data/professional.ts'
import '../styles/professional.css'

function Education() {
  return (
    <section
      id="education"
      tabIndex={-1}
      className="professional education"
      aria-labelledby="education-heading"
    >
      <h2 id="education-heading" className="education__heading annotation">
        Education
      </h2>
      <ul className="education__list">
        {degrees.map((entry) => (
          <li key={entry.degree}>
            <p className="annotation">{entry.years}</p>
            <h3 className="education__degree">{entry.degree}</h3>
            <p className="accent">{entry.institution}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Education

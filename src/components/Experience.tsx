import { roles } from '../data/professional.ts'
import '../styles/professional.css'
import SectionBar from './SectionBar.tsx'

function Experience() {
  return (
    <section
      id="experience"
      tabIndex={-1}
      className="professional"
      aria-labelledby="experience-heading"
    >
      <SectionBar label="03 / Experience" />
      <h2 id="experience-heading" className="professional__heading">
        Experience.
      </h2>

      <ol className="rows">
        {roles.map((role) => (
          <li key={role.company} className="split-row">
            <div className="annotation">
              <p>{role.period}</p>
              <p>{role.location}</p>
            </div>
            <div>
              <h3 className="split-row__title">{role.company}</h3>
              <p className="accent">{role.title}</p>
              <p className="professional__text">{role.summary}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Experience

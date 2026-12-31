import { projects } from '../data/professional.ts'
import '../styles/professional.css'
import ExternalLink from './ExternalLink.tsx'
import SectionBar from './SectionBar.tsx'

function Work() {
  return (
    <section
      id="work"
      tabIndex={-1}
      className="professional"
      aria-labelledby="work-heading"
    >
      <SectionBar label="02 / Selected work" annotation="Ideas into systems." />
      <h2 id="work-heading" className="professional__heading">
        Things I build.
      </h2>

      <ol className="rows">
        {projects.map((project, index) => (
          <li key={project.name} className="project">
            <p
              className="project__number annotation"
              data-surface="orange"
              aria-hidden="true"
            >
              {String(index + 1).padStart(2, '0')}
            </p>
            <div className="project__title">
              <h3 className="project__name">{project.name}</h3>
              <p className="accent">{project.subtitle}</p>
            </div>
            <div className="project__detail">
              <p className="professional__text">{project.description}</p>
              <ul className="project__stack annotation" aria-label="Technologies">
                {project.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
              <p className="project__links">
                <ExternalLink href={project.liveUrl} context={project.name}>
                  Live demo
                </ExternalLink>
                <ExternalLink href={project.repositoryUrl} context={project.name}>
                  GitHub
                </ExternalLink>
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Work

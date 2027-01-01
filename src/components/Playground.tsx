import { shelves } from '../data/playground.ts'
import '../styles/professional.css'
import ExternalLink from './ExternalLink.tsx'
import SectionBar from './SectionBar.tsx'

function Playground() {
  return (
    <section
      id="playground"
      tabIndex={-1}
      className="professional playground"
      aria-labelledby="playground-heading"
    >
      <SectionBar label="06 / Playground" annotation="Trials and experiments." />
      <h2 id="playground-heading" className="professional__heading">
        Playground.
      </h2>
      <p className="playground__intro professional__text">
        The rest of my projects: things I tried, tinkered with and learned from.
      </p>

      {shelves.map((shelf) => (
        <div key={shelf.title} className="playground__shelf">
          <h3 className="playground__title annotation">{shelf.title}</h3>
          <ul className="rows">
            {shelf.experiments.map((experiment) => (
              <li key={experiment.name} className="split-row">
                <h4 className="split-row__title">{experiment.name}</h4>
                <div>
                  <p className="professional__text">{experiment.description}</p>
                  <ul
                    className="project__stack annotation"
                    aria-label="Technologies"
                  >
                    {experiment.technologies.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                  <p className="playground__links">
                    {experiment.liveUrl && (
                      <ExternalLink href={experiment.liveUrl} context={experiment.name}>
                        Live demo
                      </ExternalLink>
                    )}
                    <ExternalLink
                      href={experiment.repositoryUrl}
                      context={experiment.name}
                    >
                      GitHub
                    </ExternalLink>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}

export default Playground

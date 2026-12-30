// Temporary M1 reference page. Delete this folder when the landing page (M2) starts.
import './playground.css'

const fonts = [
  { name: 'Anton', role: 'Display headings', className: 'sample-display' },
  { name: 'Instrument Serif', role: 'Editorial statements', className: 'sample-editorial' },
  { name: 'Space Grotesk', role: 'Body text and navigation', className: 'sample-body' },
  { name: 'IBM Plex Mono', role: 'Technical annotations and terminals', className: 'sample-mono' },
]

const colours = [
  { name: 'Paper', token: '--color-paper', hex: '#E8E5DC', surface: 'paper', note: 'Carbon text 15.0:1' },
  { name: 'Carbon', token: '--color-carbon', hex: '#111110', surface: 'carbon', note: 'Paper text 15.0:1' },
  { name: 'Signal orange', token: '--color-signal-orange', hex: '#FF531C', surface: 'orange', note: 'Carbon text 5.9:1. Paper text fails.' },
  { name: 'Acid green', token: '--color-acid-green', hex: '#C1F85A', surface: 'acid', note: 'Carbon text 15.2:1. Never on paper.' },
]

const typeSteps = ['2xl', 'xl', 'lg', 'md', 'sm', 'xs']

const spaceSteps = [1, 2, 3, 4, 6, 8, 12, 16, 24]

function Playground() {
  return (
    <main className="playground">
      <header>
        <p className="annotation">M1 / Visual foundation / Temporary page</p>
        <h1 className="sample-title">Foundation</h1>
      </header>

      <section aria-labelledby="fonts-heading">
        <h2 id="fonts-heading">Typefaces</h2>
        <ul className="rows">
          {fonts.map((font) => (
            <li key={font.name}>
              <p className="annotation">
                {font.name}: {font.role}
              </p>
              <p className={font.className}>Sphinx of black quartz, judge my vow. 0123456789</p>
            </li>
          ))}
          <li>
            <p className="annotation">Space Grotesk 500: navigation</p>
            <p className="sample-nav">
              <a href="#fonts-heading">Typefaces</a>
              <a href="#colour-heading">Colour</a>
              <a href="#type-heading">Hierarchy</a>
              <a href="#space-heading">Spacing</a>
            </p>
          </li>
        </ul>
      </section>

      <section aria-labelledby="colour-heading">
        <h2 id="colour-heading">Colour</h2>
        <ul className="swatches">
          {colours.map((colour) => (
            <li key={colour.token} data-surface={colour.surface}>
              <strong>{colour.name}</strong>
              <code>{colour.hex}</code>
              <code>{colour.token}</code>
              <span>{colour.note}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="type-heading">
        <h2 id="type-heading">Hierarchy</h2>
        <ul className="rows">
          <li>
            <p className="annotation">--text-display</p>
            <p className="sample-title">Display</p>
          </li>
          {typeSteps.map((step) => (
            <li key={step}>
              <p className="annotation">--text-{step}</p>
              <p style={{ fontSize: `var(--text-${step})` }}>No final version exists.</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="space-heading">
        <h2 id="space-heading">Spacing</h2>
        <ul className="spacing">
          {spaceSteps.map((step) => (
            <li key={step}>
              <code>--space-{step}</code>
              <span className="bar" style={{ width: `var(--space-${step})` }} />
            </li>
          ))}
        </ul>
        <p className="annotation">Page gutter (--gutter) is the left and right margin of this page.</p>
      </section>
    </main>
  )
}

export default Playground

import { useRef } from 'react'
import '../styles/site-index.css'

const DESTINATIONS = [
  { id: 'about', number: '01', name: 'The Human' },
  { id: 'work', number: '02', name: 'Selected Work' },
  { id: 'experience', number: '03', name: 'Experience' },
  { id: 'research', number: '04', name: 'Research' },
  /* Education has no section number on the page. */
  { id: 'education', number: '—', name: 'Education' },
  { id: 'lab', number: '05', name: 'The Lab' },
  { id: 'playground', number: '06', name: 'Playground' },
  { id: 'contact', number: '07', name: 'Contact' },
]

/*
  The index is a native modal dialog, which keeps focus inside, closes on
  Escape and returns focus to the button that opened it.
*/
function SiteIndex() {
  const dialog = useRef<HTMLDialogElement>(null)
  const close = () => dialog.current?.close()

  return (
    <>
      <button
        type="button"
        className="annotation site-index__open"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        Index <span aria-hidden="true">(+)</span>
      </button>

      <dialog
        ref={dialog}
        className="site-index"
        data-surface="carbon"
        aria-label="Index"
      >
        <div className="site-index__bar annotation">
          <p>Index</p>
          <button type="button" onClick={close}>
            Close <span aria-hidden="true">(×)</span>
          </button>
        </div>
        <nav aria-label="Sections">
          <ul>
            {DESTINATIONS.map(({ id, number, name }) => (
              <li key={id}>
                {/* Closing first releases the scroll lock; the link then jumps. */}
                <a href={`#${id}`} onClick={close}>
                  <span className="site-index__number annotation">{number}</span>
                  <span className="site-index__name">{name}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </>
  )
}

export default SiteIndex

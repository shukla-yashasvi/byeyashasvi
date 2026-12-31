import { useEffect, useRef, type CSSProperties } from 'react'
import portrait from '../assets/portrait-full.txt?raw'
import { createField, disturb, drawRow, fade, toLines } from '../identity/disturb.ts'

const LINES = toLines(portrait)
/* Every line is the same width. CSS sizes the type and the frame from these. */
const COLUMNS = LINES[0].length

/* Radius and push of the disturbance, as fractions of the artwork's width. */
const RADIUS = 0.12
const PUSH = 0.05

function AsciiPortrait({ label }: { label: string }) {
  const art = useRef<HTMLPreElement>(null)

  useEffect(() => {
    const element = art.current
    if (!element) return

    const field = createField(LINES)
    const stillness = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let previous = 0

    const paint = (rows: Iterable<number>) => {
      for (const row of rows) {
        const text = element.children[row].firstChild!
        text.nodeValue = `${drawRow(field, row)}\n`
      }
    }

    /* Runs only while something is disturbed. */
    const tick = (now: number) => {
      paint(fade(field, Math.min(now - previous, 50)))
      previous = now
      frame = field.active.size > 0 ? requestAnimationFrame(tick) : 0
    }

    /* Touch is left alone, so that swiping over the figure just scrolls. */
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch' || stillness.matches) return
      const box = element.getBoundingClientRect()
      disturb(
        field,
        event.clientX - box.left,
        event.clientY - box.top,
        box.width * RADIUS,
        box.width * PUSH,
        box.width / COLUMNS,
        box.height / LINES.length,
      )
      if (frame === 0 && field.active.size > 0) {
        previous = performance.now()
        frame = requestAnimationFrame(tick)
      }
    }

    element.addEventListener('pointermove', move)
    return () => {
      element.removeEventListener('pointermove', move)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div
      className="identity__frame"
      style={{ '--columns': COLUMNS, '--rows': LINES.length } as CSSProperties}
    >
      <pre ref={art} className="identity__portrait" role="img" aria-label={label}>
        {LINES.map((line, row) => (
          <span key={row}>{`${line}\n`}</span>
        ))}
      </pre>
    </div>
  )
}

export default AsciiPortrait

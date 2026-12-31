/*
  The pointer disturbance, without any DOM. Each character cell has an "energy"
  from 0 (at rest) to 1. The pointer raises it nearby, time drains it, and a
  cell with energy shows a character pulled from closer to the pointer, so the
  figure appears pushed away. The artwork itself is never changed.
*/

const GLYPHS = '.:;+ixoX%#@'
/* Time for the energy to fall to about a third. */
const FADE_MS = 180
const REST = 0.05

export type Field = {
  lines: readonly string[]
  columns: number
  energy: Float32Array
  /* The furthest push of each cell, in columns and rows. */
  pushX: Float32Array
  pushY: Float32Array
  active: Set<number>
}

/*
  Splits the artwork file into rows. Only the final newline is removed: the
  trailing spaces are cells too, and every row must stay the same width.
*/
export function toLines(art: string): string[] {
  return art.replace(/\n$/, '').split('\n')
}

export function createField(lines: readonly string[]): Field {
  const columns = lines[0].length
  const size = columns * lines.length
  return {
    lines,
    columns,
    energy: new Float32Array(size),
    pushX: new Float32Array(size),
    pushY: new Float32Array(size),
    active: new Set(),
  }
}

/*
  Disturbs the cells within `radius` of the pointer. The pointer position,
  radius, push distance and cell size are all in the same unit (pixels).
*/
export function disturb(
  field: Field,
  x: number,
  y: number,
  radius: number,
  push: number,
  cellWidth: number,
  cellHeight: number,
): void {
  const firstRow = Math.max(0, Math.floor((y - radius) / cellHeight))
  const lastRow = Math.min(field.lines.length - 1, Math.floor((y + radius) / cellHeight))
  const firstColumn = Math.max(0, Math.floor((x - radius) / cellWidth))
  const lastColumn = Math.min(field.columns - 1, Math.floor((x + radius) / cellWidth))

  for (let row = firstRow; row <= lastRow; row++) {
    for (let column = firstColumn; column <= lastColumn; column++) {
      const dx = (column + 0.5) * cellWidth - x
      const dy = (row + 0.5) * cellHeight - y
      const distance = Math.hypot(dx, dy)
      const strength = 1 - distance / radius
      const index = row * field.columns + column
      if (strength <= REST || strength <= field.energy[index]) continue

      field.energy[index] = strength
      field.pushX[index] = ((dx / (distance || 1)) * push) / cellWidth
      field.pushY[index] = ((dy / (distance || 1)) * push) / cellHeight
      field.active.add(index)
    }
  }
}

/* Drains energy. Returns the rows that need redrawing. */
export function fade(field: Field, elapsedMs: number): Set<number> {
  const keep = Math.exp(-elapsedMs / FADE_MS)
  const rows = new Set<number>()
  for (const index of field.active) {
    rows.add(Math.floor(index / field.columns))
    field.energy[index] *= keep
    if (field.energy[index] < REST) {
      field.energy[index] = 0
      field.active.delete(index)
    }
  }
  return rows
}

export function drawRow(field: Field, row: number): string {
  const { lines, columns, energy, pushX, pushY } = field
  let out = ''
  for (let column = 0; column < columns; column++) {
    const index = row * columns + column
    const strength = energy[index]
    if (strength === 0) {
      out += lines[row][column]
      continue
    }
    const fromRow = row - Math.round(pushY[index] * strength)
    const fromColumn = column - Math.round(pushX[index] * strength)
    let char = lines[fromRow]?.[fromColumn] ?? ' '
    /*
      Some cells open a gap and some change, which is what reads as scattering
      in dense areas. Fixed per cell, so nothing flickers.
    */
    const noise = (index * 2654435761) % 997
    if (noise / 997 < strength * 0.45) {
      char = ' '
    } else if (char !== ' ' && noise / 997 < strength * 0.75) {
      char = GLYPHS[noise % GLYPHS.length]
    }
    out += char
  }
  return out
}

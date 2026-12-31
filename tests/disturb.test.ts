import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { createField, disturb, drawRow, fade, toLines } from '../src/identity/disturb.ts'

const LINES = Array.from({ length: 20 }, (_, row) =>
  '.:-=+*#%@ '.repeat(3).slice(row % 10, (row % 10) + 20),
)
const draw = (field: ReturnType<typeof createField>) =>
  LINES.map((_, row) => drawRow(field, row))

test('disturbs only the cells near the pointer', () => {
  const field = createField(LINES)
  disturb(field, 30, 50, 25, 10, 6, 10)
  const drawn = draw(field)

  assert.notDeepEqual(drawn, LINES)
  assert.equal(drawn[15], LINES[15])
  assert.equal(drawn[5].slice(12), LINES[5].slice(12))
  assert.ok(drawn.every((line) => line.length === 20))
})

test('returns to the original artwork and goes idle', () => {
  const field = createField(LINES)
  disturb(field, 30, 50, 25, 10, 6, 10)
  for (let frame = 0; frame < 60; frame++) fade(field, 16)

  assert.equal(field.active.size, 0)
  assert.deepEqual(draw(field), LINES)
})

test('keeps every row of the real artwork at full width', () => {
  const art = readFileSync(
    new URL('../src/assets/portrait-full.txt', import.meta.url),
    'utf8',
  )
  const lines = toLines(art)
  const field = createField(lines)
  const bottom = lines.length * 10
  for (let x = 0; x <= field.columns * 6; x += 30) {
    disturb(field, x, bottom, 40, 15, 6, 10)
  }

  for (const [row, line] of lines.entries()) {
    assert.equal(line.length, field.columns)
    assert.equal(drawRow(field, row).length, field.columns)
  }
})

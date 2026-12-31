import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  derivative,
  integrate,
  PARAMETERS,
  STEPS,
} from '../src/lab/lorenz.ts'

test('every state is finite and stays near the attractor', () => {
  const trajectory = integrate()
  assert.equal(trajectory.length, STEPS + 1)
  for (const state of trajectory) {
    assert.ok(state.every((value) => Number.isFinite(value) && Math.abs(value) < 100))
  }
})

test('identical initial conditions give identical output', () => {
  assert.deepEqual(integrate(), integrate())
})

test('the derivative vanishes at the fixed points', () => {
  const { rho, beta } = PARAMETERS
  const c = Math.sqrt(beta * (rho - 1))
  for (const state of [[0, 0, 0], [c, c, rho - 1], [-c, -c, rho - 1]] as const) {
    for (const slope of derivative(state, PARAMETERS)) {
      assert.ok(Math.abs(slope) < 1e-12)
    }
  }
})

test('the error shrinks at fourth order when the step is halved', () => {
  const at = (dt: number) => integrate([1, 1, 1], Math.round(1 / dt), dt).at(-1)!
  const reference = at(0.0001)
  const error = (dt: number) =>
    Math.hypot(...at(dt).map((value, axis) => value - reference[axis]))
  const ratio = error(0.005) / error(0.0025)
  assert.ok(ratio > 12 && ratio < 20, `ratio ${ratio}, expected about 16`)
})

/* The Lorenz system and its numerical integration. No rendering here. */

export type Vector = readonly [x: number, y: number, z: number]

export type Parameters = {
  sigma: number
  rho: number
  beta: number
}

export const PARAMETERS: Parameters = { sigma: 10, rho: 28, beta: 8 / 3 }
export const INITIAL_STATE: Vector = [1, 1, 1]
export const TIME_STEP = 0.005
export const STEPS = 10000

export function derivative([x, y, z]: Vector, p: Parameters): Vector {
  return [p.sigma * (y - x), x * (p.rho - z) - y, x * y - p.beta * z]
}

/* state + slope * h */
function advance(state: Vector, slope: Vector, h: number): Vector {
  return [
    state[0] + slope[0] * h,
    state[1] + slope[1] * h,
    state[2] + slope[2] * h,
  ]
}

/* One classical fourth-order Runge–Kutta step. */
export function rk4Step(state: Vector, p: Parameters, dt: number): Vector {
  const k1 = derivative(state, p)
  const k2 = derivative(advance(state, k1, dt / 2), p)
  const k3 = derivative(advance(state, k2, dt / 2), p)
  const k4 = derivative(advance(state, k3, dt), p)

  return [
    state[0] + (dt / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]),
    state[1] + (dt / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]),
    state[2] + (dt / 6) * (k1[2] + 2 * k2[2] + 2 * k3[2] + k4[2]),
  ]
}

/* The initial state and the `steps` states after it. */
export function integrate(
  initial: Vector = INITIAL_STATE,
  steps: number = STEPS,
  dt: number = TIME_STEP,
  parameters: Parameters = PARAMETERS,
): Vector[] {
  const trajectory: Vector[] = [initial]
  let state = initial
  for (let step = 0; step < steps; step += 1) {
    state = rk4Step(state, parameters, dt)
    trajectory.push(state)
  }
  return trajectory
}

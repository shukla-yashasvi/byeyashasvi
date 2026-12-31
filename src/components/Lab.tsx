import { useEffect, useRef, useState } from 'react'
import { INITIAL_STATE, PARAMETERS, STEPS, TIME_STEP } from '../lab/lorenz.ts'
import { createPlayer, type Status } from '../lab/player.ts'
import '../styles/lab.css'
import SectionBar from './SectionBar.tsx'

const TOGGLE_LABELS: Record<Status, string> = {
  playing: 'Pause',
  paused: 'Resume',
  complete: 'Replay',
}

const DESCRIPTION =
  'A Lorenz attractor: one continuous line traced through two linked, wing-shaped sets of loops. It circles one wing several times, then crosses to the other at irregular intervals without repeating its path.'

/* beta is exactly 8/3, so it is written as the fraction. */
const PARAMETER_LIST = [
  ['σ', String(PARAMETERS.sigma)],
  ['ρ', String(PARAMETERS.rho)],
  ['β', '8/3'],
]

function Lab() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const player = useRef<ReturnType<typeof createPlayer>>(null)
  const [status, setStatus] = useState<Status>('paused')

  useEffect(() => {
    const created = createPlayer(canvas.current!, setStatus)
    player.current = created
    return created.destroy
  }, [])

  return (
    <section
      id="lab"
      tabIndex={-1}
      className="lab"
      data-surface="carbon"
      aria-labelledby="lab-heading"
    >
      <SectionBar label="05 / The lab" annotation="Experiment_001" />
      <h2 id="lab-heading" className="lab__heading">
        Curiosity.
      </h2>

      <div className="lab__intro">
        <h3 className="lab__title">Order within chaos.</h3>
        <p>
          Simple equations. Unpredictable trajectories. An exploration of how
          complexity emerges from deterministic systems.
        </p>
      </div>

      <figure className="lab__figure">
        <canvas
          ref={canvas}
          className="lab__canvas"
          role="img"
          aria-label={DESCRIPTION}
        />
        <figcaption className="lab__bar annotation">
          <p>Lorenz attractor / orthographic projection</p>
          <div className="lab__controls">
            <button type="button" onClick={() => player.current?.toggle()}>
              {TOGGLE_LABELS[status]}
            </button>
            <button type="button" onClick={() => player.current?.reset()}>
              Reset
            </button>
          </div>
        </figcaption>
      </figure>

      <div className="lab__data">
        <ul className="lab__math" aria-label="Equations">
          <li>dx/dt = σ(y − x)</li>
          <li>dy/dt = x(ρ − z) − y</li>
          <li>dz/dt = xy − βz</li>
        </ul>
        <dl className="lab__math lab__parameters">
          {PARAMETER_LIST.map(([symbol, value]) => (
            <div key={symbol}>
              <dt>{symbol}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <p className="lab__math">
          Fourth-order Runge–Kutta
          <br />
          Δt = {TIME_STEP}, {STEPS.toLocaleString('en-US')} steps
          <br />
          Start ({INITIAL_STATE.join(', ')})
        </p>
      </div>
    </section>
  )
}

export default Lab

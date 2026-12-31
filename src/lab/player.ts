/*
  Reveals the trajectory on a canvas over time. It animates only while playing
  and on screen, and starts finished and still when reduced motion is preferred.
*/
import { integrate, STEPS } from './lorenz.ts'
import { boundsOf, drawSegments, project } from './render.ts'

const DRAW_SECONDS = 10
const POINTS_PER_SECOND = STEPS / DRAW_SECONDS

export type Status = 'playing' | 'paused' | 'complete'

export function createPlayer(
  canvas: HTMLCanvasElement,
  onStatus: (status: Status) => void,
) {
  const points = project(integrate())
  const bounds = boundsOf(points)
  const end = points.length - 1
  const context = canvas.getContext('2d')
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

  let size = { width: 0, height: 0 }
  let progress = 0
  let drawn = 0
  let playing = false
  let visible = false
  let frame = 0
  let previousTime: number | undefined

  const publish = () =>
    onStatus(playing ? 'playing' : progress >= end ? 'complete' : 'paused')

  /* Draws only what is new since the last call. */
  const draw = () => {
    const target = Math.floor(progress)
    if (!context || target <= drawn) return
    drawSegments(context, points, bounds, size, drawn, target)
    drawn = target
  }

  const redraw = () => {
    context?.clearRect(0, 0, size.width, size.height)
    drawn = 0
    draw()
  }

  const stop = () => {
    cancelAnimationFrame(frame)
    frame = 0
    previousTime = undefined
  }

  const tick = (time: number) => {
    /* Capped, so a stalled tab does not jump ahead. */
    const elapsed = Math.min(time - (previousTime ?? time), 50)
    previousTime = time
    progress = Math.min(progress + (elapsed / 1000) * POINTS_PER_SECOND, end)
    draw()

    if (progress >= end) {
      playing = false
      stop()
      publish()
    } else {
      frame = requestAnimationFrame(tick)
    }
  }

  const sync = () => {
    if (!playing || !visible) stop()
    else if (!frame) frame = requestAnimationFrame(tick)
  }

  const reset = () => {
    stop()
    playing = !reducedMotion.matches
    progress = reducedMotion.matches ? end : 0
    redraw()
    sync()
    publish()
  }

  /* Pause, resume, or replay once complete. */
  const toggle = () => {
    if (!playing && progress >= end) {
      progress = 0
      redraw()
    }
    playing = !playing
    sync()
    publish()
  }

  const resize = new ResizeObserver(() => {
    const { clientWidth: width, clientHeight: height } = canvas
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    size = { width, height }
    /* Assigning the size clears the canvas and its state. */
    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
    if (context) {
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      context.strokeStyle = getComputedStyle(canvas).color
    }
    redraw()
  })

  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    sync()
  })

  resize.observe(canvas)
  intersection.observe(canvas)
  reducedMotion.addEventListener('change', reset)
  reset()

  const destroy = () => {
    stop()
    resize.disconnect()
    intersection.disconnect()
    reducedMotion.removeEventListener('change', reset)
  }

  return { toggle, reset, destroy }
}

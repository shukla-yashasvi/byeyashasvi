/* Projects the trajectory onto a plane and strokes it on a canvas. */
import type { Vector } from './lorenz.ts'

/* The viewing direction, as a turn about the z axis. */
const AZIMUTH = Math.PI / 5
const PADDING = 0.06

export type Point = {
  across: number
  up: number
  /* 0 is farthest from the viewer, 1 is nearest. */
  near: number
}

/* Orthographic: z stays vertical, x and y turn together. */
export function project(trajectory: Vector[]): Point[] {
  const cos = Math.cos(AZIMUTH)
  const sin = Math.sin(AZIMUTH)
  const depths = trajectory.map(([x, y]) => x * sin - y * cos)
  const min = Math.min(...depths)
  const range = Math.max(...depths) - min || 1

  return trajectory.map(([x, y, z], index) => ({
    across: x * cos + y * sin,
    up: z,
    near: (depths[index] - min) / range,
  }))
}

export type Bounds = {
  left: number
  right: number
  bottom: number
  top: number
}

export function boundsOf(points: Point[]): Bounds {
  const across = points.map((point) => point.across)
  const up = points.map((point) => point.up)
  return {
    left: Math.min(...across),
    right: Math.max(...across),
    bottom: Math.min(...up),
    top: Math.max(...up),
  }
}

/*
  Strokes the segments that end at points from + 1 to `to`. Nearer segments are
  brighter and heavier, which is the only depth cue.
*/
export function drawSegments(
  context: CanvasRenderingContext2D,
  points: Point[],
  bounds: Bounds,
  size: { width: number; height: number },
  from: number,
  to: number,
): void {
  const width = bounds.right - bounds.left
  const height = bounds.top - bounds.bottom
  const scale =
    Math.min(size.width / width, size.height / height) * (1 - 2 * PADDING)
  const offsetX = (size.width - width * scale) / 2
  const offsetY = (size.height - height * scale) / 2
  const x = (point: Point) => offsetX + (point.across - bounds.left) * scale
  const y = (point: Point) => offsetY + (bounds.top - point.up) * scale

  for (let index = from + 1; index <= to; index += 1) {
    const start = points[index - 1]
    const end = points[index]
    context.globalAlpha = 0.35 + 0.6 * end.near
    context.lineWidth = 0.6 + 0.8 * end.near
    context.beginPath()
    context.moveTo(x(start), y(start))
    context.lineTo(x(end), y(end))
    context.stroke()
  }
  context.globalAlpha = 1
}

import * as m from 'motion/react-m'
import { useReducedMotion } from 'motion/react'
import type { Plan } from '../../data/types'
import { ease } from '../../lib/motion'

interface PlanDrawingProps {
  plan: Plan
  className?: string
  /** Show the numbered room keys. */
  numbered?: boolean
  /** Draw the lines when the plan scrolls into view. */
  animated?: boolean
  /** Describes the drawing. Leave out when it is only decorative. */
  label?: string
}

export function PlanDrawing({ plan, className, numbered, animated, label }: PlanDrawingProps) {
  const reducedMotion = useReducedMotion()
  const draws = animated && !reducedMotion
  const line = (delay: number, seconds: number) => ({
    hidden: { pathLength: 0 },
    visible: { pathLength: 1, transition: { duration: seconds, delay, ease: ease.wall } },
  })

  return (
    <m.svg
      viewBox="0 0 240 160"
      fill="none"
      stroke="currentColor"
      className={className}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      initial={draws ? 'hidden' : false}
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
    >
      <m.path d={plan.walls} strokeWidth={3.2} strokeLinecap="square" variants={draws ? line(0, 1.2) : undefined} />
      <m.path d={plan.details} strokeWidth={0.6} variants={draws ? line(0.5, 1.2) : undefined} />
      {numbered &&
        plan.rooms.map((room, index) => (
          <g key={room.label}>
            <circle cx={room.x} cy={room.y} r={6} fill="var(--plane)" strokeWidth={0.6} />
            <text
              x={room.x}
              y={room.y + 2.7}
              textAnchor="middle"
              fontSize={7.5}
              fill="currentColor"
              stroke="none"
            >
              {index + 1}
            </text>
          </g>
        ))}
    </m.svg>
  )
}

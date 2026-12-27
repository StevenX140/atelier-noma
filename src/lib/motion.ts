import type { Transition, Variants } from 'motion/react'

/** Motion tokens. See DESIGN-SYSTEM.md, section 7. */
export const ease = {
  /** Signature curve for sliding panels. */
  wall: [0.65, 0, 0.15, 1],
  /** Entrances: arrive quickly, land gently. */
  settle: [0.2, 0.7, 0.1, 1],
  /** Exits: leave without lingering. */
  leave: [0.4, 0, 1, 1],
} as const satisfies Record<string, [number, number, number, number]>

export const duration = { quick: 0.2, standard: 0.5, slow: 0.9 } as const

export const settle: Transition = { duration: duration.standard, ease: ease.settle }

/** Parent that releases its children one after another. */
export const stagger = (each = 0.08, delay = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: each, delayChildren: delay } },
})

export const rise: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: settle },
}

/** Play once, when a fifth of the element has scrolled into view. */
export const inView = { once: true, amount: 0.2 } as const

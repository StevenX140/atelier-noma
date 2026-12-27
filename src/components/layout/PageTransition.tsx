import * as m from 'motion/react-m'
import { useState, type ReactNode } from 'react'
import { duration, ease } from '../../lib/motion'

let hasLoaded = false

/** A sand-coloured panel slides over the old page and off the new one. */
export function PageTransition({ children }: { children: ReactNode }) {
  // The first page has its own entrance, so the panel stays out of its way.
  const [isFirstPage] = useState(() => {
    const first = !hasLoaded
    hasLoaded = true
    return first
  })

  return (
    <>
      {children}
      <m.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 bg-sand"
        initial={{ scaleX: isFirstPage ? 0 : 1, originX: 1 }}
        animate={{
          scaleX: 0,
          originX: 1,
          transition: { duration: duration.standard, ease: ease.wall, originX: { duration: 0 } },
        }}
        exit={{
          scaleX: 1,
          originX: 0,
          transition: { duration: 0.35, ease: ease.wall, originX: { duration: 0 } },
        }}
      />
    </>
  )
}

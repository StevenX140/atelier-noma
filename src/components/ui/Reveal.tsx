import * as m from 'motion/react-m'
import type { ReactNode } from 'react'
import { inView, rise, settle } from '../../lib/motion'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
}

/** A small rise and fade for a block of content entering the viewport. */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <m.div
      className={className}
      variants={rise}
      initial="hidden"
      whileInView="visible"
      viewport={inView}
      transition={{ ...settle, delay }}
    >
      {children}
    </m.div>
  )
}

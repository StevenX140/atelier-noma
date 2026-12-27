import { useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { ease, inView, stagger } from '../../lib/motion'

interface RevealTextProps {
  as?: 'h1' | 'h2' | 'p'
  /** One entry per visual line. Lines may still wrap on small screens. */
  lines: string[]
  className?: string
  delay?: number
  id?: string
}

/** Headline lines that rise from behind a mask, one after another. */
export function RevealText({ as = 'h2', lines, className = '', delay = 0, id }: RevealTextProps) {
  const Tag = m[as]
  // With reduced motion the headline is simply there, with no delay.
  const reducedMotion = useReducedMotion()

  return (
    <Tag
      id={id}
      className={className}
      initial={reducedMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={inView}
      variants={stagger(0.09, delay)}
    >
      {lines.map((line, index) => (
        // The padding stops descenders being clipped; the negative margin cancels it out.
        <span key={line} className="-mb-[0.18em] block overflow-hidden pb-[0.18em]">
          <m.span
            className="block"
            variants={{
              hidden: { y: '115%' },
              visible: { y: 0, transition: { duration: 0.8, ease: ease.settle } },
            }}
          >
            {line}
            {index < lines.length - 1 ? ' ' : null}
          </m.span>
        </span>
      ))}
    </Tag>
  )
}

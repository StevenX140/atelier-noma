import * as m from 'motion/react-m'
import type { ReactNode } from 'react'
import { HERO_SIZES } from '../../data/routes'
import type { Photo } from '../../data/types'
import { duration, ease } from '../../lib/motion'
import { Picture } from '../ui/Picture'

interface HeroPlaneProps {
  photo: Photo
  /** Sits on the plaster plane that cuts into the photograph. */
  children: ReactNode
  /** Extra planes placed on the photograph, such as the scroll cue. */
  overlay?: ReactNode
  /** Fill the first screen. Otherwise the photograph is a little shorter. */
  tall?: boolean
}

/** A photograph running off the right edge, with a wall of text cut into its corner. */
export function HeroPlane({ photo, children, overlay, tall = false }: HeroPlaneProps) {
  const transition = { duration: 1.1, ease: ease.wall, delay: 0.1 }

  return (
    <section className="relative">
      <div
        className={`relative ml-(--gutter) overflow-hidden lg:ml-[8.333vw] ${
          tall
            ? 'h-[58svh] lg:h-[calc(100svh-var(--header))] lg:min-h-160'
            : 'h-[52svh] lg:h-[82svh] lg:min-h-140'
        }`}
      >
        <m.div
          className="h-full w-full"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ ...transition, duration: 1.4 }}
        >
          <Picture photo={photo} sizes={HERO_SIZES} priority />
        </m.div>
        <m.div
          aria-hidden="true"
          className="absolute -inset-px bg-plaster"
          style={{ originX: 1 }}
          initial={{ scaleX: 1 }}
          animate={{ scaleX: 0 }}
          transition={transition}
        />
        {overlay}
      </div>

      <m.div
        className="relative z-10 -mt-20 mr-[12vw] bg-plaster pt-7 pr-4 pl-(--gutter) lg:absolute lg:bottom-0 lg:left-0 lg:mt-0 lg:mr-0 lg:pt-10 lg:pr-14 2xl:pl-[max(var(--gutter),calc((100vw-110rem)/2))]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: duration.quick }}
      >
        {children}
      </m.div>
    </section>
  )
}

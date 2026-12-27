import * as m from 'motion/react-m'
import { duration, ease } from '../../lib/motion'
import { Picture, type PictureProps } from './Picture'

interface RevealImageProps extends PictureProps {
  /** Classes for the frame. Set the aspect ratio here. */
  frameClassName?: string
  /** The side the panel slides towards. */
  towards?: 'left' | 'right'
  delay?: number
}

/**
 * The signature reveal: a panel in the section's colour slides off the photograph.
 * Only transforms are animated, and the image keeps its space from the first paint.
 */
export function RevealImage({
  frameClassName = '',
  towards = 'right',
  delay = 0,
  ...picture
}: RevealImageProps) {
  const transition = { duration: duration.slow, ease: ease.wall, delay }

  return (
    <m.div
      className={`relative overflow-hidden ${frameClassName}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
    >
      <m.div
        className="h-full w-full"
        variants={{ hidden: { scale: 1.06 }, visible: { scale: 1, transition } }}
      >
        <Picture {...picture} />
      </m.div>
      <m.div
        aria-hidden="true"
        className="absolute -inset-px bg-(--plane)"
        style={{ originX: towards === 'right' ? 1 : 0 }}
        variants={{ hidden: { scaleX: 1 }, visible: { scaleX: 0, transition } }}
      />
    </m.div>
  )
}

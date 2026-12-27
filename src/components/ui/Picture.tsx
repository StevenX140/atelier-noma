import { images } from '../../data/images.generated'
import type { Photo } from '../../data/types'
import { asset } from '../../lib/assets'

export interface PictureProps {
  photo: Photo
  /** How wide the image is displayed, so the browser can choose a file. */
  sizes: string
  /** Load immediately. Use only for the main image at the top of a page. */
  priority?: boolean
  className?: string
}

export function Picture({ photo, sizes, priority = false, className = '' }: PictureProps) {
  const image = images[photo.name]
  const file = `images/${photo.name}`

  return (
    <picture className="contents">
      <source
        type="image/avif"
        srcSet={image.widths.map((width) => `${asset(`${file}-${width}.avif`)} ${width}w`).join(', ')}
        sizes={sizes}
      />
      <img
        src={asset(`${file}-${image.fallback}.webp`)}
        alt={photo.alt}
        width={image.width}
        height={image.height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding={priority ? 'auto' : 'async'}
        className={`h-full w-full object-cover ${className}`}
        style={{ backgroundColor: image.color, objectPosition: photo.position }}
      />
    </picture>
  )
}

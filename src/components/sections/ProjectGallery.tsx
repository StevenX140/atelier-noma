import { images } from '../../data/images.generated'
import type { Project } from '../../data/types'
import { RevealImage } from '../ui/RevealImage'

/** Widths and offsets for each position. Photographs keep their own proportions. */
const landscapeSlots = ['lg:col-span-7', 'lg:col-span-7 lg:col-start-6', 'lg:col-span-7', 'lg:col-span-8 lg:col-start-5', 'lg:col-span-7']
const portraitSlots = [
  'mr-[14%] lg:mr-0 lg:col-span-5',
  'ml-[14%] lg:ml-0 lg:col-span-4 lg:col-start-9 lg:mt-48',
  'mr-[14%] lg:mr-0 lg:col-span-4 lg:col-start-2',
  'ml-[14%] lg:ml-0 lg:col-span-5 lg:col-start-8 lg:mt-32',
  'mr-[14%] lg:mr-0 lg:col-span-4 lg:col-start-2',
]

export function ProjectGallery({ project }: { project: Project }) {
  return (
    <section aria-label={`Photographs of ${project.name}`} className="shell pb-(--section)">
      <ul className="grid items-start gap-x-6 gap-y-6 md:gap-y-16 lg:grid-cols-12 lg:gap-y-28">
        {project.gallery.map((photo, index) => {
          const { width, height } = images[photo.name]
          const isLandscape = width >= height
          return (
            <li key={photo.name} className={(isLandscape ? landscapeSlots : portraitSlots)[index]}>
              <div style={{ aspectRatio: `${width} / ${height}` }}>
                <RevealImage
                  photo={photo}
                  sizes={isLandscape ? '(min-width: 1024px) 60vw, 100vw' : '(min-width: 1024px) 40vw, 86vw'}
                  frameClassName="h-full"
                  towards={index % 2 ? 'left' : 'right'}
                />
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

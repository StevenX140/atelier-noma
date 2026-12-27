import { useState } from 'react'
import { Link } from 'react-router'
import { selectedProjects } from '../../data/projects'
import { Picture } from '../ui/Picture'
import { RevealImage } from '../ui/RevealImage'
import { RevealText } from '../ui/RevealText'

/**
 * A typographic index. On wide screens one large photograph follows the row under
 * the pointer or keyboard focus; on small screens every row carries its own image.
 */
export function ProjectIndex() {
  const [active, setActive] = useState(0)

  return (
    <section aria-labelledby="index-title" className="plane-paper">
      <div className="shell section-y grid-12">
        <RevealText
          id="index-title"
          lines={['Also on the drawing board']}
          className="col-span-12 mb-12 text-title lg:col-span-7 lg:col-start-6 lg:mb-20"
        />

        <div className="col-span-5 hidden pr-12 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:block">
          <div className="sticky top-28 aspect-4/5 max-h-[calc(100svh-9rem)] w-full overflow-hidden">
            {selectedProjects.map((project, index) => (
              <div
                key={project.slug}
                // The new image slides over the old one, which only clears once it is covered.
                // The hidden state keeps a sliver, because browsers never lazy-load a fully clipped image.
                className={`absolute inset-0 transition-[clip-path] ease-wall ${
                  index === active
                    ? 'z-10 duration-700 [clip-path:inset(0)]'
                    : 'delay-700 duration-0 [clip-path:inset(0_0_0_99%)]'
                }`}
              >
                <Picture photo={{ ...project.cover.portrait, alt: '' }} sizes="(min-width: 1024px) 38vw, 1px" />
              </div>
            ))}
          </div>
        </div>

        <ul className="col-span-12 lg:col-span-7 lg:col-start-6">
          {selectedProjects.map((project, index) => (
            <li
              key={project.slug}
              className="group relative border-t border-rule py-8 last:border-b lg:py-9"
              onPointerEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
            >
              <RevealImage
                photo={{ ...project.cover.landscape, alt: '' }}
                sizes="(min-width: 1024px) 1px, 100vw"
                frameClassName={`mb-5 aspect-3/2 lg:hidden ${index % 2 ? 'ml-[16.666%]' : 'mr-[16.666%]'}`}
              />
              <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
                <h3 className="text-heading transition-transform duration-500 ease-settle lg:text-[clamp(2.25rem,3.4vw,3.75rem)] lg:group-focus-within:translate-x-4 lg:group-hover:translate-x-4">
                  <Link
                    to={`/projects/${project.slug}/`}
                    className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2"
                  >
                    {project.name}
                  </Link>
                </h3>
                <p className="text-small text-umber">
                  {project.category}, {project.location}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

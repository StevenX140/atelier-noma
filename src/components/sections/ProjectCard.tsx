import { Link } from 'react-router'
import type { Project } from '../../data/types'
import { PlanDrawing } from '../ui/PlanDrawing'
import { RevealImage } from '../ui/RevealImage'

interface ProjectCardProps {
  project: Project
  crop: 'landscape' | 'portrait'
  /** Aspect ratio classes for the photograph. */
  ratio: string
  sizes: string
  className?: string
  heading?: 'h2' | 'h3'
  showSummary?: boolean
  priority?: boolean
  towards?: 'left' | 'right'
}

export function ProjectCard({
  project,
  crop,
  ratio,
  sizes,
  className = '',
  heading: Heading = 'h3',
  showSummary = false,
  priority,
  towards,
}: ProjectCardProps) {
  return (
    <article className={`group relative ${className}`}>
      <div className="relative overflow-hidden">
        <div className="transition-transform duration-700 ease-settle group-hover:scale-[1.025]">
          <RevealImage
            photo={project.cover[crop]}
            sizes={sizes}
            frameClassName={ratio}
            priority={priority}
            towards={towards}
          />
        </div>
        {/* The drawing behind the photograph: an extra for hover and keyboard focus. */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 hidden w-[max(38%,12rem)] -translate-x-[101%] bg-(--plane) p-5 pb-0 pl-0 transition-transform duration-500 ease-wall group-focus-within:translate-x-0 group-hover:translate-x-0 lg:block"
        >
          <PlanDrawing plan={project.plan} className="w-full" />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
        <Heading className="text-heading">
          <Link
            to={`/projects/${project.slug}/`}
            className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-charcoal"
          >
            {project.name}
          </Link>
        </Heading>
        <p className="text-small text-umber">{project.location}</p>
      </div>
      <p className="mt-1 text-small text-umber">
        {project.category}, {project.year}
      </p>
      {showSummary && <p className="mt-4 max-w-[52ch]">{project.summary}</p>}
    </article>
  )
}

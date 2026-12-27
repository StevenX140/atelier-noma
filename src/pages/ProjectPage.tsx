import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { ContactCta } from '../components/sections/ContactCta'
import { HeroPlane } from '../components/sections/HeroPlane'
import { ProjectGallery } from '../components/sections/ProjectGallery'
import { PlanDrawing } from '../components/ui/PlanDrawing'
import { Reveal } from '../components/ui/Reveal'
import { RevealImage } from '../components/ui/RevealImage'
import { RevealText } from '../components/ui/RevealText'
import { materials } from '../data/materials'
import { getNeighbours, getProject } from '../data/projects'
import NotFoundPage from './NotFoundPage'

export default function ProjectPage() {
  const project = getProject(useParams().slug)
  if (!project) return <NotFoundPage />

  const { previous, next } = getNeighbours(project.slug)
  const facts = [
    ['Location', project.location],
    ['Type', project.category],
    ['Year', project.year],
    ['Area', project.area],
    ['Status', 'Concept project'],
  ]

  return (
    <>
      <HeroPlane photo={project.cover.landscape}>
        <RevealText as="h1" lines={[project.name]} delay={0.35} className="pb-1 text-display" />
      </HeroPlane>

      <section aria-label="Project overview" className="shell grid-12 gap-y-12 pt-12 pb-(--section) lg:pt-20">
        <dl className="col-span-12 grid grid-cols-2 content-start gap-x-6 gap-y-5 text-small lg:col-span-3 lg:grid-cols-1">
          {facts.map(([term, value]) => (
            <div key={term} className="border-t border-rule pt-3">
              <dt className="text-umber">{term}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="col-span-12 lg:col-span-7 lg:col-start-5">
          <p className="font-serif text-heading text-balance">{project.summary}</p>
          <Reveal className="mt-10 grid gap-6 md:grid-cols-2 md:gap-10">
            {project.overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="concept-title" className="plane-paper">
        <div className="shell section-y grid-12 items-center gap-y-14">
          <div className="col-span-12 lg:col-span-4">
            <RevealText id="concept-title" lines={[project.concept.title]} className="text-title" />
            <Reveal className="mt-8 max-w-[46ch] space-y-5" delay={0.1}>
              {project.concept.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Reveal>
          </div>
          <figure className="col-span-12 lg:col-span-7 lg:col-start-6">
            <PlanDrawing
              plan={project.plan}
              numbered
              animated
              label={`Floor plan of ${project.name}. The numbered rooms are listed below.`}
              className="w-full"
            />
            <figcaption className="mt-6 text-small">
              <ol className="flex flex-wrap gap-x-8 gap-y-2">
                {project.plan.rooms.map((room, index) => (
                  <li key={room.label}>
                    <span className="text-umber">{index + 1}</span> {room.label}
                  </li>
                ))}
              </ol>
            </figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="materials-title" className="shell section-y">
        <RevealText id="materials-title" lines={['Material palette']} className="text-title" />
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:mt-16 lg:grid-cols-4">
          {project.materials.map(({ id, use }, index) => (
            <li key={id} className={index % 2 ? 'lg:mt-16' : ''}>
              <RevealImage
                photo={{ name: materials[id].image, alt: '' }}
                sizes="(min-width: 1024px) 22vw, 45vw"
                frameClassName="aspect-square"
                delay={index * 0.08}
              />
              <h3 className="mt-4 font-sans text-base font-medium">{materials[id].name}</h3>
              <p className="text-small text-umber">{use}</p>
            </li>
          ))}
        </ul>
      </section>

      <ProjectGallery project={project} />

      <nav aria-label="More projects" className="shell grid gap-px pb-(--section) md:grid-cols-2">
        {[
          { label: 'Previous project', project: previous, Icon: ArrowLeft, side: '' },
          { label: 'Next project', project: next, Icon: ArrowRight, side: 'md:items-end md:text-right md:border-l' },
        ].map(({ label, project: neighbour, Icon, side }) => (
          <Link
            key={label}
            to={`/projects/${neighbour.slug}/`}
            className={`group flex flex-col gap-3 border-y border-rule py-8 md:px-8 md:first:pl-0 md:last:pr-0 lg:py-12 ${side}`}
          >
            <span className="inline-flex items-center gap-3 text-small text-umber">
              {Icon === ArrowLeft && <Icon aria-hidden="true" strokeWidth={1.5} className="size-5" />}
              {label}
              {Icon === ArrowRight && <Icon aria-hidden="true" strokeWidth={1.5} className="size-5" />}
            </span>
            <span className="font-serif text-title transition-colors duration-200 group-hover:text-lichen">
              {neighbour.name}
            </span>
          </Link>
        ))}
      </nav>

      <ContactCta />
    </>
  )
}

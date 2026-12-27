import * as m from 'motion/react-m'
import { useSearchParams } from 'react-router'
import { ContactCta } from '../components/sections/ContactCta'
import { PageIntro } from '../components/sections/PageIntro'
import { ProjectCard } from '../components/sections/ProjectCard'
import { projects, sectors } from '../data/projects'
import { settle } from '../lib/motion'

/** A four-step rhythm that repeats, so any number of results still looks composed. */
const layout = [
  {
    crop: 'landscape',
    ratio: 'aspect-4/3',
    className: 'md:col-span-7',
    sizes: '(min-width: 768px) 58vw, 100vw',
  },
  {
    crop: 'portrait',
    ratio: 'aspect-4/5',
    className: 'ml-[16.666%] md:col-span-4 md:col-start-9 md:mt-40 md:ml-0',
    sizes: '(min-width: 768px) 33vw, 84vw',
  },
  {
    crop: 'portrait',
    ratio: 'aspect-4/5',
    className: 'mr-[16.666%] md:col-span-4 md:mr-0',
    sizes: '(min-width: 768px) 33vw, 84vw',
  },
  {
    crop: 'landscape',
    ratio: 'aspect-4/3',
    className: 'md:col-span-7 md:col-start-6 md:mt-32',
    sizes: '(min-width: 768px) 58vw, 100vw',
  },
] as const

export default function ProjectsPage() {
  // The filter lives in the URL, so a filtered view can be shared and survives a reload.
  const [params, setParams] = useSearchParams()
  const active = sectors.find((sector) => sector.toLowerCase() === params.get('type'))
  const visible = active ? projects.filter((project) => project.sector === active) : projects

  const options = [
    { label: 'All', sector: undefined, count: projects.length },
    ...sectors.map((sector) => ({
      label: sector,
      sector,
      count: projects.filter((project) => project.sector === sector).length,
    })),
  ]

  return (
    <>
      <PageIntro title={['Projects']}>
        <p>
          Eight concept projects for places we would like to know better. Each one starts with a plan,
          so each one shows you its plan.
        </p>
      </PageIntro>

      <section aria-label="Project gallery" className="shell pb-(--section)">
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-3 border-t border-stone pt-4">
          <div role="group" aria-label="Filter projects by type" className="-ml-3 flex flex-wrap">
            {options.map(({ label, sector, count }) => (
              <button
                key={label}
                type="button"
                aria-pressed={active === sector}
                onClick={() =>
                  setParams(sector ? { type: sector.toLowerCase() } : {}, { replace: true })
                }
                className="group min-h-11 px-3 text-umber transition-colors duration-200 hover:text-charcoal aria-pressed:text-charcoal"
              >
                <span className="relative py-1 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-400 after:ease-wall group-aria-pressed:after:scale-x-100">
                  {label}
                </span>
                <span aria-hidden="true" className="ml-1.5 align-super text-[0.875rem]">
                  {count}
                </span>
              </button>
            ))}
          </div>
          <p role="status" className="text-small text-umber">
            {visible.length === 1 ? '1 project' : `${visible.length} projects`}
            {active ? ` in ${active.toLowerCase()}` : ''}
          </p>
        </div>

        <m.div
          key={active ?? 'all'}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={settle}
          className="mt-12 grid items-start gap-x-6 gap-y-16 md:grid-cols-12 lg:gap-y-28"
        >
          {visible.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              heading="h2"
              showSummary
              priority={index === 0}
              towards={index % 2 ? 'left' : 'right'}
              {...layout[index % layout.length]}
            />
          ))}
        </m.div>
      </section>

      <ContactCta />
    </>
  )
}

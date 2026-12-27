import { featuredProjects } from '../../data/projects'
import { ActionLink } from '../ui/ActionLink'
import { Reveal } from '../ui/Reveal'
import { RevealText } from '../ui/RevealText'
import { ProjectCard } from './ProjectCard'

export function FeaturedProjects() {
  const [first, second, third] = featuredProjects

  return (
    <section
      id="featured"
      tabIndex={-1}
      aria-labelledby="featured-title"
      className="section-y shell outline-none"
    >
      <div className="grid-12 gap-y-16 lg:gap-y-0">
        <div className="col-span-12 lg:col-span-4 lg:col-start-9 lg:pl-6">
          <RevealText
            id="featured-title"
            lines={['Three ways', 'with light']}
            className="text-title"
          />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[36ch] text-umber">
              A walled court by the sea, a stone volume lifted off the ground, and a village of earth
              walls. Each began with where the sun falls.
            </p>
          </Reveal>
        </div>

        <ProjectCard
          project={first}
          crop="landscape"
          ratio="aspect-4/3 lg:aspect-3/2"
          sizes="(min-width: 1024px) 66vw, 100vw"
          className="col-span-12 lg:col-span-8 lg:col-start-1 lg:row-start-1"
        />

        <ProjectCard
          project={second}
          crop="portrait"
          ratio="aspect-4/5"
          sizes="(min-width: 1024px) 33vw, 84vw"
          className="col-span-10 col-start-3 lg:col-span-4 lg:col-start-1 lg:mt-32"
          towards="left"
        />

        <div className="col-span-12 lg:col-span-7 lg:col-start-6 lg:mt-56">
          <ProjectCard
            project={third}
            crop="landscape"
            ratio="aspect-4/3 lg:aspect-16/11"
            sizes="(min-width: 1024px) 58vw, 100vw"
          />
          <Reveal className="mt-14 lg:mt-20">
            <ActionLink to="/projects/">See all projects</ActionLink>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

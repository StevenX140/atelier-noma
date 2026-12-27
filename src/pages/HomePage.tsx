import { ArrowDown } from 'lucide-react'
import { Link } from 'react-router'
import { ContactCta } from '../components/sections/ContactCta'
import { FeaturedProjects } from '../components/sections/FeaturedProjects'
import { HeroPlane } from '../components/sections/HeroPlane'
import { ProjectIndex } from '../components/sections/ProjectIndex'
import { ServicesOverview } from '../components/sections/ServicesOverview'
import { StudioIntro } from '../components/sections/StudioIntro'
import { Testimonials } from '../components/sections/Testimonials'
import { ActionLink } from '../components/ui/ActionLink'
import { Reveal } from '../components/ui/Reveal'
import { RevealText } from '../components/ui/RevealText'

export default function HomePage() {
  return (
    <>
      <HeroPlane
        tall
        photo={{
          name: 'home-hero',
          alt: 'Concrete hall with timber benches, crossed by long bands of sunlight from a glazed wall',
          position: '60% 50%',
        }}
        overlay={
          <Link
            to="#featured"
            className="group absolute right-0 bottom-0 hidden size-18 place-items-center bg-plaster focus-visible:-outline-offset-4 lg:grid"
          >
            <span className="sr-only">Scroll to featured projects</span>
            <ArrowDown
              aria-hidden="true"
              strokeWidth={1.25}
              className="size-6 transition-transform duration-300 ease-settle group-hover:translate-y-1.5"
            />
          </Link>
        }
      >
        <RevealText
          as="h1"
          lines={['Spaces shaped', 'by intention.']}
          delay={0.35}
          className="text-display"
        />
        <Reveal
          delay={0.65}
          className="mt-6 flex flex-col items-start gap-x-14 gap-y-7 lg:mt-8 lg:flex-row lg:items-center lg:pb-9"
        >
          <p className="max-w-[46ch] text-umber lg:max-w-[32ch] xl:max-w-[46ch]">
            We create thoughtful architecture and interiors that bring together material, light, and
            human experience.
          </p>
          <ActionLink to="/projects/" className="shrink-0">
            Explore projects
          </ActionLink>
        </Reveal>
      </HeroPlane>
      <FeaturedProjects />
      <StudioIntro />
      <ServicesOverview />
      <ProjectIndex />
      <Testimonials />
      <ContactCta />
    </>
  )
}

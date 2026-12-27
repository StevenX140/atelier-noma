import type { ImageName } from './images.generated'
import { projects } from './projects.ts'

export interface RouteMeta {
  path: string
  title: string
  description: string
  /** The main image at the top of the page, preloaded from the static HTML. */
  hero?: ImageName
}

/** On phones the photograph is taller than it is wide, so it needs more than 100vw of pixels.
 * Shared by HeroPlane and the preload tag, which must agree for the preload to be used.
 */
export const HERO_SIZES = '(min-width: 1024px) 92vw, 130vw'

/**
 * Every public URL. Used in two places: in the browser to update the title and
 * description, and at build time to write one HTML file per page plus the sitemap.
 */
export const routes: RouteMeta[] = [
  {
    path: '/',
    title: 'Atelier Noma | Architecture and interior design studio',
    description:
      'Atelier Noma creates thoughtful architecture and interiors that bring together material, light and human experience. A fictional concept studio.',
    hero: 'home-hero',
  },
  {
    path: '/projects/',
    title: 'Projects | Atelier Noma',
    description:
      'Houses, interiors, shops, a retreat and a gallery: eight concept projects by the fictional studio Atelier Noma.',
  },
  {
    path: '/studio/',
    title: 'Studio | Atelier Noma',
    description: 'How Atelier Noma thinks and works: our philosophy, design approach, process and values.',
    hero: 'studio-light',
  },
  {
    path: '/services/',
    title: 'Services | Atelier Noma',
    description:
      'Architecture, interior design, spatial planning and art direction: what each service includes and what you receive.',
  },
  {
    path: '/contact/',
    title: 'Contact | Atelier Noma',
    description: 'Have a space in mind? Tell us about your project, its place and your plans for it.',
  },
  {
    path: '/credits/',
    title: 'Credits | Atelier Noma',
    description: 'The photographers behind the images on this concept website, with links to their work.',
  },
  ...projects.map((project) => ({
    path: `/projects/${project.slug}/`,
    title: `${project.name}, ${project.location} | Atelier Noma`,
    description: project.summary,
    hero: project.cover.landscape.name,
  })),
]

export const notFoundMeta: Omit<RouteMeta, 'path'> = {
  title: 'Page not found | Atelier Noma',
  description: 'This page does not exist.',
}

export function getRouteMeta(pathname: string) {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`
  return routes.find((route) => route.path === path) ?? notFoundMeta
}

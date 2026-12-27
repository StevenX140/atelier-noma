import type { ImageName } from './images.generated'
import type { MaterialId } from './materials'

export type Sector = 'Residential' | 'Commercial' | 'Hospitality'

/** A photograph plus the alt text that describes it in context. */
export interface Photo {
  name: ImageName
  alt: string
  /** CSS object-position, for crops where the subject is off-centre. */
  position?: string
}

export interface PlanRoom {
  label: string
  /** Position of the key number, in drawing units (the sheet is 240 by 160). */
  x: number
  y: number
}

/** A floor plan described as SVG path data, so it can be drawn at any size. */
export interface Plan {
  walls: string
  details: string
  rooms: PlanRoom[]
}

export interface ProjectMaterial {
  id: MaterialId
  use: string
}

export interface Project {
  slug: string
  name: string
  category: string
  sector: Sector
  location: string
  year: number
  area: string
  summary: string
  overview: string[]
  concept: { title: string; body: string[] }
  materials: ProjectMaterial[]
  /** Two crops of the same project, so layouts can mix image ratios. */
  cover: { landscape: Photo; portrait: Photo }
  gallery: Photo[]
  plan: Plan
}

export interface Service {
  id: string
  name: string
  summary: string
  description: string[]
  includes: string[]
  outcome: string
  image: Photo
}

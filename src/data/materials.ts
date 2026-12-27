import type { ImageName } from './images.generated'

/** A shared sample library. Projects refer to samples by id. */
export const materials = {
  travertine: { name: 'Travertine', image: 'mat-travertine' },
  oak: { name: 'Brushed oak', image: 'mat-oak' },
  linen: { name: 'Washed linen', image: 'mat-linen' },
  plaster: { name: 'Lime plaster', image: 'mat-plaster' },
  brass: { name: 'Unlacquered brass', image: 'mat-brass' },
  earth: { name: 'Rammed earth', image: 'mat-earth' },
  terrazzo: { name: 'Ground terrazzo', image: 'mat-terrazzo' },
  concrete: { name: 'Cast concrete', image: 'mat-concrete' },
  limestone: { name: 'Honed limestone', image: 'mat-limestone' },
  walnut: { name: 'Oiled walnut', image: 'mat-walnut' },
  terracotta: { name: 'Handmade terracotta', image: 'mat-terracotta' },
  paper: { name: 'Handmade paper', image: 'mat-paper' },
  steel: { name: 'Blackened steel', image: 'mat-steel' },
} as const satisfies Record<string, { name: string; image: ImageName }>

export type MaterialId = keyof typeof materials

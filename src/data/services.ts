import type { Service } from './types'

export const services: Service[] = [
  {
    id: 'architecture',
    name: 'Architecture',
    summary: 'New houses, extensions and small public buildings, from first site walk to handover.',
    description: [
      'We begin outdoors. Where the sun lands in February, which wall takes the weather, what the neighbours can see: these decide more about a building than any reference image.',
      'From there we draw, model and test until the plan feels inevitable, then stay with the project through consents, tender and construction.',
    ],
    includes: [
      'Site and feasibility study',
      'Concept and schematic design',
      'Planning and permit drawings',
      'Construction documentation',
      'Tender support and site visits',
    ],
    outcome: 'A complete, buildable set of drawings, and an architect on site when decisions are made.',
    image: {
      name: 'service-architecture',
      alt: 'White card model of a house raised above a pool, with a small figure on the steps',
    },
  },
  {
    id: 'interior-design',
    name: 'Interior Design',
    summary: 'Rooms composed around light, touch and the way you actually live or work.',
    description: [
      'An interior is experienced with the hand as much as the eye. We choose a small number of materials, use them generously, and detail the places where they meet.',
      'Joinery, lighting and furniture are designed together, so nothing arrives at the end as decoration.',
    ],
    includes: [
      'Material and colour palette',
      'Bespoke joinery design',
      'Lighting design',
      'Furniture selection and layout',
      'Specification and procurement',
    ],
    outcome: 'A room-by-room specification with samples you can hold before anything is ordered.',
    image: {
      name: 'service-interiors',
      alt: 'Fabric swatches and sketches beside a glass vase on a stone table',
      position: '30% 70%',
    },
  },
  {
    id: 'spatial-planning',
    name: 'Spatial Planning',
    summary: 'Making the space you already have work harder, before you build more of it.',
    description: [
      'Often the most valuable thing we can draw is a wall that is no longer there. We study how people move through a building, where they pause and what gets in their way.',
      'It is a short, focused service. It suits owners weighing up a purchase, a renovation or a change of use.',
    ],
    includes: [
      'Measured survey',
      'Circulation and daylight study',
      'Two or three plan options',
      'Furniture and storage layouts',
      'Outline budget and phasing',
    ],
    outcome: 'A clear recommended plan, with the reasoning and rough costs behind it.',
    image: {
      name: 'service-planning',
      alt: 'Set square and cutting knife on a dark desk crossed by bands of sunlight',
    },
  },
  {
    id: 'art-direction',
    name: 'Art Direction',
    summary: 'The objects, images and atmosphere that give a finished space its voice.',
    description: [
      'A building is only half the impression a place makes. We help hotels, shops and developers decide what goes on the shelf, on the wall and in the photograph.',
      'The aim is a single point of view that carries from the door handle to the website.',
    ],
    includes: [
      'Visual concept and narrative',
      'Object and artwork curation',
      'Styling for photography',
      'Signage and printed matter',
      'Guidelines for your team',
    ],
    outcome: 'A concise visual guide your team can use long after we have left.',
    image: {
      name: 'service-direction',
      alt: 'Three unglazed clay vases on a concrete plinth in soft daylight',
      position: '50% 75%',
    },
  },
]

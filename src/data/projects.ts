import { plans } from './plans.ts'
import type { Project, Sector } from './types'

export const projects: Project[] = [
  {
    slug: 'casa-solis',
    name: 'Casa Solis',
    category: 'Residential Architecture',
    sector: 'Residential',
    location: 'Comporta, Portugal',
    year: 2024,
    area: '310 m²',
    summary: 'A walled house that turns its back on the road and opens every room to a still, sunlit court.',
    overview: [
      'Casa Solis sits on a flat, exposed plot between pine woods and rice fields. The brief asked for privacy without the feeling of being shut in, and for a house that could be lived in barefoot for most of the year.',
      'A single plastered wall wraps the site. Inside it, living spaces gather around a pool court, while bedrooms look onto smaller planted yards of their own.',
    ],
    concept: {
      title: 'A wall thick enough to live in',
      body: [
        'We treated the boundary as the building. In places the wall is only a wall; elsewhere it swells to hold a stair, a kitchen or a bench in the shade.',
        'Openings are few and deliberate. By mid-morning the sun reaches the water and sends light up onto the ceilings, so the rooms never need to face the street.',
      ],
    },
    materials: [
      { id: 'plaster', use: 'Walls inside and out, tinted with local sand' },
      { id: 'travertine', use: 'Court paving, stair and kitchen worktop' },
      { id: 'oak', use: 'Kitchen joinery and internal doors' },
      { id: 'linen', use: 'Curtains to the court' },
    ],
    cover: {
      landscape: {
        name: 'casa-solis-pool',
        alt: 'Pool court enclosed by sand-coloured plaster walls, with a potted oleander in the corner',
        position: '50% 60%',
      },
      portrait: {
        name: 'casa-solis-stair',
        alt: 'Pale stone stair rising through a plastered opening to a landing with a single vase',
      },
    },
    gallery: [
      { name: 'casa-solis-stair', alt: 'Pale stone stair rising through a plastered opening' },
      { name: 'casa-solis-kitchen', alt: 'Oak kitchen with open shelves against a grey plaster wall' },
      { name: 'casa-solis-court', alt: 'Cream rendered facade with a corner ribbon window and planted roof terrace' },
      { name: 'casa-solis-gallery', alt: 'Long gallery with squares of sunlight falling across the stone floor' },
    ],
    plan: plans.casaSolis,
  },
  {
    slug: 'the-quiet-house',
    name: 'The Quiet House',
    category: 'Interior Design',
    sector: 'Residential',
    location: 'Karuizawa, Japan',
    year: 2023,
    area: '142 m²',
    summary: 'An interior pared back to timber, paper and shadow for a couple who work from home.',
    overview: [
      'The owners had lived in the house for eleven years and could no longer hear themselves think in it. They wanted fewer things, better placed, and a room for each kind of silence.',
      'We kept the structure and removed almost everything else. Storage moved into the depth of the walls, and the furniture dropped low so the eye settles near the garden.',
    ],
    concept: {
      title: 'Rooms measured in shadow',
      body: [
        'Instead of lighting the house evenly, we let it fall away. A round window holds the brightest point; the surrounding walls are dark enough to give it weight.',
        'Each room has one object to look at and one place to sit. Everything else is behind a door.',
      ],
    },
    materials: [
      { id: 'walnut', use: 'Low table and wide floorboards' },
      { id: 'paper', use: 'Sliding screens and lamp shades' },
      { id: 'plaster', use: 'Walls, burnished by hand' },
      { id: 'linen', use: 'Bedding and full-height curtains' },
    ],
    cover: {
      landscape: {
        name: 'quiet-house-window',
        alt: 'Low timber table and woven floor cushions beside a large round window',
      },
      portrait: {
        name: 'quiet-house-desk',
        alt: 'Slim timber desk and shelf fixed to a plaster wall, with one chair',
        position: '50% 80%',
      },
    },
    gallery: [
      { name: 'quiet-house-table', alt: 'Bare branches in a ceramic vase in front of a sheer curtain' },
      { name: 'quiet-house-bedroom', alt: 'White bedroom with an upholstered bed and pale timber floor' },
      { name: 'quiet-house-desk', alt: 'Slim timber desk and shelf fixed to a plaster wall' },
      { name: 'quiet-house-bedside', alt: 'Dried stem in a dark bottle on a bedside ledge' },
    ],
    plan: plans.quietHouse,
  },
  {
    slug: 'atelier-residence',
    name: 'Atelier Residence',
    category: 'Residential Renovation',
    sector: 'Residential',
    location: 'Paris, France',
    year: 2022,
    area: '186 m²',
    summary: 'A nineteenth-century apartment returned to its original proportions, then gently brought up to date.',
    overview: [
      'Decades of partitions had cut the apartment into nine small rooms. Behind them, the original doorways still lined up from the street to the courtyard.',
      'We cleared the later walls, repaired the oak floor board by board, and let the old sequence of rooms do the work again.',
    ],
    concept: {
      title: 'Follow the doors',
      body: [
        'The enfilade, a straight run of aligned doorways, was the best idea in the building. Every decision protects it: no furniture on the axis, no door that swings across it.',
        'New elements are plainly new. They stand slightly away from the old plaster, so the next owner can tell which century is which.',
      ],
    },
    materials: [
      { id: 'oak', use: 'Restored herringbone floor' },
      { id: 'plaster', use: 'Repaired cornices and panelling' },
      { id: 'steel', use: 'New light fittings and table frame' },
      { id: 'brass', use: 'Door furniture, left to age' },
    ],
    cover: {
      landscape: {
        name: 'atelier-residence-dining',
        alt: 'Dining room with herringbone floor, tall windows and a dark branching chandelier',
        position: '50% 60%',
      },
      portrait: {
        name: 'atelier-residence-enfilade',
        alt: 'View through a panelled doorway into a pale sitting room with a parquet floor',
        position: '50% 60%',
      },
    },
    gallery: [
      { name: 'atelier-residence-enfilade', alt: 'View through a panelled doorway into a pale sitting room' },
      { name: 'atelier-residence-library', alt: 'White room with a dark timber fireplace and a woven chair' },
      { name: 'atelier-residence-salon', alt: 'Low sideboard and armchair in a room washed with afternoon light' },
      { name: 'atelier-residence-floor', alt: 'Sunlight from an open window falling across a herringbone floor' },
    ],
    plan: plans.atelierResidence,
  },
  {
    slug: 'form-and-field',
    name: 'Form & Field',
    category: 'Commercial Interior',
    sector: 'Commercial',
    location: 'Copenhagen, Denmark',
    year: 2024,
    area: '260 m²',
    summary: 'A shop, canteen and workroom for a clothing label, held together by one continuous timber lining.',
    overview: [
      'Form & Field make workwear in small runs. Their shop needed to sell clothes in the morning, serve lunch at noon and host fittings by the evening, all in one long, narrow unit.',
      'A ribbed timber wall runs the full depth of the space. It hides stock, changing rooms and a small kitchen, and leaves the floor free.',
    ],
    concept: {
      title: 'One wall, many jobs',
      body: [
        'We drew the lining as if it were a piece of clothing: a simple outside, with pockets where they are useful. It curves at the corners so that customers are led through without signs.',
        'Seating is loose and light enough to be moved by one person, so the room can change its purpose in ten minutes.',
      ],
    },
    materials: [
      { id: 'oak', use: 'Ribbed wall lining and stools' },
      { id: 'terrazzo', use: 'Floor throughout' },
      { id: 'linen', use: 'Seat pads and fitting-room curtains' },
      { id: 'limestone', use: 'Kitchen counter' },
    ],
    cover: {
      landscape: {
        name: 'form-field-benches',
        alt: 'Pale room with built-in perimeter benches and solid timber stools',
      },
      portrait: {
        name: 'form-field-hall',
        alt: 'Long dining hall lined with vertical timber battens, with rows of tables and stools',
      },
    },
    gallery: [
      { name: 'form-field-shop', alt: 'Shop floor with curved timber display units and slatted screens' },
      { name: 'form-field-hall', alt: 'Long hall lined with vertical timber battens' },
      { name: 'form-field-rail', alt: 'Two pale garments on a slender rail above a round stone' },
      { name: 'form-field-counter', alt: 'Curved timber kitchen niche with a veined stone splashback' },
      { name: 'form-field-battens', alt: 'Curving wall of fine vertical timber battens' },
    ],
    plan: plans.formField,
  },
  {
    slug: 'terra-retreat',
    name: 'Terra Retreat',
    category: 'Hospitality',
    sector: 'Hospitality',
    location: 'Skoura, Morocco',
    year: 2025,
    area: '1,850 m²',
    summary: 'Fourteen rooms in thick earth walls, arranged like a small village around water and palms.',
    overview: [
      'The site is an old palm grove on the edge of the desert. Summer days pass forty degrees and winter nights approach freezing, so the building had to do more than look the part.',
      'Walls up to sixty centimetres thick store the cool of the night. Lanes between the rooms are narrow enough to stay in shade, and open suddenly onto courts with water.',
    ],
    concept: {
      title: 'Cool by construction',
      body: [
        'Before drawing a single elevation we studied the older houses nearby: small openings, deep reveals, roofs used after dark. Terra Retreat borrows their logic more than their appearance.',
        'Guests move from glare to shade to water. Each threshold is a few degrees cooler than the last, and you feel the plan on your skin.',
      ],
    },
    materials: [
      { id: 'earth', use: 'Load-bearing walls, dug on site' },
      { id: 'terracotta', use: 'Floors in rooms and lanes' },
      { id: 'plaster', use: 'Bathrooms, sealed with olive soap' },
      { id: 'walnut', use: 'Doors, shutters and furniture' },
    ],
    cover: {
      landscape: {
        name: 'terra-retreat-court',
        alt: 'Earth-walled buildings stepping down to a pool among tall palms',
        position: '50% 60%',
      },
      portrait: {
        name: 'terra-retreat-arch',
        alt: 'Dark arched room framing a clay jar and open desert beyond',
        position: '50% 70%',
      },
    },
    gallery: [
      { name: 'terra-retreat-pool', alt: 'Long pool in a courtyard with small trees and a timber balcony' },
      { name: 'terra-retreat-deck', alt: 'Daybed on a timber deck beside a plunge pool at sunset' },
      { name: 'terra-retreat-arch', alt: 'Dark arched room framing a clay jar and open desert beyond' },
      { name: 'terra-retreat-bath', alt: 'Stone trough basin below a wide window in an ochre plaster wall' },
    ],
    plan: plans.terraRetreat,
  },
  {
    slug: 'the-limestone-house',
    name: 'The Limestone House',
    category: 'Residential Architecture',
    sector: 'Residential',
    location: 'Ostuni, Italy',
    year: 2023,
    area: '420 m²',
    summary: 'A family house of pale, heavy volumes that seem to float above a garden and a long pool.',
    overview: [
      'Three generations share this house for part of every year. They wanted to be together at lunch and out of earshot by the afternoon.',
      'The ground floor is almost entirely open, with one long room between garden and pool. Above it, a closed stone-coloured volume holds the bedrooms and casts the terrace into shade.',
    ],
    concept: {
      title: 'Heavy above, open below',
      body: [
        'Stone buildings usually sit solidly on the ground. We reversed the expectation: the mass is lifted, and family life happens in the cool space underneath.',
        'A second, smaller building stands at the end of a reflecting pool. It is a studio in the winter and a guest house in August.',
      ],
    },
    materials: [
      { id: 'limestone', use: 'Terraces, floors and garden walls' },
      { id: 'concrete', use: 'Upper volume, board-marked and pale' },
      { id: 'oak', use: 'Windows and entrance doors' },
      { id: 'steel', use: 'Slim columns and taps' },
    ],
    cover: {
      landscape: {
        name: 'limestone-house-garden',
        alt: 'Pale cantilevered house above an open terrace, with a planted garden and pool in front',
        position: '50% 55%',
      },
      portrait: {
        name: 'limestone-house-pool',
        alt: 'Small pale building with a dark doorway reflected in a long garden pool',
      },
    },
    gallery: [
      { name: 'limestone-house-pool', alt: 'Small pale building with a dark doorway reflected in a garden pool' },
      { name: 'limestone-house-corner', alt: 'White stone volumes with a square opening, standing in still water' },
      { name: 'limestone-house-steps', alt: 'Broad stone steps rising past ornamental grasses to the house' },
      { name: 'limestone-house-bath', alt: 'Freestanding bath and black tap against a bare plaster wall' },
    ],
    plan: plans.limestoneHouse,
  },
  {
    slug: 'kiln-room',
    name: 'Kiln Room',
    category: 'Restaurant Interior',
    sector: 'Hospitality',
    location: 'Melbourne, Australia',
    year: 2022,
    area: '340 m²',
    summary: 'A wood-fired restaurant in a former pottery, warm in colour and deliberately low in light.',
    overview: [
      'The building made tableware for sixty years before it stood empty. The kitchen now occupies the old firing room, and everything on the menu passes through its oven.',
      'We kept the scorched ceiling and worked beneath it, using timber screens to break a cavernous room into tables that feel like corners.',
    ],
    concept: {
      title: 'Seated by the fire',
      body: [
        'Light levels rise towards the oven and fall away from it, so diners always know where the heat is. The best table is wherever you happen to be facing it.',
        'Screens are open enough to hear the room and closed enough to forget the next table.',
      ],
    },
    materials: [
      { id: 'terracotta', use: 'Tiled oven wall, fired nearby' },
      { id: 'walnut', use: 'Tables and screens' },
      { id: 'brass', use: 'Wall lights and rails' },
      { id: 'steel', use: 'Kitchen counter and hoods' },
    ],
    cover: {
      landscape: {
        name: 'kiln-room-dining',
        alt: 'Warmly lit restaurant with timber chairs, block floor and hexagonal ceiling panels',
        position: '50% 65%',
      },
      portrait: {
        name: 'kiln-room-lamp',
        alt: 'Corner table under a looping pendant lamp against a bare plaster wall',
      },
    },
    gallery: [
      { name: 'kiln-room-threshold', alt: 'Glimpse of the dining room and tiled wall through a doorway' },
      { name: 'kiln-room-banquette', alt: 'Leather banquettes, green tile and a pale timber partition' },
      { name: 'kiln-room-lamp', alt: 'Corner table under a looping pendant lamp' },
      { name: 'kiln-room-screen', alt: 'Set table seen between heavy vertical timbers' },
    ],
    plan: plans.kilnRoom,
  },
  {
    slug: 'paper-court',
    name: 'Paper Court',
    category: 'Gallery & Workspace',
    sector: 'Commercial',
    location: 'Antwerp, Belgium',
    year: 2021,
    area: '980 m²',
    summary: 'A print archive with public galleries and studios, planned around north light.',
    overview: [
      'Works on paper fade, so archives tend to be dark. Paper Court needed to protect a fragile collection and still feel like somewhere you would choose to spend an afternoon.',
      'Stores sit at the centre of the plan, where there is no daylight at all. Galleries and studios wrap around them and take their light from above, facing north.',
    ],
    concept: {
      title: 'Light without sun',
      body: [
        'Deep ceiling scoops admit daylight and turn it twice before it reaches a wall. The rooms change with the weather, but direct sun never touches a print.',
        'Colour is left to the collection. The building stays white, grey and timber, and gets quieter as you approach the work.',
      ],
    },
    materials: [
      { id: 'concrete', use: 'Stair and structural walls' },
      { id: 'oak', use: 'Reading room panelling' },
      { id: 'terrazzo', use: 'Gallery floors' },
      { id: 'steel', use: 'Display rails and plan chests' },
    ],
    cover: {
      landscape: {
        name: 'paper-court-hall',
        alt: 'Open meeting hall with a long timber wall, slatted ceiling and black pendant lights',
        position: '40% 50%',
      },
      portrait: {
        name: 'paper-court-gallery',
        alt: 'Tall white gallery with curved ceiling scoops and a doorway framing further rooms',
      },
    },
    gallery: [
      { name: 'paper-court-gallery', alt: 'Tall white gallery with curved ceiling scoops' },
      { name: 'paper-court-stair', alt: 'Curved white stair wrapped around a pale concrete wall' },
      { name: 'paper-court-studio', alt: 'Workspace with a large gridded window onto dense planting' },
      { name: 'paper-court-passage', alt: 'White passage leading towards a patterned gallery wall' },
    ],
    plan: plans.paperCourt,
  },
]

export const sectors: Sector[] = ['Residential', 'Commercial', 'Hospitality']

export function getProject(slug: string | undefined): Project | undefined {
  return projects.find((project) => project.slug === slug)
}

/** Previous and next projects, wrapping around at both ends. */
export function getNeighbours(slug: string): { previous: Project; next: Project } {
  const index = projects.findIndex((project) => project.slug === slug)
  const count = projects.length
  return {
    previous: projects[(index - 1 + count) % count],
    next: projects[(index + 1) % count],
  }
}

function pick(...slugs: string[]): Project[] {
  return slugs.flatMap((slug) => getProject(slug) ?? [])
}

/** The home page leads with three projects and lists the others as an index. */
export const featuredProjects = pick('casa-solis', 'the-limestone-house', 'terra-retreat')
export const selectedProjects = projects.filter((project) => !featuredProjects.includes(project))

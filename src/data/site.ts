export const site = {
  name: 'Atelier Noma',
  tagline: 'Architecture and interiors',
  // ".example" is a reserved domain, so nothing sent here can reach a real inbox.
  email: 'studio@ateliernoma.example',
  conceptNote:
    'Atelier Noma is a fictional studio, created as a portfolio concept. The projects, people and testimonials are invented.',
} as const

export const navigation = [
  { label: 'Projects', to: '/projects/' },
  { label: 'Studio', to: '/studio/' },
  { label: 'Services', to: '/services/' },
  { label: 'Contact', to: '/contact/' },
] as const

/** Placeholders: point these at real profiles before using the site for a real studio. */
export const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/' },
  { label: 'Pinterest', href: 'https://www.pinterest.com/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
] as const

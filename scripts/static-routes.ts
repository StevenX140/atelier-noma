import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import type { Plugin, ResolvedConfig } from 'vite'
import { images } from '../src/data/images.generated.ts'
import { HERO_SIZES, notFoundMeta, routes, type RouteMeta } from '../src/data/routes.ts'

const HEAD_MARKER = /<!-- route-head:.*?-->/s

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/**
 * GitHub Pages is a plain file server: it can only answer for files that exist.
 * This plugin writes a real index.html for every route, each with its own title,
 * description and social tags. Deep links, reloads and link previews therefore
 * work without a server. It also writes 404.html, sitemap.xml and robots.txt.
 */
export function staticRoutes(siteUrl: string): Plugin {
  let config: ResolvedConfig
  const absolute = (file: string) => `${siteUrl}${config.base}${file.replace(/^\//, '')}`

  function head(meta: Omit<RouteMeta, 'path'> & { path?: string }, fonts: string[] = []) {
    const title = escape(meta.title)
    const description = escape(meta.description)
    const tags = [
      `<title>${title}</title>`,
      `<meta name="description" content="${description}" />`,
      `<meta property="og:site_name" content="Atelier Noma" />`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:title" content="${title}" />`,
      `<meta property="og:description" content="${description}" />`,
      `<meta property="og:image" content="${absolute('og-image.jpg')}" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta property="og:image:alt" content="Concrete hall crossed by long bands of sunlight" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
    ]
    if (meta.path) {
      tags.push(
        `<meta property="og:url" content="${absolute(meta.path)}" />`,
        `<link rel="canonical" href="${absolute(meta.path)}" />`,
      )
    } else {
      tags.push(`<meta name="robots" content="noindex" />`)
    }
    for (const font of fonts) {
      tags.push(`<link rel="preload" href="${config.base}${font}" as="font" type="font/woff2" crossorigin />`)
    }
    if (meta.hero) {
      const srcset = images[meta.hero].widths
        .map((width) => `${config.base}images/${meta.hero}-${width}.avif ${width}w`)
        .join(', ')
      tags.push(
        `<link rel="preload" as="image" type="image/avif" imagesrcset="${srcset}" imagesizes="${HERO_SIZES}" fetchpriority="high" />`,
      )
    }
    return tags.join('\n    ')
  }

  return {
    name: 'static-routes',
    configResolved(resolved) {
      config = resolved
    },
    // `npm run dev` serves one HTML file, so it gets the home page's metadata.
    transformIndexHtml: {
      order: 'post',
      handler: (html, context) => (context.server ? html.replace(HEAD_MARKER, head(routes[0])) : html),
    },
    async writeBundle(_options, bundle) {
      const out = path.resolve(config.root, config.build.outDir)
      const fonts = Object.keys(bundle).filter((file) => file.endsWith('.woff2'))
      const template = await readFile(path.join(out, 'index.html'), 'utf8')
      if (!HEAD_MARKER.test(template)) throw new Error('index.html is missing the route-head comment')

      const write = async (file: string, content: string) => {
        const target = path.join(out, file)
        await mkdir(path.dirname(target), { recursive: true })
        await writeFile(target, content)
      }
      const page = (meta: Parameters<typeof head>[0]) => template.replace(HEAD_MARKER, () => head(meta, fonts))

      await Promise.all([
        ...routes.map((route) => write(`${route.path.slice(1)}index.html`, page(route))),
        write('404.html', page(notFoundMeta)),
        write(
          'sitemap.xml',
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
            .map((route) => `  <url><loc>${absolute(route.path)}</loc></url>`)
            .join('\n')}\n</urlset>\n`,
        ),
        write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${absolute('sitemap.xml')}\n`),
      ])
    },
  }
}

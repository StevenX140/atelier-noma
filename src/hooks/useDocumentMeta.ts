import { useEffect } from 'react'
import { getRouteMeta } from '../data/routes'

function setAttribute(selector: string, attribute: string, value: string) {
  document.head.querySelector(selector)?.setAttribute(attribute, value)
}

/** Keeps the head in step with client-side navigation. The first load comes from static HTML. */
export function useDocumentMeta(pathname: string) {
  useEffect(() => {
    const { title, description } = getRouteMeta(pathname)
    document.title = title
    setAttribute('meta[name="description"]', 'content', description)
    setAttribute('meta[property="og:title"]', 'content', title)
    setAttribute('meta[property="og:description"]', 'content', description)
    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (canonical) {
      const origin = new URL(canonical.href).origin
      const base = import.meta.env.BASE_URL.replace(/\/$/, '')
      canonical.href = `${origin}${base}${pathname}`
      setAttribute('meta[property="og:url"]', 'content', canonical.href)
    }
  }, [pathname])
}

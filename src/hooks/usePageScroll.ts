import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react'
import { useLocation, type NavigationType } from 'react-router'
import { scrollMemory } from '../lib/scrollMemory'

let isFirstPage = true

/**
 * Does what a browser does on a normal page load, for client-side navigation:
 * starts new pages at the top, restores the position on Back, follows #hashes,
 * and moves keyboard and screen reader focus to the new content.
 */
export function usePageScroll(main: RefObject<HTMLElement | null>, navigationType: NavigationType) {
  const { key, hash } = useLocation()
  const isNewPage = useRef(true)

  useLayoutEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null
    const arrived = isNewPage.current
    isNewPage.current = false

    // React Router gives every entry it did not create the key "default", such as a #hash typed
    // into the address bar. Its saved position may belong to another entry, so prefer the target.
    const saved = target && key === 'default' ? undefined : scrollMemory.read(key)

    if (navigationType === 'POP' && !isFirstPage && (saved !== undefined || !target)) {
      window.scrollTo({ top: saved ?? 0, behavior: 'instant' })
    } else if (target) {
      target.scrollIntoView({ behavior: arrived ? 'instant' : 'auto' })
      target.focus({ preventScroll: true })
      // Text reflows when the web fonts arrive, so a deep link needs aligning again.
      if (isFirstPage) void document.fonts.ready.then(() => target.scrollIntoView({ behavior: 'instant' }))
      isFirstPage = false
      return
    } else if (arrived) {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }

    if (arrived && !isFirstPage) main.current?.focus({ preventScroll: true })
    isFirstPage = false
  }, [key, hash, main, navigationType])

  useEffect(() => {
    const save = () => scrollMemory.save(key, window.scrollY)
    window.addEventListener('scroll', save, { passive: true })
    return () => window.removeEventListener('scroll', save)
  }, [key])
}

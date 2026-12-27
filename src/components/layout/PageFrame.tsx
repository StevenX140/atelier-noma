import { useRef } from 'react'
import { Outlet, useLocation, type NavigationType } from 'react-router'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'
import { usePageScroll } from '../../hooks/usePageScroll'
import { Footer } from './Footer'

/** Everything each page shares: main landmark, footer, scroll position and metadata. */
export function PageFrame({ navigationType }: { navigationType: NavigationType }) {
  const main = useRef<HTMLElement>(null)
  const { pathname } = useLocation()
  useDocumentMeta(pathname)
  usePageScroll(main, navigationType)

  return (
    <>
      <main id="main" ref={main} tabIndex={-1} className="pt-(--header)">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

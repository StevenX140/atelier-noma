import { X } from 'lucide-react'
import * as m from 'motion/react-m'
import { useEffect, useRef } from 'react'
import { NavLink } from 'react-router'
import { navigation, site } from '../../data/site'
import { ease, rise, stagger } from '../../lib/motion'
import { Wordmark } from './Wordmark'

/*
 * A native modal dialog: the browser keeps focus inside it, makes the page behind
 * inert and handles Escape. Motion only adds the sliding panel.
 */
interface MobileMenuProps {
  onClose: () => void
  onNavigate: () => void
}

export function MobileMenu({ onClose, onNavigate }: MobileMenuProps) {
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const element = dialog.current
    element?.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      element?.close()
      document.documentElement.style.overflow = ''
    }
  }, [])

  // The inline menu takes over on wide screens, for example after rotating a tablet.
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 1024px)')
    wide.addEventListener('change', onClose)
    return () => wide.removeEventListener('change', onClose)
  }, [onClose])

  return (
    <m.dialog
      ref={dialog}
      aria-label="Menu"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-sand text-charcoal backdrop:bg-transparent"
      initial={{ x: '100%' }}
      animate={{ x: 0, transition: { duration: 0.5, ease: ease.wall } }}
      exit={{ x: '100%', transition: { duration: 0.35, ease: ease.wall } }}
    >
      <div className="shell flex min-h-full flex-col pb-10">
        <div className="flex h-(--header) shrink-0 items-center justify-between">
          <Wordmark className="text-[1.375rem]" />
          <button
            type="button"
            onClick={onClose}
            className="-mr-3 inline-flex min-h-11 items-center gap-3 px-3 font-medium"
          >
            Close
            <X aria-hidden="true" strokeWidth={1.5} className="size-6" />
          </button>
        </div>

        <m.nav
          aria-label="Mobile"
          className="my-auto py-10"
          variants={stagger(0.06, 0.2)}
          initial="hidden"
          animate="visible"
        >
          <ul>
            {navigation.map((item) => (
              <m.li key={item.to} variants={rise}>
                <NavLink
                  to={item.to}
                  onClick={onNavigate}
                  className="block py-2 font-serif text-[clamp(3rem,15vw,5rem)] leading-[1.1] tracking-tight underline decoration-transparent decoration-1 underline-offset-8 aria-[current=page]:decoration-current"
                >
                  {item.label}
                </NavLink>
              </m.li>
            ))}
          </ul>
        </m.nav>

        <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center self-start">
          <span className="link-line">{site.email}</span>
        </a>
      </div>
    </m.dialog>
  )
}

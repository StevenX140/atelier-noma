import { Menu } from 'lucide-react'
import { AnimatePresence } from 'motion/react'
import { useRef, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { navigation } from '../../data/site'
import { useScrolled } from '../../hooks/useScrolled'
import { MobileMenu } from './MobileMenu'
import { Wordmark } from './Wordmark'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const navigated = useRef(false)
  const scrolled = useScrolled()

  function openMenu() {
    navigated.current = false
    setMenuOpen(true)
  }

  /** Focus goes back to the button after closing, or to the page after following a link. */
  function restoreFocus() {
    const target = navigated.current ? document.getElementById('main') : menuButton.current
    target?.focus({ preventScroll: true })
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b bg-plaster transition-colors duration-200 ${scrolled ? 'border-rule' : 'border-transparent'}`}
    >
      <div className="shell flex h-(--header) items-center justify-between">
        <Link to="/" aria-label="Atelier Noma, home" className="flex min-h-11 items-center">
          <Wordmark className="text-[1.375rem]" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-10">
            {navigation.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className="group flex min-h-11 items-center font-medium"
                >
                  <span className="relative py-1 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-400 after:ease-wall group-hover:after:origin-left group-hover:after:scale-x-100 group-aria-[current=page]:after:scale-x-100">
                    {item.label}
                  </span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={menuButton}
          type="button"
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          onClick={openMenu}
          className="-mr-3 inline-flex min-h-11 items-center gap-3 px-3 font-medium lg:hidden"
        >
          Menu
          <Menu aria-hidden="true" strokeWidth={1.5} className="size-6" />
        </button>
      </div>

      <AnimatePresence onExitComplete={restoreFocus}>
        {menuOpen && (
          <MobileMenu
            onClose={() => setMenuOpen(false)}
            onNavigate={() => {
              navigated.current = true
              setMenuOpen(false)
            }}
          />
        )}
      </AnimatePresence>
    </header>
  )
}

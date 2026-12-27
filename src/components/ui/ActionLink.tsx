import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'

/** Shared by links and buttons, so every filled action looks and responds the same. */
export const actionClass =
  'group/action relative isolate inline-flex min-h-13 items-center gap-4 overflow-hidden bg-charcoal px-7 py-3 text-base font-medium text-paper ' +
  'transition-transform duration-200 ease-settle active:scale-[0.98] ' +
  // On hover a second plane slides in from the left.
  'before:absolute before:inset-0 before:-z-10 before:origin-right before:scale-x-0 before:bg-lichen before:transition-transform before:duration-400 before:ease-wall ' +
  'hover:before:origin-left hover:before:scale-x-100 focus-visible:outline-charcoal'

interface ActionLinkProps {
  to: string
  children: ReactNode
  variant?: 'primary' | 'text'
  className?: string
}

export function ActionLink({ to, children, variant = 'primary', className = '' }: ActionLinkProps) {
  if (variant === 'text') {
    return (
      <Link to={to} className={`inline-flex min-h-11 items-center font-medium ${className}`}>
        <span className="link-line">{children}</span>
      </Link>
    )
  }

  return (
    <Link to={to} className={`${actionClass} ${className}`}>
      {children}
      <ArrowUpRight
        aria-hidden="true"
        strokeWidth={1.5}
        className="size-5 transition-transform duration-300 ease-settle group-hover/action:translate-x-0.5 group-hover/action:-translate-y-0.5"
      />
    </Link>
  )
}

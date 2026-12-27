import { ArrowUp } from 'lucide-react'
import { Link } from 'react-router'
import { navigation, site, socialLinks } from '../../data/site'
import { Wordmark } from '../navigation/Wordmark'

const linkClass = 'inline-flex min-h-11 items-center'

export function Footer() {
  return (
    <footer className="bg-charcoal text-plaster">
      <div className="shell pt-20 pb-8 lg:pt-28">
        <div className="grid-12 gap-y-14">
          <div className="col-span-12 lg:col-span-6">
            <Wordmark className="text-heading" />
            <p className="mt-5 max-w-[34ch] text-rule">
              Architecture and interiors that bring together material, light and human experience.
            </p>
            <a href={`mailto:${site.email}`} className={`${linkClass} mt-6 text-lead`}>
              <span className="link-line">{site.email}</span>
            </a>
          </div>

          <nav aria-label="Footer" className="col-span-6 lg:col-span-3">
            <h2 className="mb-3 text-lead">Explore</h2>
            <ul>
              {[...navigation, { label: 'Image credits', to: '/credits/' }].map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={linkClass}>
                    <span className="link-quiet">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-6 lg:col-span-3">
            <h2 className="mb-3 text-lead">Follow</h2>
            <ul>
              {socialLinks.map((item) => (
                <li key={item.href}>
                  <a href={item.href} target="_blank" rel="noreferrer" className={linkClass}>
                    <span className="link-quiet">{item.label}</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-wrap items-end justify-between gap-x-12 gap-y-6 border-t border-umber pt-6 text-small text-rule">
          <p>© {new Date().getFullYear()} Atelier Noma</p>
          <p className="max-w-[62ch] flex-1 basis-80">{site.conceptNote}</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0 })}
            className="group inline-flex min-h-11 items-center gap-3 text-plaster"
          >
            Back to top
            <ArrowUp
              aria-hidden="true"
              strokeWidth={1.5}
              className="size-5 transition-transform duration-300 ease-settle group-hover:-translate-y-1"
            />
          </button>
        </div>
      </div>
    </footer>
  )
}

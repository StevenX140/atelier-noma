import { Link } from 'react-router'
import { services } from '../../data/services'
import { ActionLink } from '../ui/ActionLink'
import { Reveal } from '../ui/Reveal'
import { RevealText } from '../ui/RevealText'

export function ServicesOverview() {
  return (
    <section aria-labelledby="services-title" className="shell section-y grid-12 gap-y-14">
      <div className="col-span-12 lg:col-span-4">
        <div className="lg:sticky lg:top-32">
          <RevealText id="services-title" lines={['Four ways', 'to work', 'together']} className="text-title" />
          <ActionLink to="/services/" variant="text" className="mt-6">
            What each service includes
          </ActionLink>
        </div>
      </div>
      <ul className="col-span-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:col-span-7 lg:col-start-6 lg:gap-y-24">
        {services.map((service, index) => (
          // The second column hangs lower, so the four read as a composition and not a table.
          <li key={service.id} className={index % 2 ? 'lg:translate-y-20' : ''}>
            <Reveal className="group relative border-t border-stone pt-5">
              <h3 className="text-heading">
                <Link
                  to={`/services/#${service.id}`}
                  className="after:absolute after:inset-0 after:-bottom-4"
                >
                  <span className="bg-linear-to-r from-charcoal to-charcoal bg-[length:0_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-500 ease-wall group-hover:bg-[length:100%_1px]">
                    {service.name}
                  </span>
                </Link>
              </h3>
              <p className="mt-4 max-w-[34ch] text-umber">{service.summary}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}

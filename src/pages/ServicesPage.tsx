import { ContactCta } from '../components/sections/ContactCta'
import { PageIntro } from '../components/sections/PageIntro'
import { Reveal } from '../components/ui/Reveal'
import { RevealImage } from '../components/ui/RevealImage'
import { RevealText } from '../components/ui/RevealText'
import { services } from '../data/services'

export default function ServicesPage() {
  return (
    <>
      <PageIntro title={['Services']}>
        <p>
          Take one, or let them overlap. Most projects begin with a conversation about space and end up
          touching all four.
        </p>
      </PageIntro>

      {services.map((service, index) => {
        const mirrored = index % 2 === 1
        return (
          <section
            key={service.id}
            id={service.id}
            tabIndex={-1}
            aria-labelledby={`${service.id}-title`}
            className={`outline-none ${mirrored ? 'plane-paper' : ''}`}
          >
            <div className="shell section-y grid-12 gap-y-12">
              <RevealImage
                photo={service.image}
                sizes="(min-width: 1024px) 42vw, 100vw"
                priority={index === 0}
                towards={mirrored ? 'left' : 'right'}
                frameClassName={`col-span-12 aspect-4/3 self-start lg:sticky lg:top-28 lg:col-span-5 lg:aspect-4/5 lg:max-h-[calc(100svh-9rem)] lg:w-full ${
                  mirrored ? 'lg:order-2 lg:col-start-8' : ''
                }`}
              />
              <div className={`col-span-12 lg:col-span-6 ${mirrored ? '' : 'lg:col-start-7'}`}>
                <RevealText id={`${service.id}-title`} lines={[service.name]} className="text-title" />
                <p className="mt-6 max-w-[40ch] font-serif text-lead">{service.summary}</p>
                <Reveal className="mt-8 max-w-[58ch] space-y-5">
                  {service.description.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </Reveal>
                <h3 className="mt-12 text-lead">What it includes</h3>
                <ul className="mt-4 max-w-[36rem]">
                  {service.includes.map((item) => (
                    <li key={item} className="border-t border-rule py-3">
                      {item}
                    </li>
                  ))}
                </ul>
                <h3 className="mt-10 text-lead">What you receive</h3>
                <p className="mt-3 max-w-[48ch] text-umber">{service.outcome}</p>
              </div>
            </div>
          </section>
        )
      })}

      <ContactCta />
    </>
  )
}

import { ActionLink } from '../ui/ActionLink'
import { Reveal } from '../ui/Reveal'
import { RevealText } from '../ui/RevealText'

export function ContactCta() {
  return (
    <section aria-labelledby="cta-title" className="plane-sand">
      <div className="shell section-y grid-12 items-end gap-y-10">
        <RevealText
          id="cta-title"
          lines={['Have a space in mind?', 'Let’s shape it.']}
          className="col-span-12 text-display lg:col-span-10"
        />
        <Reveal className="col-span-12 lg:col-span-7 lg:col-start-6 lg:mt-6" delay={0.1}>
          <p className="mb-8 max-w-[44ch] text-lead text-umber">
            Tell us where it is and what is not working yet. A few honest sentences are enough to start.
          </p>
          <ActionLink to="/contact/">Start a project</ActionLink>
        </Reveal>
      </div>
    </section>
  )
}

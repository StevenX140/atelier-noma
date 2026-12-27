import { testimonials } from '../../data/testimonials'
import { Reveal } from '../ui/Reveal'
import { RevealText } from '../ui/RevealText'

const placement = [
  'lg:col-span-7 lg:col-start-1',
  'md:col-start-6 lg:col-span-4 lg:col-start-9 lg:mt-40',
  'lg:col-span-6 lg:col-start-3 lg:-mt-8',
]

export function Testimonials() {
  return (
    <section aria-labelledby="words-title" className="shell section-y">
      <div className="grid-12 items-end gap-y-4">
        <RevealText
          id="words-title"
          lines={['What we would', 'hope to hear']}
          className="col-span-12 text-title lg:col-span-8"
        />
        <p className="col-span-12 max-w-[36ch] text-umber lg:col-span-4">
          These testimonials are illustrative. We wrote them for this concept site, and no real client
          is quoted.
        </p>
      </div>
      <div className="grid-12 mt-16 gap-y-14 lg:mt-24">
        {testimonials.map((item, index) => (
          <Reveal key={item.role} className={`col-span-12 md:col-span-8 ${placement[index]}`}>
            <figure className="border-l border-stone pl-6 lg:pl-8">
              <blockquote className="font-serif text-heading text-balance">“{item.quote}”</blockquote>
              <figcaption className="mt-5 text-small text-umber">{item.role}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

import { ContactCta } from '../components/sections/ContactCta'
import { HeroPlane } from '../components/sections/HeroPlane'
import { Reveal } from '../components/ui/Reveal'
import { RevealImage } from '../components/ui/RevealImage'
import { RevealText } from '../components/ui/RevealText'
import { approach, process, values } from '../data/studio'

export default function StudioPage() {
  return (
    <>
      <HeroPlane
        photo={{
          name: 'studio-light',
          alt: 'Vast pale concrete wall with a single narrow flight of stairs',
          position: '70% 70%',
        }}
      >
        <RevealText as="h1" lines={['Quiet buildings,', 'carefully made']} delay={0.35} className="pb-1 text-display" />
      </HeroPlane>

      <section aria-labelledby="philosophy-title" className="shell grid-12 gap-y-10 pt-16 pb-(--section) lg:pt-32">
        <h2 id="philosophy-title" className="col-span-12 text-lead lg:col-span-3">
          Our philosophy
        </h2>
        <div className="col-span-12 lg:col-span-8 lg:col-start-5">
          <p className="font-serif text-heading text-balance lg:text-[clamp(2.25rem,3.2vw,3.5rem)] lg:leading-[1.15]">
            A good room does not ask for your attention. It gives you back your own.
          </p>
          <Reveal className="mt-10 grid gap-6 md:grid-cols-2 md:gap-10">
            <p>
              We believe architecture is mostly background. It frames breakfast, conversation, work and
              rest, and it does this best when it is calm, well proportioned and pleasant to touch.
            </p>
            <p>
              So we spend our time on the things that last: the plan, the light and the material. Style
              tends to follow when those three are right.
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="approach-title" className="shell grid-12 gap-y-14 pb-(--section)">
        <RevealImage
          photo={{ name: 'studio-drawing', alt: 'Hand holding a pen above a drawing at a bright desk' }}
          sizes="(min-width: 1024px) 40vw, 84vw"
          frameClassName="col-span-10 aspect-4/5 lg:col-span-5"
        />
        <div className="col-span-12 lg:col-span-6 lg:col-start-7 lg:self-end">
          <RevealText id="approach-title" lines={['How we approach', 'a design']} className="text-title" />
          <div className="mt-10 space-y-8">
            {approach.map((item) => (
              <Reveal key={item.title} className="grid gap-x-6 gap-y-1 border-t border-rule pt-5 md:grid-cols-[2fr_3fr]">
                <h3 className="text-lead">{item.title}</h3>
                <p className="text-umber">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="process-title" className="plane-paper">
        <div className="shell section-y">
          <div className="grid-12 items-end gap-y-10">
            <RevealText
              id="process-title"
              lines={['From first walk', 'to first winter']}
              className="col-span-12 text-title lg:col-span-6"
            />
            <RevealImage
              photo={{ name: 'studio-section', alt: 'Close view of a timber section model with stacked staircases' }}
              sizes="(min-width: 1024px) 50vw, 100vw"
              frameClassName="col-span-12 aspect-16/9 lg:col-span-6"
              towards="left"
            />
          </div>
          <ol className="mt-16 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:mt-24 lg:grid-cols-5">
            {process.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 0.06} className="border-t border-charcoal pt-4">
                  <h3 className="flex items-baseline justify-between text-heading">
                    {step.title}
                    <span aria-hidden="true" className="text-lead text-umber">
                      {index + 1}
                    </span>
                  </h3>
                  <p className="mt-4 text-small text-umber">{step.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="values-title" className="shell section-y grid-12 gap-y-14">
        <div className="col-span-12 lg:col-span-7">
          <RevealText id="values-title" lines={['What we hold on to']} className="text-title" />
          <dl className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:mt-20 lg:gap-y-16">
            {values.map((value) => (
              <div key={value.title}>
                <dt className="font-serif text-heading">{value.title}</dt>
                <dd className="mt-3 max-w-[36ch] text-umber">{value.body}</dd>
              </div>
            ))}
          </dl>
        </div>
        <RevealImage
          photo={{
            name: 'studio-model',
            alt: 'Small white model of a raised house with a pool, on a pale background',
            position: '55% 50%',
          }}
          sizes="(min-width: 1024px) 33vw, 84vw"
          frameClassName="col-span-10 col-start-3 aspect-4/5 lg:col-span-4 lg:col-start-9 lg:self-end"
        />
      </section>

      <ContactCta />
    </>
  )
}

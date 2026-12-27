import { ActionLink } from '../ui/ActionLink'
import { Reveal } from '../ui/Reveal'
import { RevealImage } from '../ui/RevealImage'
import { RevealText } from '../ui/RevealText'

export function StudioIntro() {
  return (
    <section aria-labelledby="studio-title" className="plane-sand">
      <div className="shell section-y grid-12 items-end gap-y-14">
        <RevealImage
          photo={{
            name: 'studio-shadow',
            alt: 'Window light falling in two bright panes across a bare plaster wall',
          }}
          sizes="(min-width: 1024px) 33vw, 66vw"
          frameClassName="col-span-8 aspect-3/4 lg:col-span-4 lg:col-start-1"
        />
        <div className="col-span-12 lg:col-span-7 lg:col-start-6">
          <RevealText
            id="studio-title"
            lines={['We draw less, and look longer.']}
            className="text-title"
          />
          <Reveal delay={0.1} className="mt-8 grid gap-8 md:grid-cols-2 lg:mt-12">
            <p>
              Atelier Noma is a small studio working between architecture and interiors. We keep it
              small so that the person who listens to you is also the person who draws.
            </p>
            <div>
              <p>
                Our buildings use few materials and simple plans. The richness comes later, from
                weather, daylight and the people who move in.
              </p>
              <ActionLink to="/studio/" variant="text" className="mt-5">
                Meet the studio
              </ActionLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

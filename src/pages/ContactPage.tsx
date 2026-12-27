import { InquiryForm } from '../components/sections/InquiryForm'
import { PageIntro } from '../components/sections/PageIntro'
import { RevealImage } from '../components/ui/RevealImage'
import { site } from '../data/site'

export default function ContactPage() {
  return (
    <>
      <PageIntro title={['Tell us about', 'the place']}>
        <p>
          You do not need a finished brief. An address, a frustration and a rough idea of budget will
          give us plenty to talk about.
        </p>
      </PageIntro>

      <section aria-label="Project inquiry" className="shell grid-12 gap-y-16 pb-(--section)">
        <div className="plane-paper order-2 col-span-12 -mx-(--gutter) px-(--gutter) py-12 lg:order-none lg:col-span-7 lg:mx-0 lg:p-14">
          <h2 className="text-heading">Project inquiry</h2>
          <p className="mt-3 mb-10 max-w-[52ch] text-umber">
            This is a static demo, so the form does not send anything. It prepares an email for you to
            review in your own mail app. All fields are required.
          </p>
          <InquiryForm />
        </div>

        <div className="col-span-12 lg:col-span-4 lg:col-start-9">
          <RevealImage
            photo={{ name: 'contact-wall', alt: 'Plaster wall divided by a sharp diagonal shadow' }}
            sizes="(min-width: 1024px) 33vw, 84vw"
            frameClassName="ml-[16.666%] hidden aspect-4/5 lg:ml-0 lg:block"
            priority
            towards="left"
          />
          <h2 className="text-lead lg:mt-10">Prefer to write directly?</h2>
          <a href={`mailto:${site.email}`} className="mt-1 inline-flex min-h-11 items-center font-medium">
            <span className="link-line">{site.email}</span>
          </a>
          <p className="mt-2 max-w-[38ch] text-small text-umber">
            This is a placeholder address on a reserved domain, so messages sent to it will not arrive.
          </p>
        </div>
      </section>
    </>
  )
}

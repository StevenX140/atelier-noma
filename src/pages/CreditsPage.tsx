import { PageIntro } from '../components/sections/PageIntro'
import { images } from '../data/images.generated'
import { site } from '../data/site'

/** One entry per photographer, with a link to each photograph used. */
function groupByPhotographer() {
  const groups = new Map<string, string[]>()
  for (const { photographer, source } of Object.values(images)) {
    groups.set(photographer, [...(groups.get(photographer) ?? []), source])
  }
  return [...groups].sort(([a], [b]) => a.localeCompare(b))
}

export default function CreditsPage() {
  return (
    <>
      <PageIntro title={['Credits']}>
        <p>
          The places in these photographs are real, and we did not design them. Our thanks go to the
          people who did, and to the photographers below.
        </p>
      </PageIntro>
      <section aria-label="Photographers" className="shell pb-(--section)">
        <p className="mb-12 max-w-[62ch]">
          {site.conceptNote} All photographs come from Unsplash and are used under the Unsplash License.
          The floor plans were drawn for this site.
        </p>
        <ul className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
          {groupByPhotographer().map(([photographer, sources]) => (
            <li key={photographer} className="flex flex-wrap items-center justify-between gap-x-4 border-t border-rule py-1.5">
              <span>{photographer}</span>
              <span className="flex gap-1">
                {sources.map((source, index) => (
                  <a
                    key={source}
                    href={source}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Photo ${index + 1} by ${photographer} on Unsplash (opens in a new tab)`}
                    className="inline-flex min-h-11 min-w-11 items-center justify-end text-small text-umber hover:text-charcoal"
                  >
                    <span className="link-line">{sources.length > 1 ? `Photo ${index + 1}` : 'Photo'}</span>
                  </a>
                ))}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

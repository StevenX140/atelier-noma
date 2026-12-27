import { ActionLink } from '../components/ui/ActionLink'
import { RevealText } from '../components/ui/RevealText'

export default function NotFoundPage() {
  return (
    <section className="shell flex min-h-[calc(100svh-var(--header))] flex-col justify-center py-20">
      <RevealText as="h1" lines={['This door', 'leads nowhere']} className="text-display" />
      <p className="mt-8 mb-10 max-w-[44ch] text-lead text-umber">
        The page may have moved, or the address may contain a typing error.
      </p>
      <div className="flex flex-wrap gap-x-8 gap-y-3">
        <ActionLink to="/">Go to the home page</ActionLink>
        <ActionLink to="/projects/" variant="text">
          See all projects
        </ActionLink>
      </div>
    </section>
  )
}

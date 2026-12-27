import type { ReactNode } from 'react'
import { Reveal } from '../ui/Reveal'
import { RevealText } from '../ui/RevealText'

interface PageIntroProps {
  title: string[]
  children: ReactNode
}

export function PageIntro({ title, children }: PageIntroProps) {
  return (
    <div className="shell grid-12 gap-y-8 pt-16 pb-16 lg:pt-28 lg:pb-24">
      <RevealText as="h1" lines={title} delay={0.1} className="col-span-12 text-display lg:col-span-8" />
      <Reveal delay={0.3} className="col-span-12 max-w-[42ch] self-end text-lead text-umber md:col-span-8 lg:col-span-4">
        {children}
      </Reveal>
    </div>
  )
}

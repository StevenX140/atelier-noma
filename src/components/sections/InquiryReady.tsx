import { useEffect, useRef, useState } from 'react'
import { site } from '../../data/site'
import { inquiryMailto, inquiryText, type Inquiry } from '../../lib/inquiry'
import { actionClass } from '../ui/ActionLink'

interface InquiryReadyProps {
  inquiry: Inquiry
  onEdit: () => void
  onReset: () => void
}

type CopyState = 'idle' | 'copied' | 'failed'

const copyLabel: Record<CopyState, string> = {
  idle: 'Copy message',
  copied: 'Message copied',
  failed: 'Copying was blocked. Select the text above instead.',
}

const secondaryClass = 'inline-flex min-h-11 items-center font-medium'

/** Success state. It says exactly what happened: a draft was prepared and nothing was sent. */
export function InquiryReady({ inquiry, onEdit, onReset }: InquiryReadyProps) {
  const heading = useRef<HTMLHeadingElement>(null)
  const [copyState, setCopyState] = useState<CopyState>('idle')

  // The form has just been replaced, so take focus to the result.
  useEffect(() => heading.current?.focus(), [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(`To: ${site.email}\n\n${inquiryText(inquiry)}`)
      setCopyState('copied')
    } catch {
      setCopyState('failed')
    }
  }

  return (
    <div className="border-l-4 border-lichen pl-5 lg:pl-8">
      <h3 ref={heading} tabIndex={-1} className="text-heading outline-none">
        Your email is ready to review
      </h3>
      <p className="mt-3 max-w-[52ch]">
        Your mail app should have opened with this message. Nothing has been sent yet: it only leaves
        when you press send there.
      </p>
      <pre className="mt-6 max-h-80 overflow-auto bg-plaster p-5 font-sans text-small whitespace-pre-wrap">
        {inquiryText(inquiry)}
      </pre>
      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
        <a href={inquiryMailto(inquiry)} className={actionClass}>
          Open mail app again
        </a>
        <button type="button" onClick={copy} className={secondaryClass}>
          <span className="link-line" role="status">
            {copyLabel[copyState]}
          </span>
        </button>
        <button type="button" onClick={onEdit} className={secondaryClass}>
          <span className="link-line">Edit answers</span>
        </button>
        <button type="button" onClick={onReset} className={secondaryClass}>
          <span className="link-line">Start again</span>
        </button>
      </div>
    </div>
  )
}

import { useRef, useState, type FormEvent } from 'react'
import {
  emptyInquiry,
  inquiryFields,
  inquiryMailto,
  validateInquiry,
  type Inquiry,
  type InquiryField,
} from '../lib/inquiry'

/** State for the inquiry form. Validation rules live in lib/inquiry.ts. */
export function useInquiryForm() {
  const [values, setValues] = useState(emptyInquiry)
  const [touched, setTouched] = useState<Partial<Record<InquiryField, boolean>>>({})
  const [summary, setSummary] = useState<InquiryField[]>([])
  const [prepared, setPrepared] = useState<Inquiry | null>(null)
  const summaryRef = useRef<HTMLDivElement>(null)

  // Errors are derived from the values, so they can never fall out of step with them.
  const allErrors = validateInquiry(values)
  const errorFor = (field: InquiryField) => (touched[field] ? allErrors[field] : undefined)

  function change(field: InquiryField, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
  }

  /** Check a field once the visitor leaves it, but never complain about one they skipped past. */
  function blur(field: InquiryField) {
    if (values[field]) setTouched((current) => ({ ...current, [field]: true }))
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    const invalid = inquiryFields.filter((field) => allErrors[field])
    setSummary(invalid)

    if (invalid.length > 0) {
      setTouched(Object.fromEntries(inquiryFields.map((field) => [field, true])))
      // Wait for the summary to render, then move focus to it.
      requestAnimationFrame(() => summaryRef.current?.focus())
      return
    }
    setPrepared(values)
    window.location.assign(inquiryMailto(values))
  }

  function reset() {
    setValues(emptyInquiry)
    setTouched({})
    setPrepared(null)
  }

  return {
    values,
    allErrors,
    errorFor,
    summary: summary.filter((field) => allErrors[field]),
    summaryRef,
    prepared,
    change,
    blur,
    submit,
    edit: () => setPrepared(null),
    reset,
  }
}

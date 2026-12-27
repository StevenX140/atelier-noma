import type { ReactNode } from 'react'

export const controlClass =
  'block w-full min-h-13 border-b border-stone bg-transparent py-3 text-base text-charcoal ' +
  'transition-colors duration-200 hover:border-charcoal focus:border-charcoal ' +
  'aria-invalid:border-rust aria-invalid:border-b-2'

/** Links a control to its error, so screen readers announce it with the field. */
export function errorProps(id: string, error: string | undefined) {
  return { 'aria-invalid': error ? true : undefined, 'aria-describedby': error ? `${id}-error` : undefined }
}

export function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null
  return (
    <p id={`${id}-error`} className="mt-2 text-small font-medium text-rust">
      {error}
    </p>
  )
}

interface FieldProps {
  id: string
  label: string
  error?: string
  children: ReactNode
}

export function Field({ id, label, error, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="font-medium">
        {label}
      </label>
      {children}
      <FieldError id={id} error={error} />
    </div>
  )
}

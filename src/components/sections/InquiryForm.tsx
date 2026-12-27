import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { useInquiryForm } from '../../hooks/useInquiryForm'
import { MESSAGE_LIMIT, budgetRanges, projectTypes } from '../../lib/inquiry'
import { actionClass } from '../ui/ActionLink'
import { Field, FieldError, controlClass, errorProps } from '../ui/Field'
import { InquiryReady } from './InquiryReady'

export function InquiryForm() {
  const { values, allErrors, errorFor, summary, summaryRef, prepared, change, blur, submit, edit, reset } =
    useInquiryForm()

  if (prepared) {
    return <InquiryReady inquiry={prepared} onEdit={edit} onReset={reset} />
  }

  return (
    <form noValidate onSubmit={submit} className="space-y-9">
      {summary.length > 0 && (
        <div
          ref={summaryRef}
          role="alert"
          tabIndex={-1}
          aria-labelledby="summary-title"
          className="border-l-4 border-rust py-1 pl-5"
        >
          <h3 id="summary-title" className="text-lead">
            {summary.length === 1 ? 'One field needs' : `${summary.length} fields need`} your
            attention
          </h3>
          <ul className="mt-2">
            {summary.map((field) => (
              <li key={field}>
                <a
                  href={`#${field}`}
                  onClick={(event) => {
                    event.preventDefault()
                    document.getElementById(field)?.focus()
                  }}
                  className="inline-flex min-h-8 items-center text-rust underline underline-offset-4"
                >
                  {allErrors[field]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid gap-9 md:grid-cols-2 md:gap-8">
        <Field id="name" label="Name" error={errorFor('name')}>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            value={values.name}
            onChange={(event) => change('name', event.target.value)}
            onBlur={() => blur('name')}
            className={controlClass}
            {...errorProps('name', errorFor('name'))}
          />
        </Field>
        <Field id="email" label="Email" error={errorFor('email')}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(event) => change('email', event.target.value)}
            onBlur={() => blur('email')}
            className={controlClass}
            {...errorProps('email', errorFor('email'))}
          />
        </Field>
      </div>

      <fieldset {...errorProps('projectType', errorFor('projectType'))}>
        <legend className="mb-3 font-medium">Project type</legend>
        <div className="flex flex-wrap gap-2">
          {projectTypes.map((type, index) => (
            <label
              key={type}
              className="inline-flex min-h-11 cursor-pointer items-center border border-stone px-4 transition-colors duration-200 hover:border-charcoal has-checked:border-charcoal has-checked:bg-charcoal has-checked:text-paper has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-charcoal"
            >
              <input
                // The error summary links to the first option.
                id={index === 0 ? 'projectType' : undefined}
                type="radio"
                name="projectType"
                value={type}
                required
                checked={values.projectType === type}
                onChange={() => change('projectType', type)}
                className="sr-only"
              />
              {type}
            </label>
          ))}
        </div>
        <FieldError id="projectType" error={errorFor('projectType')} />
      </fieldset>

      <Field id="budget" label="Budget range" error={errorFor('budget')}>
        <div className="relative">
          <select
            id="budget"
            name="budget"
            required
            value={values.budget}
            onChange={(event) => change('budget', event.target.value)}
            onBlur={() => blur('budget')}
            className={`${controlClass} appearance-none pr-10`}
            {...errorProps('budget', errorFor('budget'))}
          >
            <option value="" disabled>
              Choose a range
            </option>
            {budgetRanges.map((range) => (
              <option key={range}>{range}</option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            strokeWidth={1.5}
            className="pointer-events-none absolute top-1/2 right-1 size-5 -translate-y-1/2"
          />
        </div>
      </Field>

      <Field id="message" label="About the project" error={errorFor('message')}>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          value={values.message}
          onChange={(event) => change('message', event.target.value)}
          onBlur={() => blur('message')}
          className={`${controlClass} resize-y`}
          {...errorProps('message', errorFor('message'))}
        />
        <p className="mt-2 text-small text-umber tabular-nums">
          {values.message.length} of {MESSAGE_LIMIT} characters
        </p>
      </Field>

      <button type="submit" className={actionClass}>
        Prepare email
        <ArrowUpRight aria-hidden="true" strokeWidth={1.5} className="size-5" />
      </button>
    </form>
  )
}

import { site } from '../data/site'

export const projectTypes = [
  'New building',
  'Renovation',
  'Interior design',
  'Spatial planning',
  'Art direction',
] as const

export const budgetRanges = [
  'Under €50,000',
  '€50,000 to €150,000',
  '€150,000 to €500,000',
  'Over €500,000',
  'Not sure yet',
] as const

export const MESSAGE_LIMIT = 1200

export interface Inquiry {
  name: string
  email: string
  projectType: string
  budget: string
  message: string
}

export type InquiryField = keyof Inquiry
export type InquiryErrors = Partial<Record<InquiryField, string>>

export const emptyInquiry: Inquiry = { name: '', email: '', projectType: '', budget: '', message: '' }

/** Order matters: the error summary and focus follow the order of the form. */
export const inquiryFields: InquiryField[] = ['name', 'email', 'projectType', 'budget', 'message']

export function validateInquiry(values: Inquiry): InquiryErrors {
  const errors: InquiryErrors = {}
  const message = values.message.trim()

  if (values.name.trim().length < 2) errors.name = 'Enter your name'
  if (!values.email.trim()) errors.email = 'Enter your email address'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
    errors.email = 'Enter an email address in the format name@example.com'
  if (!values.projectType) errors.projectType = 'Choose a project type'
  if (!values.budget) errors.budget = 'Choose a budget range'
  if (message.length < 20) errors.message = 'Tell us about the project in at least 20 characters'
  else if (message.length > MESSAGE_LIMIT)
    errors.message = `Shorten your message to ${MESSAGE_LIMIT} characters or fewer`

  return errors
}

export function inquiryText(values: Inquiry): string {
  return [
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Project type: ${values.projectType}`,
    `Budget: ${values.budget}`,
    '',
    values.message.trim(),
  ].join('\r\n')
}

/** There is no server. The inquiry becomes a draft in the visitor's own email app. */
export function inquiryMailto(values: Inquiry): string {
  const subject = encodeURIComponent(`Project inquiry: ${values.projectType}`)
  return `mailto:${site.email}?subject=${subject}&body=${encodeURIComponent(inquiryText(values))}`
}

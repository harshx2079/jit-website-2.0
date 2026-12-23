import type { Field, GroupField } from 'payload'

type LinkOptions = {
  name?: string
  label?: string
  required?: boolean
  withLabel?: boolean
  description?: string
}

/** A plain link: text, URL (internal path or full URL) and "open in new tab". */
export const linkFields = ({ required = false, withLabel = true }: LinkOptions = {}): Field[] => [
  ...(withLabel
    ? [{ name: 'label', type: 'text', required } satisfies Field]
    : []),
  {
    name: 'url',
    type: 'text',
    required,
    admin: { description: 'An internal path such as /admissions, or a full URL such as https://…' },
  },
  {
    name: 'newTab',
    type: 'checkbox',
    label: 'Open in a new tab',
    defaultValue: false,
  },
]

export const linkGroup = ({ name = 'link', label, required, withLabel, description }: LinkOptions = {}): GroupField => ({
  name,
  label,
  type: 'group',
  admin: { description },
  fields: linkFields({ required, withLabel }),
})

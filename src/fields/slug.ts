import type { FieldHook, TextField } from 'payload'

export const toSlug = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

const formatSlug =
  (fallback: string): FieldHook =>
  ({ value, data, originalDoc }) => {
    if (typeof value === 'string' && value.length > 0) return toSlug(value)
    const source = data?.[fallback] ?? originalDoc?.[fallback]
    return typeof source === 'string' ? toSlug(source) : value
  }

/** URL slug that fills itself from another field when left empty. */
export const slugField = (fallback = 'title'): TextField => ({
  name: 'slug',
  type: 'text',
  index: true,
  unique: true,
  admin: {
    position: 'sidebar',
    description: `Used in the page address. Leave empty to create it from the ${fallback}.`,
  },
  hooks: { beforeValidate: [formatSlug(fallback)] },
})

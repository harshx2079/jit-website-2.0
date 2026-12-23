import type { GroupField } from 'payload'

export const seoField: GroupField = {
  name: 'meta',
  label: 'SEO',
  type: 'group',
  admin: { description: 'Search engine and social sharing details. Empty fields fall back to site defaults.' },
  fields: [
    { name: 'title', type: 'text' },
    { name: 'description', type: 'textarea', maxLength: 300 },
    { name: 'image', type: 'upload', relationTo: 'media' },
  ],
}

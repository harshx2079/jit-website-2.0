import type { CollectionConfig } from 'payload'

import { anyone, loggedIn } from '../access'
import { iconField } from '../fields/icon'
import { seoField } from '../fields/seo'
import { slugField } from '../fields/slug'
import { revalidateSiteAfterChange, revalidateSiteAfterDelete } from '../hooks/revalidate'

export const Departments: CollectionConfig = {
  slug: 'departments',
  admin: {
    group: 'Academics',
    useAsTitle: 'name',
    defaultColumns: ['shortName', 'name', 'order', 'showOnHomepage'],
  },
  defaultSort: 'order',
  access: { read: anyone, create: loggedIn, update: loggedIn, delete: loggedIn },
  hooks: { afterChange: [revalidateSiteAfterChange], afterDelete: [revalidateSiteAfterDelete] },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'shortName', type: 'text', required: true, admin: { width: '30%', description: 'e.g. CSE' } },
        { name: 'name', type: 'text', required: true, admin: { width: '70%' } },
      ],
    },
    slugField('name'),
    { name: 'summary', type: 'textarea', admin: { description: 'One or two verified sentences for cards.' } },
    { name: 'image', type: 'upload', relationTo: 'media' },
    iconField({ name: 'icon' }),
    {
      name: 'externalUrl',
      type: 'text',
      admin: { description: 'Optional: link the card to an existing department page instead of /departments/<slug>.' },
    },
    { name: 'content', type: 'richText' },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
      admin: { position: 'sidebar', description: 'Lower numbers appear first.' },
    },
    { name: 'showOnHomepage', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar' } },
    seoField,
  ],
}

import type { CollectionConfig } from 'payload'

import { anyone, loggedIn } from '../access'
import { iconField } from '../fields/icon'
import { revalidateSiteAfterChange, revalidateSiteAfterDelete } from '../hooks/revalidate'

/** Programme categories shown in "Explore Our Programs" (B.E., M.Tech, Ph.D., …). */
export const Programs: CollectionConfig = {
  slug: 'programs',
  admin: {
    group: 'Academics',
    useAsTitle: 'title',
    defaultColumns: ['title', 'subtitle', 'level', 'order'],
  },
  defaultSort: 'order',
  access: { read: anyone, create: loggedIn, update: loggedIn, delete: loggedIn },
  hooks: { afterChange: [revalidateSiteAfterChange], afterDelete: [revalidateSiteAfterDelete] },
  fields: [
    { name: 'title', type: 'text', required: true, admin: { description: 'e.g. Under Graduate' } },
    { name: 'subtitle', type: 'text', admin: { description: 'e.g. B.E. Programs' } },
    {
      name: 'level',
      type: 'select',
      required: true,
      options: [
        { label: 'Undergraduate', value: 'ug' },
        { label: 'Postgraduate', value: 'pg' },
        { label: 'Doctoral', value: 'doctoral' },
        { label: 'Research & innovation', value: 'research' },
      ],
    },
    { name: 'description', type: 'textarea' },
    iconField({ name: 'icon' }),
    { name: 'url', type: 'text', required: true, admin: { description: 'Where the card links to.' } },
    { name: 'order', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}

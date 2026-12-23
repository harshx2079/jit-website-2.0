import type { CollectionConfig } from 'payload'

import { anyone, loggedIn } from '../access'
import { revalidateSiteAfterChange, revalidateSiteAfterDelete } from '../hooks/revalidate'

/** Lines in the scrolling announcement bar at the very top of every page. */
export const Announcements: CollectionConfig = {
  slug: 'announcements',
  admin: {
    group: 'Content',
    useAsTitle: 'text',
    defaultColumns: ['text', 'active', 'highlight', 'order', 'expiresAt'],
  },
  defaultSort: 'order',
  access: { read: anyone, create: loggedIn, update: loggedIn, delete: loggedIn },
  hooks: { afterChange: [revalidateSiteAfterChange], afterDelete: [revalidateSiteAfterDelete] },
  fields: [
    { name: 'text', type: 'text', required: true },
    { name: 'url', type: 'text', admin: { description: 'Optional link.' } },
    {
      name: 'highlight',
      type: 'checkbox',
      defaultValue: false,
      admin: { description: 'Show as an orange pill to draw attention.' },
    },
    { name: 'active', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar' } },
    {
      name: 'expiresAt',
      type: 'date',
      admin: { position: 'sidebar', description: 'Optional: hide automatically after this date.' },
    },
    { name: 'order', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}

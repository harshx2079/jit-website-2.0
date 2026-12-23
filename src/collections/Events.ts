import type { CollectionConfig } from 'payload'

import { loggedIn, publishedOrLoggedIn } from '../access'
import { seoField } from '../fields/seo'
import { slugField } from '../fields/slug'
import { revalidateSiteAfterChange, revalidateSiteAfterDelete } from '../hooks/revalidate'

/** News and events. Every published item appears on the homepage and in /events. */
export const Events: CollectionConfig = {
  slug: 'events',
  admin: {
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'date', 'category', '_status'],
  },
  defaultSort: '-date',
  versions: { drafts: true },
  access: { read: publishedOrLoggedIn, create: loggedIn, update: loggedIn, delete: loggedIn },
  hooks: { afterChange: [revalidateSiteAfterChange], afterDelete: [revalidateSiteAfterDelete] },
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField('title'),
    {
      type: 'row',
      fields: [
        { name: 'date', type: 'date', required: true, admin: { width: '50%', date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMM yyyy' } } },
        {
          name: 'category',
          type: 'select',
          required: true,
          defaultValue: 'news',
          admin: { width: '50%' },
          options: [
            { label: 'News', value: 'news' },
            { label: 'Event', value: 'event' },
            { label: 'Workshop', value: 'workshop' },
            { label: 'Conference', value: 'conference' },
            { label: 'Achievement', value: 'achievement' },
            { label: 'Cultural', value: 'cultural' },
            { label: 'Sports', value: 'sports' },
            { label: 'Placement', value: 'placement' },
          ],
        },
      ],
    },
    { name: 'location', type: 'text' },
    { name: 'excerpt', type: 'textarea', required: true, maxLength: 280 },
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'content', type: 'richText' },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Show as the large story on the homepage.' },
    },
    seoField,
  ],
}

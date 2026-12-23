import type { CollectionConfig } from 'payload'

import { loggedIn, publishedOrLoggedIn } from '../access'
import { seoField } from '../fields/seo'
import { slugField } from '../fields/slug'
import { revalidateSiteAfterChange, revalidateSiteAfterDelete } from '../hooks/revalidate'

/** General pages: About Us, Admissions, IQAC and any other page linked from menus. */
export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', '_status', 'updatedAt'],
    description:
      'Each page is served at its path, e.g. a page with path "about-us/vision" opens at /about-us/vision.',
  },
  versions: { drafts: true },
  access: { read: publishedOrLoggedIn, create: loggedIn, update: loggedIn, delete: loggedIn },
  hooks: { afterChange: [revalidateSiteAfterChange], afterDelete: [revalidateSiteAfterDelete] },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      ...slugField('title'),
      admin: {
        position: 'sidebar',
        description: 'Page path. Use slashes for nested pages, e.g. about-us/vision.',
      },
      hooks: {
        beforeValidate: [
          ({ value, data }) => {
            const raw = typeof value === 'string' && value ? value : (data?.title ?? '')
            return String(raw)
              .split('/')
              .map((part) =>
                part
                  .toLowerCase()
                  .trim()
                  .replace(/&/g, 'and')
                  .replace(/[^a-z0-9]+/g, '-')
                  .replace(/^-+|-+$/g, ''),
              )
              .filter(Boolean)
              .join('/')
          },
        ],
      },
    },
    { name: 'eyebrow', type: 'text', admin: { description: 'Small label above the title.' } },
    { name: 'intro', type: 'textarea' },
    { name: 'heroImage', type: 'upload', relationTo: 'media' },
    { name: 'content', type: 'richText' },
    seoField,
  ],
}

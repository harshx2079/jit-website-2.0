import path from 'path'
import type { CollectionConfig } from 'payload'
import { fileURLToPath } from 'url'

import { anyone, loggedIn } from '../access'

// Uploads are stored in <project>/media (git-ignored).
const mediaDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../media')

export const Media: CollectionConfig = {
  slug: 'media',
  admin: { group: 'Content', defaultColumns: ['filename', 'alt', 'updatedAt'] },
  access: { read: anyone, create: loggedIn, update: loggedIn, delete: loggedIn },
  fields: [
    {
      name: 'alt',
      label: 'Alternative text',
      type: 'text',
      required: true,
      admin: { description: 'Describe the photo for screen readers, e.g. "Students in the robotics lab".' },
    },
    { name: 'credit', type: 'text', admin: { description: 'Optional photographer or source.' } },
  ],
  upload: {
    staticDir: mediaDir,
    mimeTypes: ['image/*', 'application/pdf', 'video/mp4'],
    focalPoint: true,
    imageSizes: [
      { name: 'thumb', width: 480 },
      { name: 'card', width: 960 },
      { name: 'wide', width: 1920 },
    ],
    adminThumbnail: 'thumb',
  },
}

import type { CollectionConfig } from 'payload'

import { isAdmin, isAdminField, loggedIn } from '../access'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['name', 'email', 'role'],
    group: 'Administration',
  },
  auth: true,
  access: {
    read: loggedIn,
    create: isAdmin,
    delete: isAdmin,
    update: ({ req, id }) => {
      if (!req.user) return false
      if ((req.user as { role?: string }).role === 'admin') return true
      return req.user.id === id
    },
  },
  fields: [
    { name: 'name', type: 'text' },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      options: [
        { label: 'Administrator', value: 'admin' },
        { label: 'Content editor', value: 'editor' },
      ],
      access: { update: isAdminField },
      saveToJWT: true,
      admin: { description: 'Administrators manage users; editors manage website content.' },
    },
  ],
}

import type { GlobalConfig } from 'payload'

import { anyone, loggedIn } from '../access'
import { linkFields } from '../fields/link'
import { revalidateGlobal } from '../hooks/revalidate'

export const Footer: GlobalConfig = {
  slug: 'footer',
  admin: { group: 'Website', description: 'Contact details and social links come from Site settings.' },
  access: { read: anyone, update: loggedIn },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    { name: 'description', type: 'textarea' },
    {
      name: 'showDepartments',
      label: 'List departments automatically',
      type: 'checkbox',
      defaultValue: true,
    },
    {
      name: 'columns',
      label: 'Link columns',
      type: 'array',
      maxRows: 4,
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'links', type: 'array', fields: linkFields({ required: true }) },
      ],
    },
    {
      name: 'legalLinks',
      label: 'Bottom links (Privacy, Terms, Mandatory Disclosures…)',
      type: 'array',
      fields: linkFields({ required: true }),
    },
    { name: 'copyright', type: 'text', admin: { description: 'The year is added automatically.' } },
  ],
}

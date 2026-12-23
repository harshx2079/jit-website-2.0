import type { Field, GlobalConfig } from 'payload'

import { anyone, loggedIn } from '../access'
import { linkFields, linkGroup } from '../fields/link'
import { revalidateGlobal } from '../hooks/revalidate'

const navChild: Field[] = [
  ...linkFields({ required: true }),
  { name: 'description', type: 'text', admin: { description: 'Optional short line shown in mega-menus.' } },
]

export const Header: GlobalConfig = {
  slug: 'header',
  label: 'Header & navigation',
  admin: { group: 'Website' },
  access: { read: anyone, update: loggedIn },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Announcement bar',
          description: 'The announcements themselves are managed in Content → Announcements.',
          fields: [
            { name: 'announcementLabel', type: 'text', defaultValue: 'Announcements' },
            linkGroup({ name: 'peetamLink', label: 'Sharadha Peetham link' }),
          ],
        },
        {
          label: 'Identity row',
          fields: [
            {
              name: 'patron',
              label: 'Patron (Sri Sharada Peetham)',
              type: 'group',
              fields: [
                { name: 'title', type: 'text', defaultValue: 'Sri Sharada Peetham, Sringeri' },
                { name: 'subtitle', type: 'text', defaultValue: 'Divine Auspices & Blessings' },
                { name: 'emblem', type: 'upload', relationTo: 'media' },
                { name: 'url', type: 'text' },
              ],
            },
            {
              name: 'badges',
              label: 'Accreditation badges',
              type: 'array',
              maxRows: 4,
              admin: { description: 'NBA, NIRF, NAAC… Upload the official mark for each.' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'mark', type: 'text', required: true, admin: { width: '25%', description: 'Short mark, e.g. NBA' } },
                    { name: 'title', type: 'text', required: true, admin: { width: '35%' } },
                    { name: 'subtitle', type: 'text', admin: { width: '40%' } },
                  ],
                },
                { name: 'logo', type: 'upload', relationTo: 'media' },
                { name: 'url', type: 'text' },
                {
                  name: 'tone',
                  type: 'select',
                  defaultValue: 'blue',
                  options: [
                    { label: 'Blue', value: 'blue' },
                    { label: 'Navy', value: 'navy' },
                    { label: 'Green', value: 'green' },
                  ],
                },
              ],
            },
            {
              name: 'quickPortals',
              type: 'array',
              admin: { description: 'Links in the "Quick Portals" dropdown (ERP, library, alumni…).' },
              fields: linkFields({ required: true }),
            },
            {
              name: 'helpline',
              type: 'group',
              fields: [
                { name: 'phone', type: 'text', defaultValue: '+91 90711 17475' },
                { name: 'note', type: 'text', admin: { description: 'Small line under the number, e.g. CET and COMED-K codes.' } },
              ],
            },
            linkGroup({ name: 'applyLink', label: 'Apply Online button' }),
          ],
        },
        {
          label: 'Main navigation',
          fields: [
            {
              name: 'navItems',
              type: 'array',
              admin: {
                description:
                  'Top menu. Items with sub-links open a dropdown; more than six sub-links, or grouped sub-links, open a mega-menu.',
                initCollapsed: true,
              },
              fields: [
                ...linkFields({ required: true }),
                {
                  name: 'showInCompact',
                  label: 'Show in the compact sticky bar',
                  type: 'checkbox',
                  defaultValue: false,
                },
                {
                  name: 'children',
                  label: 'Sub-links',
                  type: 'array',
                  admin: { initCollapsed: true },
                  fields: [
                    ...navChild,
                    {
                      name: 'group',
                      type: 'text',
                      admin: { description: 'Optional column heading for mega-menus.' },
                    },
                  ],
                },
                {
                  name: 'feature',
                  label: 'Mega-menu feature card',
                  type: 'group',
                  admin: { description: 'Optional promo card shown on the right of a mega-menu.' },
                  fields: [
                    { name: 'title', type: 'text' },
                    { name: 'text', type: 'textarea' },
                    { name: 'image', type: 'upload', relationTo: 'media' },
                    ...linkFields(),
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}

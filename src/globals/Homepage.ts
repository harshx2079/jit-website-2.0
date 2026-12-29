import type { Field, GlobalConfig } from 'payload'

import { anyone, loggedIn } from '../access'
import { iconField } from '../fields/icon'
import { linkFields, linkGroup } from '../fields/link'
import { revalidateGlobal } from '../hooks/revalidate'

const sectionIntro = (defaults: { eyebrow?: string; heading?: string } = {}): Field[] => [
  {
    type: 'row',
    fields: [
      { name: 'eyebrow', type: 'text', defaultValue: defaults.eyebrow, admin: { width: '35%' } },
      { name: 'heading', type: 'text', defaultValue: defaults.heading, admin: { width: '65%' } },
    ],
  },
]

const visible: Field = {
  name: 'enabled',
  label: 'Show this section',
  type: 'checkbox',
  defaultValue: true,
}

/** A statistic is only shown on the site once someone has ticked "verified". */
const statFields: Field[] = [
  {
    type: 'row',
    fields: [
      { name: 'value', type: 'text', required: true, admin: { width: '25%', description: 'e.g. 94.2%, ₹15 Cr, 46+' } },
      { name: 'label', type: 'text', required: true, admin: { width: '35%' } },
      { name: 'caption', type: 'text', admin: { width: '40%' } },
    ],
  },
  iconField({ name: 'icon' }),
  {
    name: 'verified',
    label: 'Verified and approved for publication',
    type: 'checkbox',
    defaultValue: false,
    admin: { description: 'Unverified figures are kept here but never shown on the website.' },
  },
  { name: 'source', type: 'text', admin: { description: 'Where the figure comes from (NIRF report, placement cell…). Not shown publicly.' } },
]

export const Homepage: GlobalConfig = {
  slug: 'homepage',
  admin: { group: 'Website', description: 'Every section of the homepage, in page order.' },
  access: { read: anyone, update: loggedIn },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Hero',
          name: 'hero',
          fields: [
            { name: 'eyebrow', type: 'text', defaultValue: 'Jyothy Institute of Technology' },
            {
              type: 'row',
              fields: [
                { name: 'headline', type: 'text', required: true, defaultValue: 'Engineering Brighter', admin: { width: '60%' } },
                { name: 'highlight', type: 'text', defaultValue: 'Tomorrows', admin: { width: '40%', description: 'Shown in JIT orange after the headline.' } },
              ],
            },
            { name: 'intro', type: 'textarea' },
            {
              name: 'images',
              label: 'Background photographs',
              type: 'upload',
              relationTo: 'media',
              hasMany: true,
              admin: { description: 'Authentic campus photographs. With more than one, visitors can step through them.' },
            },
            linkGroup({ name: 'primaryCta', label: 'Primary button' }),
            {
              name: 'secondaryCta',
              label: 'Secondary button',
              type: 'group',
              admin: { description: 'With a video URL it opens the video; otherwise it follows the link. With neither it is hidden.' },
              fields: [
                { name: 'label', type: 'text', defaultValue: 'Watch Campus Tour' },
                { name: 'videoUrl', type: 'text', admin: { description: 'YouTube or Vimeo address of an approved campus video.' } },
                { name: 'url', type: 'text', admin: { description: 'Fallback link when there is no video, e.g. /campus-life' } },
              ],
            },
            {
              name: 'stats',
              label: 'Statistics strip',
              type: 'array',
              maxRows: 8,
              admin: { description: 'The first four verified figures are shown.' },
              fields: statFields,
            },
          ],
        },
        {
          label: 'Quick links',
          name: 'quickLinks',
          fields: [
            visible,
            {
              name: 'items',
              type: 'array',
              maxRows: 8,
              fields: [...linkFields({ required: true }), iconField({ name: 'icon' })],
            },
          ],
        },
        {
          label: 'About',
          name: 'about',
          fields: [
            visible,
            ...sectionIntro({ eyebrow: 'About JIT', heading: 'Empowering Knowledge, Transforming Futures' }),
            { name: 'body', type: 'textarea' },
            {
              name: 'strengths',
              type: 'array',
              maxRows: 4,
              fields: [{ name: 'label', type: 'text', required: true }, iconField({ name: 'icon' })],
            },
            linkGroup({ name: 'cta', label: 'Link' }),
            {
              name: 'images',
              label: 'Collage photographs',
              type: 'upload',
              relationTo: 'media',
              hasMany: true,
              maxRows: 3,
              admin: { description: 'Three photos: a large one (students), then two smaller (labs, campus).' },
            },
            { name: 'videoUrl', type: 'text', admin: { description: 'Optional: adds a play button on the large photo.' } },
          ],
        },
        {
          label: 'Programs',
          name: 'programs',
          description: 'The cards come from Academics → Programs.',
          fields: [visible, ...sectionIntro({ eyebrow: 'Programs', heading: 'Explore Our Programs' }), linkGroup({ name: 'viewAll', label: 'View all link' })],
        },
        {
          label: 'Departments',
          name: 'departments',
          description: 'The cards come from Academics → Departments (those marked "Show on homepage").',
          fields: [
            visible,
            ...sectionIntro({ eyebrow: 'Departments', heading: 'Discover Our Engineering Departments' }),
            { name: 'intro', type: 'textarea' },
            linkGroup({ name: 'cta', label: 'Button' }),
          ],
        },
        {
          label: 'Campus life',
          name: 'campusLife',
          fields: [
            visible,
            ...sectionIntro({ eyebrow: 'Campus Life', heading: 'A Vibrant & Inclusive Campus Experience' }),
            { name: 'intro', type: 'textarea' },
            { name: 'image', label: 'Main photograph', type: 'upload', relationTo: 'media' },
            {
              name: 'items',
              label: 'Activities',
              type: 'array',
              maxRows: 8,
              fields: [
                { name: 'label', type: 'text', required: true },
                { name: 'description', type: 'text' },
                iconField({ name: 'icon' }),
                { name: 'image', type: 'upload', relationTo: 'media' },
                { name: 'url', type: 'text' },
              ],
            },
          ],
        },
        {
          label: 'Placements',
          name: 'placements',
          fields: [
            visible,
            ...sectionIntro({ eyebrow: 'Placements & Achievements', heading: 'Careers that begin on campus' }),
            { name: 'intro', type: 'textarea' },
            { name: 'image', type: 'upload', relationTo: 'media' },
            { name: 'stats', type: 'array', maxRows: 8, admin: { description: 'The first four verified figures are shown.' }, fields: statFields },
            {
              name: 'highlights',
              label: 'Training & support',
              type: 'array',
              maxRows: 4,
              fields: [{ name: 'title', type: 'text', required: true }, { name: 'text', type: 'textarea' }, iconField({ name: 'icon' })],
            },
            {
              name: 'recruiters',
              type: 'array',
              admin: { description: 'Only companies that have actually recruited at JIT. Logos optional.' },
              fields: [
                { name: 'name', type: 'text', required: true },
                { name: 'logo', type: 'upload', relationTo: 'media' },
              ],
            },
            {
              name: 'story',
              label: 'Student success story',
              type: 'group',
              fields: [
                { name: 'quote', type: 'textarea' },
                { name: 'name', type: 'text' },
                { name: 'detail', type: 'text', admin: { description: 'e.g. CSE 2025, placed at …' } },
                { name: 'photo', type: 'upload', relationTo: 'media' },
              ],
            },
            linkGroup({ name: 'cta', label: 'Link' }),
          ],
        },
        {
          label: 'News & events',
          name: 'news',
          description: 'Stories come from Content → Events; the newest published items appear automatically.',
          fields: [
            visible,
            ...sectionIntro({ eyebrow: 'News & Events', heading: 'Life at JIT, as it happens' }),
            { name: 'limit', type: 'number', defaultValue: 4, min: 2, max: 8 },
          ],
        },
        {
          label: 'Admissions',
          name: 'admissions',
          fields: [
            visible,
            { name: 'eyebrow', type: 'text', defaultValue: 'Admissions 2026–27' },
            { name: 'heading', type: 'text', defaultValue: 'Begin your engineering journey at JIT' },
            { name: 'body', type: 'textarea' },
            { name: 'image', type: 'upload', relationTo: 'media' },
            linkGroup({ name: 'applyCta', label: 'Apply button' }),
            {
              name: 'prospectus',
              type: 'group',
              fields: [
                { name: 'label', type: 'text', defaultValue: 'Download Prospectus' },
                { name: 'file', type: 'upload', relationTo: 'media', admin: { description: 'Upload the prospectus PDF…' } },
                { name: 'url', type: 'text', admin: { description: '…or link to it.' } },
              ],
            },
            {
              name: 'facts',
              type: 'array',
              maxRows: 3,
              admin: { description: 'Short facts beside the buttons, e.g. CET code E174.' },
              fields: [
                { name: 'label', type: 'text', required: true },
                { name: 'value', type: 'text', required: true },
              ],
            },
          ],
        },
        {
          label: 'Effects',
          name: 'effects',
          description: 'Decorative motion. Visitors who ask their device for reduced motion never see these, whatever is set here.',
          fields: [
            {
              name: 'particles',
              label: 'Enable particle effects in the hero',
              type: 'checkbox',
              defaultValue: true,
            },
            {
              name: 'customCursor',
              label: 'Enable custom cursor',
              type: 'checkbox',
              defaultValue: true,
              admin: { description: 'A dot and ring that follow the mouse, on computers only. Applies to every page.' },
            },
            {
              name: 'cardEffects',
              label: 'Enable card spotlight, tilt and magnetic buttons',
              type: 'checkbox',
              defaultValue: true,
              admin: { description: 'Applies to every page.' },
            },
          ],
        },
        {
          label: 'SEO',
          name: 'meta',
          fields: [
            { name: 'title', type: 'text' },
            { name: 'description', type: 'textarea' },
            { name: 'image', type: 'upload', relationTo: 'media' },
          ],
        },
      ],
    },
  ],
}
